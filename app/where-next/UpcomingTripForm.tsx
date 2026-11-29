"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";

type Intent = "suggestion" | "invitation";
type Status = "idle" | "sending" | "success" | "error";
const fieldClass = "w-full rounded-lg border border-[#cbd3cc] bg-white px-3 py-3 text-base text-[#25382f] outline-none transition focus:border-[#245c49] focus:ring-2 focus:ring-[#245c49]/20";
const labelClass = "mb-2 block text-sm font-semibold";

export default function UpcomingTripForm({ tripLabel, cities }: { tripLabel: string; cities: string[] }) {
  const [intent, setIntent] = useState<Intent>("suggestion");
  const [city, setCity] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const submitting = useRef(false);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const invitation = intent === "invitation";

  useEffect(() => {
    if (status === "success" || status === "error") feedbackRef.current?.focus();
  }, [status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const destination = city === "other" ? String(fields.get("other_city") ?? "").trim() : city;
    fields.set("city", destination);
    fields.delete("other_city");
    fields.set("_subject", `Prowalk Tours ${tripLabel}: ${intent} — ${destination}`);
    // Leave reply-to unset for a suggestion without an email address.
    if (!String(fields.get("email") ?? "").trim()) fields.delete("email");
    submitting.current = true;
    setStatus("sending");
    try {
      const response = await fetch("https://formspree.io/f/xljjkrry", {
        method: "POST",
        body: fields,
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(30000),
      });
      if (!response.ok) throw new Error("Submission not confirmed");
      form.reset();
      setCity("");
      setIntent("suggestion");
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  }

  return (
    <form onSubmit={handleSubmit} aria-busy={status === "sending"} className="mt-6">
      <input type="hidden" name="source" value="Where I’m Going Next" />
      <input type="hidden" name="trip" value={tripLabel} />
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {status !== "success" && (
        <fieldset disabled={status === "sending"} className="space-y-5 disabled:opacity-70">
          <legend className="sr-only">Send me a trip suggestion or invitation</legend>
          <fieldset>
            <legend className={labelClass}>I’d like to…</legend>
            <div className="grid grid-cols-2 gap-3">
              {([['suggestion', 'Suggest a spot'], ['invitation', 'Invite me']] as const).map(([value, label]) => (
                <label key={value} className="cursor-pointer">
                  <input type="radio" name="intent" value={value} checked={intent === value} onChange={() => setIntent(value)} className="peer sr-only" />
                  <span className="flex min-h-12 items-center justify-center rounded-lg border border-[#cbd3cc] px-3 py-3 text-center text-sm font-semibold transition peer-checked:border-[#245c49] peer-checked:bg-[#245c49] peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-[#245c49]">{label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="trip-city" className={labelClass}>Which city? <span className="font-normal">(required)</span></label>
            <div className="relative">
              <select id="trip-city" name="city" required value={city} onChange={(event) => setCity(event.target.value)} className={fieldClass + " appearance-none pr-10"}>
                <option value="" disabled>Choose a city</option>
                {cities.map((destination) => <option key={destination} value={destination}>{destination}</option>)}
                <option value="other">Another place nearby</option>
              </select>
              <svg aria-hidden="true" className="pointer-events-none absolute right-3 top-4 h-5 w-5 text-[#526359]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>
            </div>
          </div>
          {city === "other" && (
            <div>
              <label htmlFor="trip-other-city" className={labelClass}>Town or area <span className="font-normal">(required)</span></label>
              <input id="trip-other-city" name="other_city" required maxLength={150} className={fieldClass} />
            </div>
          )}

          <div>
            <label htmlFor="trip-message" className={labelClass}>{invitation ? "Your invitation" : "Your suggestion"} <span className="font-normal">(required)</span></label>
            <p id="trip-message-help" className="mb-2 text-sm leading-6 text-[#526359]">{invitation ? "Tell me what you’d like to arrange and when. Let me know about any filming access or conditions." : "What’s the place, why would it make an interesting walk, and is there a good time to visit?"}</p>
            <textarea id="trip-message" name="message" aria-describedby="trip-message-help" required maxLength={5000} rows={4} className={fieldClass + " resize-y"} />
          </div>

          {invitation && (
            <div>
              <label htmlFor="trip-organization" className={labelClass}>Business or organization <span className="font-normal">(optional)</span></label>
              <input id="trip-organization" name="organization" autoComplete="organization" maxLength={200} className={fieldClass} />
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
            <div>
              <label htmlFor="trip-name" className={labelClass}>First name <span className="font-normal">(optional)</span></label>
              <input id="trip-name" name="name" autoComplete="given-name" maxLength={100} className={fieldClass} />
            </div>
            <div>
              <label htmlFor="trip-email" className={labelClass}>Email <span className="font-normal">({invitation ? "required" : "optional"})</span></label>
              <input id="trip-email" name="email" type="email" autoComplete="email" required={invitation} maxLength={254} aria-describedby="trip-email-help" className={fieldClass} />
            </div>
          </div>
          <p id="trip-email-help" className="text-sm leading-6 text-[#526359]">{invitation ? "I’ll need your email so I can follow up about the invitation." : "Leave your email if you’d like me to be able to follow up."}</p>

          <div>
            <label htmlFor="trip-link" className={labelClass}>Map or website link <span className="font-normal">(optional)</span></label>
            <input id="trip-link" name="place_url" type="url" inputMode="url" placeholder="https://" maxLength={2000} className={fieldClass} />
          </div>

          <p className="text-sm leading-6 text-[#526359]">Your note comes to me privately and won’t appear on this page. Sending it doesn’t subscribe you to a mailing list. <Link href="/privacy-policy" className="font-semibold underline underline-offset-4">Privacy policy</Link>.</p>
          <button type="submit" disabled={status === "sending"} className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-[#245c49] px-6 py-3 text-base font-semibold text-white transition hover:bg-[#193f33] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#245c49] disabled:cursor-wait disabled:opacity-60">{status === "sending" ? "Sending…" : invitation ? "Send invitation" : "Send suggestion"}</button>
        </fieldset>
      )}

      <div ref={feedbackRef} tabIndex={-1} aria-live="polite" aria-atomic="true" className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#245c49]">
        {status === "success" && (
          <div role="status" className="rounded-lg border border-[#cbdccf] bg-[#edf4ee] p-5">
            <p className="text-lg font-semibold">Thanks for the local help!</p>
            <p className="mt-2 text-base leading-7">Your note has been submitted. If you left an email, I can follow up there.</p>
            <button type="button" onClick={() => setStatus("idle")} className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">Send another note</button>
          </div>
        )}
        {status === "error" && (
          <p role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 p-4 text-base leading-7 text-red-900">I couldn’t confirm your submission. Your note is still in the form—please try again. If it keeps failing, <a href="mailto:info@prowalktours.com?subject=Upcoming%20trip%20suggestion%20or%20invitation" className="font-semibold underline underline-offset-4">email me instead</a>.</p>
        )}
      </div>
    </form>
  );
}
