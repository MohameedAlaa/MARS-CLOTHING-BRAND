import AuthForm from "../components/AuthForm";
import Field from "../components/ui/Field";
import { useAuth } from "../context/AuthContext";
import useTitle from "../hooks/useTitle";

export default function SignIn() {
  const { login } = useAuth();
  useTitle("Sign in");
  return (
    <AuthForm
      title="Sign in"
      button="Sign in"
      onSubmit={login}
      other={{ text: "New here?", to: "/register", link: "Create an account" }}
    >
      <Field label="Email" name="email" type="email" autoComplete="email" required />
      <Field label="Password" name="password" type="password" autoComplete="current-password" required />
    </AuthForm>
  );
}
