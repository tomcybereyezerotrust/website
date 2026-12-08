import { useState, type FormEvent } from "react";
import { site } from "../content";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!site.formEndpoint) return setStatus("error");
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="card form" onSubmit={onSubmit}>
      <div className="row">
        <label>First name<input name="firstName" autoComplete="given-name" required /></label>
        <label>Last name<input name="lastName" autoComplete="family-name" required /></label>
      </div>
      <label>Work email<input name="email" type="email" autoComplete="email" required /></label>
      <label>
        Where did you hear about us?
        <select name="source" defaultValue="">
          <option value="">Select one</option>
          {["Magazine", "Facebook", "Twitter", "LinkedIn", "Google", "Newspaper", "Friend", "Other"].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label>Requests, questions, or comments<textarea name="message" rows={4} /></label>
      <label className="check"><input type="checkbox" name="marketingOptIn" value="yes" />Send me occasional security updates by email.</label>
      {/* Honeypot: Formspree discards submissions that fill this in. */}
      <input className="hp" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Request my assessment"}
      </button>
      <p role="status" className="note">
        {status === "sent" && "Thank you. We'll be in touch."}
        {status === "error" && <>Your message wasn't sent. Please call us at <a href={site.phoneHref}>{site.phone}</a>.</>}
      </p>
    </form>
  );
}
