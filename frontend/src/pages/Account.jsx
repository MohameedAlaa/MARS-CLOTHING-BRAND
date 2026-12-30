import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import OrderCard from "../components/OrderCard";
import Field from "../components/ui/Field";
import LoadError from "../components/ui/LoadError";
import { useAuth } from "../context/AuthContext";
import useLoad from "../hooks/useLoad";
import useSubmit from "../hooks/useSubmit";
import useTitle from "../hooks/useTitle";
import storeService from "../services/storeService";

const loadOrders = () => storeService.getMyOrders();

function Orders() {
  const { user, logout } = useAuth();
  const { data, error, reload } = useLoad(loadOrders);
  return (
    <div className="page max-w-4xl py-12 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-title">Your orders</h1>
          <p className="soft mt-2">{user.email}</p>
        </div>
        <div className="flex gap-3">
          {user.is_admin && (
            <Link to="/admin" className="btn-ink">
              Manage store
            </Link>
          )}
          <button type="button" onClick={logout} className="btn-line">
            Sign out
          </button>
        </div>
      </div>
      <div className="mt-8 space-y-6">
        {error && <LoadError error={error} onRetry={reload} />}
        {data?.length === 0 && <p className="text-lg">You haven&apos;t ordered anything yet.</p>}
        {data?.map((order) => (
          <OrderCard key={order.number} order={order} />
        ))}
      </div>
    </div>
  );
}

function Enter() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const from = useLocation().state?.from;
  const [isNew, setIsNew] = useState(false);
  const { busy, error, fields, submit } = useSubmit(async (data) => {
    await (isNew ? register(data) : login(data));
    if (from) navigate(from, { replace: true });
  });

  return (
    <div className="page max-w-lg py-12 sm:py-20">
      <h1 className="text-title">{isNew ? "Create an account" : "Sign in"}</h1>
      <p className="soft mt-3">
        {isNew ? "Already have one? " : "New here? "}
        <button type="button" onClick={() => setIsNew(!isNew)} className="link text-ink">
          {isNew ? "Sign in" : "Create an account"}
        </button>
      </p>
      <form onSubmit={submit} className="mt-8 space-y-5">
        {isNew && (
          <Field label="Name" name="name" autoComplete="name" required minLength={2} maxLength={80} error={fields.name} />
        )}
        <Field label="Email" name="email" type="email" autoComplete="email" required error={fields.email} />
        <Field
          key={isNew}
          label="Password"
          name="password"
          type="password"
          autoComplete={isNew ? "new-password" : "current-password"}
          required
          minLength={isNew ? 8 : undefined}
          hint={isNew ? "At least 8 characters" : undefined}
          error={fields.password}
        />
        {error && (
          <p role="alert" className="notice">
            {error}
          </p>
        )}
        <button type="submit" disabled={busy} className="btn-main w-full">
          {busy ? "One moment…" : isNew ? "Create account" : "Sign in"}
        </button>
      </form>
      <p className="soft mt-8">
        Ordered without an account?{" "}
        <Link to="/track" className="link text-ink">
          Track the order
        </Link>
      </p>
    </div>
  );
}

export default function Account() {
  useTitle("Your account");
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-[60vh]" aria-busy="true" />;
  return user ? <Orders /> : <Enter />;
}
