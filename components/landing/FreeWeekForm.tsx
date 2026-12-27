"use client";

import { useRef, useState } from "react";
import { freeWeek, freeWeekCta } from "@/data/freeWeek";
import { grades } from "@/data/forms";
import { centers } from "@/data/centers";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { CtaInner, ctaClass } from "@/components/landing/CtaLink";
import { campaignSource, trackLead } from "@/components/landing/tracking";

type Who = "parent" | "player";
type FieldName = "name" | "grade" | "center" | "phone";

const copy = freeWeek.form;

const inputBase =
  "block h-13 w-full border bg-white px-4 text-base text-ink placeholder:text-asphalt " +
  "transition-colors focus:border-ink focus:outline-2 focus:outline-offset-0 focus:outline-flare";

function whatsappUrl(opening: string, v: Record<FieldName, string>, source: string) {
  const text = [
    opening,
    "",
    `שם השחקן/ית: ${v.name}`,
    `כיתה: ${v.grade}`,
    `מרכז: ${v.center}`,
    `טלפון הורה: ${v.phone}`,
    ...(source ? [`מקור: ${source}`] : []),
  ].join("\n");
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

/**
 * הטופס של דף הנחיתה. ארבעה פרטים ולא יותר.
 * הליד מגיע בוואטסאפ, ובמקביל נשמר דרך /api/lead (אם הוגדר LEAD_WEBHOOK_URL).
 * `id` ייחודי לכל מופע, כי הטופס מופיע פעמיים בדף.
 */
export default function FreeWeekForm({
  id,
  title = copy.title,
  cta = freeWeekCta,
  whatsapp = copy.whatsapp,
}: {
  id: string;
  title?: string;
  cta?: string;
  /** משפט הפתיחה של הודעת הוואטסאפ, לפי מי שממלא */
  whatsapp?: Record<Who, string>;
}) {
  const [who, setWho] = useState<Who>("parent");
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const clear = (f: FieldName) =>
    setErrors((prev) => (prev[f] ? { ...prev, [f]: undefined } : prev));

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const values: Record<FieldName, string> = {
      name: get("name"),
      grade: get("grade"),
      center: get("center"),
      phone: get("phone"),
    };

    const digits = values.phone.replace(/\D/g, "");
    const next: Partial<Record<FieldName, string>> = {};
    if (values.name.length < 2) next.name = copy.errors.name;
    if (!values.grade) next.grade = copy.errors.grade;
    if (!values.center) next.center = copy.errors.center;
    if (digits.length < 9 || digits.length > 13) next.phone = copy.errors.phone;
    setErrors(next);

    const firstBad = (["name", "grade", "center", "phone"] as const).find((f) => next[f]);
    if (firstBad) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }

    // וואטסאפ נפתח מיד, בתוך הלחיצה, כדי שחוסם חלונות לא יעצור אותו
    const source = campaignSource();
    const url = whatsappUrl(whatsapp[who], values, source);
    window.open(url, "_blank", "noopener");
    setSentUrl(url);
    if (who === "parent") trackLead();

    // גיבוי בשרת. כישלון כאן לא עוצר את המשתמש, כי הליד עובר בוואטסאפ
    fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "free-week",
        data: { who, ...values, source, page: location.pathname, company: get("company") },
      }),
      keepalive: true,
    }).catch(() => {});
  }

  return (
    <div id={id} data-lead-form className="scroll-mt-4 bg-bone p-5 text-ink sm:p-7">
      {sentUrl && (
        <div role="status">
          <h3 className="display-he text-[1.75rem]">{copy.done.title}</h3>
          <p className="mt-3 text-base leading-relaxed text-ink/80">{copy.done.body}</p>
          <a
            href={sentUrl}
            target="_blank"
            rel="noreferrer noopener"
            className={ctaClass("mt-6 w-full")}
          >
            <CtaInner>{copy.done.button}</CtaInner>
          </a>
          <button
            type="button"
            onClick={() => setSentUrl(null)}
            className="mt-3 min-h-11 text-[0.95rem] text-ink/75 underline underline-offset-4 hover:text-ink"
          >
            {copy.done.back}
          </button>
        </div>
      )}

      {/* הטופס נשאר ב-DOM אחרי שליחה, כדי ש״לתקן פרטים״ יחזיר את מה שמולא */}
      <form ref={formRef} onSubmit={onSubmit} noValidate hidden={!!sentUrl}>
        <h2 className="display-he text-[1.75rem]">{title}</h2>

        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          className="sr-only"
        />

        <fieldset className="mt-5">
          <legend className="text-[0.95rem] font-medium">{copy.who.label}</legend>
          <div className="mt-2 grid grid-cols-2">
            {(["parent", "player"] as const).map((w) => (
              <Choice
                key={w}
                id={`${id}-who-${w}`}
                name="who"
                value={w}
                checked={who === w}
                onChange={() => setWho(w)}
              >
                {copy.who[w]}
              </Choice>
            ))}
          </div>
        </fieldset>

        <div className="mt-4 grid grid-cols-[minmax(0,1fr)_7rem] gap-3">
          <div>
            <label htmlFor={`${id}-name`} className="text-[0.95rem] font-medium">
              {copy.name[who]}
            </label>
            <input
              id={`${id}-name`}
              name="name"
              type="text"
              autoComplete={who === "player" ? "given-name" : "off"}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? `${id}-name-err` : undefined}
              onInput={() => clear("name")}
              className={cn(inputBase, "mt-2", errors.name ? "border-ink" : "border-ink/30")}
            />
            <FieldError id={`${id}-name-err`}>{errors.name}</FieldError>
          </div>

          <div>
            <label htmlFor={`${id}-grade`} className="text-[0.95rem] font-medium">
              {copy.grade}
            </label>
            <select
              id={`${id}-grade`}
              name="grade"
              defaultValue=""
              aria-invalid={!!errors.grade}
              aria-describedby={errors.grade ? `${id}-grade-err` : undefined}
              onChange={() => clear("grade")}
              className={cn(inputBase, "mt-2 px-3", errors.grade ? "border-ink" : "border-ink/30")}
            >
              <option value="" disabled>
                בחירה
              </option>
              {grades.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
            <FieldError id={`${id}-grade-err`}>{errors.grade}</FieldError>
          </div>
        </div>

        <fieldset
          className="mt-4"
          aria-describedby={errors.center ? `${id}-center-err` : undefined}
        >
          <legend className="text-[0.95rem] font-medium">{copy.center}</legend>
          <div className="mt-2 grid grid-cols-[1fr_1fr_1.35fr]">
            {[...centers.map((c) => c.city), copy.centerUnsure].map((c, i) => (
              <Choice
                key={c}
                id={`${id}-center-${i}`}
                name="center"
                value={c}
                onChange={() => clear("center")}
              >
                {c}
              </Choice>
            ))}
          </div>
          <FieldError id={`${id}-center-err`}>{errors.center}</FieldError>
        </fieldset>

        <div className="mt-4">
          <label htmlFor={`${id}-phone`} className="text-[0.95rem] font-medium">
            {copy.phone[who]}
          </label>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            dir="ltr"
            autoComplete={who === "parent" ? "tel" : "off"}
            placeholder="050-0000000"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${id}-phone-err` : undefined}
            onInput={() => clear("phone")}
            className={cn(
              inputBase,
              "mt-2 text-right",
              errors.phone ? "border-ink" : "border-ink/30",
            )}
          />
          <FieldError id={`${id}-phone-err`}>{errors.phone}</FieldError>
        </div>

        <button type="submit" className={ctaClass("mt-5 w-full cursor-pointer")}>
          <CtaInner>{cta}</CtaInner>
        </button>

        <p className="mt-3 text-[0.9rem] leading-relaxed text-ink/75">
          {copy.note}{" "}
          <a href="/privacy" target="_blank" className="underline underline-offset-4 hover:text-ink">
            מדיניות פרטיות
          </a>
        </p>
      </form>
    </div>
  );
}

function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-1.5 flex items-center gap-2 text-[0.9rem] font-medium">
      <span aria-hidden className="h-2 w-2 shrink-0 bg-flare" />
      {children}
    </p>
  );
}

/** כפתור בחירה: radio אמיתי, נראה כמו מתג */
function Choice({
  id,
  name,
  value,
  checked,
  onChange,
  children,
}: {
  id: string;
  name: string;
  value: string;
  checked?: boolean;
  onChange: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="-ms-px first:ms-0">
      <input
        id={id}
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <label
        htmlFor={id}
        className={
          "flex min-h-12 cursor-pointer items-center justify-center border border-ink/30 bg-white px-1 text-center " +
          "text-[0.98rem] leading-tight transition-colors hover:border-ink " +
          "peer-checked:relative peer-checked:border-ink peer-checked:bg-ink peer-checked:font-medium peer-checked:text-bone " +
          "peer-focus-visible:relative peer-focus-visible:outline-2 peer-focus-visible:outline-flare"
        }
      >
        {children}
      </label>
    </div>
  );
}
