import { useState } from "react";
import Field from "../components/ui/Field";
import { useAuth } from "../context/AuthContext";
import useSubmit from "../hooks/useSubmit";
import useTitle from "../hooks/useTitle";
import storeService from "../services/storeService";

const FACTS = [
  ["Phone", <a key="p" href="tel:+201648437645" className="link">+20 164 843 7645</a>],
  ["Email", <a key="e" href="mailto:contact@marsclothing.eg" className="link">contact@marsclothing.eg</a>],
  ["Hours", "Sunday to Thursday, 10:00 AM to 8:00 PM"],
  ["Where", "Cairo, Egypt"],
];

export default function Contact() {
  useTitle("Contact");
  const { user } = useAuth();
  const [sent, setSent] = useState(false);
  const { busy, error, fields, submit } = useSubmit(async (data) => {
    await storeService.sendMessage(data);
    setSent(true);
  });

  return (
    <div className="page grid gap-x-20 gap-y-12 py-12 sm:py-16 lg:grid-cols-2">
      <div>
        <h1 className="text-display">Talk to us</h1>
        <dl className="mt-10 space-y-6 text-lg">
          {FACTS.map(([name, value]) => (
            <div key={name}>
              <dt className="soft text-base">{name}</dt>
              <dd className="mt-0.5">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      {sent ? (
        <div role="status" className="self-start rounded-2xl bg-haze p-8">
          <h2 className="text-xl">Your message is sent</h2>
          <p className="soft mt-2">We answer by email.</p>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-5 rounded-2xl bg-haze p-6 sm:p-8">
          <h2 className="text-xl">Send a message</h2>
          <div key={user?.email} className="space-y-5">
            <Field label="Name" name="name" autoComplete="name" defaultValue={user?.name} required minLength={2} maxLength={80} error={fields.name} />
            <Field label="Email" name="email" type="email" autoComplete="email" defaultValue={user?.email} required error={fields.email} />
          </div>
          <Field
            label="Message"
            name="body"
            as="textarea"
            rows={5}
            required
            minLength={10}
            maxLength={2000}
            error={fields.body}
            hint="If it is about an order, include its number"
          />
          {error && (
            <p role="alert" className="notice">
              {error}
            </p>
          )}
          <button type="submit" disabled={busy} className="btn-main">
            {busy ? "Sending…" : "Send message"}
          </button>
        </form>
      )}
    </div>
  );
}
