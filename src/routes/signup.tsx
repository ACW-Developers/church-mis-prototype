import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { AuthLayout } from "@/components/auth-layout";
import { PasswordInput } from "@/components/password-input";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useChurchSettings } from "@/lib/church-settings";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/signup")({
  head: () => pageHead("Create account", "Set up your church's management workspace in a minute."),
  component: SignUpPage,
});

function SignUpPage() {
  const navigate = useNavigate();
  const { updateSettings } = useChurchSettings();
  const [values, setValues] = useState({
    name: "",
    church: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [error, setError] = useState("");

  const set = (key: keyof typeof values) => (event: { target: { value: string } }) =>
    setValues((current) => ({ ...current, [key]: event.target.value }));

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = values.name.trim();
    const church = values.church.trim();
    const email = values.email.trim();
    let message = "";
    if (!name) message = "Enter your full name.";
    else if (!church) message = "Enter your church's name.";
    else if (!/^\S+@\S+\.\S+$/.test(email)) message = "Enter a valid email address.";
    else if (values.password.length < 8) message = "Use a password of at least 8 characters.";
    else if (values.password !== values.confirm) message = "The two passwords don't match.";
    setError(message);
    if (message) return;
    updateSettings({ adminName: name, churchName: church, email });
    toast.success(`Welcome, ${name.split(/\s+/)[0] ?? name}`);
    void navigate({ to: "/dashboard" });
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Set up a welcoming home for your church office."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/" className="font-semibold text-primary underline-offset-4 hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="signup-name">Full name</Label>
            <Input
              id="signup-name"
              autoComplete="name"
              value={values.name}
              onChange={set("name")}
              className="h-11 rounded-xl"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="signup-church">Church name</Label>
            <Input
              id="signup-church"
              autoComplete="organization"
              value={values.church}
              onChange={set("church")}
              className="h-11 rounded-xl"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="signup-email">Email address</Label>
          <Input
            id="signup-email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={set("email")}
            className="h-11 rounded-xl"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="signup-password">Password</Label>
            <PasswordInput
              id="signup-password"
              autoComplete="new-password"
              value={values.password}
              onChange={set("password")}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="signup-confirm">Confirm password</Label>
            <PasswordInput
              id="signup-confirm"
              autoComplete="new-password"
              value={values.confirm}
              onChange={set("confirm")}
            />
          </div>
        </div>
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
        <Button type="submit" className="h-12 w-full rounded-xl text-base shadow-soft">
          Create account
        </Button>
      </form>
    </AuthLayout>
  );
}
