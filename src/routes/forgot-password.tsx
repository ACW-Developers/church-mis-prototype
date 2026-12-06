import { createFileRoute, Link } from "@tanstack/react-router";
import { MailCheck } from "lucide-react";
import { useState, type FormEvent } from "react";

import { AuthLayout } from "@/components/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/forgot-password")({
  head: () => pageHead("Reset password", "Request a link to reset your church workspace password."),
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Tell us your email and we'll help you get back in."
      footer={
        <Link to="/" className="font-semibold text-primary underline-offset-4 hover:underline">
          Back to sign in
        </Link>
      }
    >
      {submitted ? (
        <div role="status" className="rounded-2xl bg-success-soft p-5 text-sm text-foreground">
          <MailCheck className="size-6 text-success" aria-hidden="true" />
          <p className="mt-3 font-semibold">Request noted for {email.trim()}</p>
          <p className="mt-1 text-muted-foreground">
            Reset emails will be sent once accounts are connected. For now, you can sign in with any
            details.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="forgot-email">Email address</Label>
            <Input
              id="forgot-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="h-11 rounded-xl"
            />
          </div>
          {error ? (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          ) : null}
          <Button type="submit" className="h-12 w-full rounded-xl text-base shadow-soft">
            Send reset link
          </Button>
        </form>
      )}
    </AuthLayout>
  );
}
