import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { errorMessage } from "../lib/errors";
import { Banner } from "./Photo";
import Notice from "./ui/Notice";
import Spinner, { PageLoader } from "./ui/Spinner";

/** The shared frame of the sign-in and register pages. */
export default function AuthForm({ title, button, onSubmit, children, other }) {
  const { user, loading } = useAuth();
  const { state } = useLocation();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (loading) return <PageLoader />;
  if (user) return <Navigate to={state?.from ?? "/account"} replace />;

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await onSubmit(Object.fromEntries(new FormData(event.currentTarget)));
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  };

  return (
    <div className="grid lg:min-h-[44rem] lg:grid-cols-2">
      <div className="page page-top !max-w-xl">
        <h1>{title}</h1>
        <form onSubmit={submit} className="mt-8 grid gap-5">
          {children}
          <Notice>{error}</Notice>
          <button type="submit" disabled={busy} className="btn">
            {busy && <Spinner />}
            {button}
          </button>
        </form>
        <p className="mt-6">
          {other.text}{" "}
          <Link to={other.to} state={state} className="link">
            {other.link}
          </Link>
        </p>
      </div>
      <div className="relative hidden lg:block">
        <Banner name="dunes" alt="" sizes="50vw" className="absolute inset-0 h-full w-full" />
      </div>
    </div>
  );
}
