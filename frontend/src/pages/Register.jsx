import AuthForm from "../components/AuthForm";
import Field from "../components/ui/Field";
import { useAuth } from "../context/AuthContext";
import useTitle from "../hooks/useTitle";

export default function Register() {
  const { register } = useAuth();
  useTitle("Create an account");
  return (
    <AuthForm
      title="Create an account"
      button="Create account"
      onSubmit={register}
      other={{ text: "Already have one?", to: "/sign-in", link: "Sign in" }}
    >
      <Field label="Full name" name="name" autoComplete="name" required minLength={2} maxLength={80} />
      <Field label="Email" name="email" type="email" autoComplete="email" required />
      <Field label="Password" name="password" type="password" autoComplete="new-password" hint="At least 8 characters" required minLength={8} maxLength={72} />
    </AuthForm>
  );
}
