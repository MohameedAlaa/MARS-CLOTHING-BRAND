import { useState } from "react";
import Field from "../components/ui/Field";
import Notice from "../components/ui/Notice";
import Spinner from "../components/ui/Spinner";
import { useAuth } from "../context/AuthContext";
import { errorMessage } from "../lib/errors";
import { CONTACT } from "../lib/store";
import storeService from "../services/storeService";
import useTitle from "../hooks/useTitle";

export default function Contact() {
  const { user } = useAuth();
  const [status, setStatus] = useState("writing"); // writing, sending, sent
  const [error, setError] = useState("");
  useTitle("Contact");

  const submit = async (event) => {
    event.preventDefault();
    setStatus("sending");
    setError("");
    try {
      await storeService.sendMessage(Object.fromEntries(new FormData(event.currentTarget)));
      setStatus("sent");
    } catch (err) {
      setError(errorMessage(err));
      setStatus("writing");
    }
  };

  return (
    <div className="page page-top grid gap-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <h1>Contact us</h1>
        <address className="mt-8 space-y-3 text-lg not-italic">
          <p>
            <a href={`mailto:${CONTACT.email}`} className="link">
              {CONTACT.email}
            </a>
          </p>
          <p>
            <a href={CONTACT.phoneLink} className="link">
              {CONTACT.phone}
            </a>
          </p>
          <p>Cairo, Egypt</p>
        </address>
      </div>
      <div role="status">
        {status === "sent" ? (
          <>
            <h2>Message sent</h2>
            <p className="mt-4">We&apos;ll answer by email.</p>
            <button type="button" onClick={() => setStatus("writing")} className="link mt-4">
              Write another message
            </button>
          </>
        ) : (
          // The key fills in the name once a saved session has loaded.
          <form key={user?.email} onSubmit={submit} className="grid gap-5">
            <Field label="Your name" name="name" autoComplete="name" defaultValue={user?.name} required minLength={2} maxLength={80} />
            <Field label="Email" name="email" type="email" autoComplete="email" defaultValue={user?.email} required />
            <Field label="Message" name="body" rows={6} required minLength={10} maxLength={2000} />
            <Notice>{error}</Notice>
            <button type="submit" disabled={status === "sending"} className="btn">
              {status === "sending" && <Spinner />}
              Send message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
