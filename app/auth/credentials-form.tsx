"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient } from "@/lib/supabase/client";

export function CredentialsForm({ mode, checkConfirmation = false, destination = "/" }: {
  mode: "login" | "signup";
  checkConfirmation?: boolean;
  destination?: "/" | "/generate" | "/dashboard";
}) {
  const signup = mode === "signup";
  const title = signup ? "Sign up" : "Log in";
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [confirmationSent, setConfirmationSent] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const email = String(fields.get("email")).trim();
    const password = String(fields.get("password"));
    const supabase = createClient();
    setPending(true);
    setError("");
    setConfirmationSent(false);

    try {
      const result = signup
        ? await supabase.auth.signUp({
            email,
            password,
            options: { emailRedirectTo: new URL("/auth/callback", window.location.origin).href },
          })
        : await supabase.auth.signInWithPassword({ email, password });

      if (result.error) {
        setError(result.error.message);
      } else if (result.data.session) {
        window.location.assign(destination);
      } else if (signup) {
        setConfirmationSent(true);
      }
    } catch {
      setError("Authentication is temporarily unavailable. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <h1 className="mb-6 text-3xl font-bold">{title}</h1>
      {checkConfirmation && (
        <p className="mb-4 text-sm text-slate-600">
          Log in to continue. If your email is still unconfirmed, open the link in your confirmation email.
        </p>
      )}
      <form onSubmit={submit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="auth-email">Email</Label>
          <Input id="auth-email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="auth-password">Password</Label>
          <Input
            id="auth-password"
            name="password"
            type="password"
            autoComplete={signup ? "new-password" : "current-password"}
            minLength={signup ? 6 : undefined}
            required
          />
        </div>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        {confirmationSent && <p role="status">Check your email to confirm your account.</p>}
        {signup && (
          <p className="text-sm text-slate-600">
            Review the <Link href="/terms" className="underline">Terms of Service</Link> and{" "}
            <Link href="/privacy" className="underline">Privacy Policy</Link> before signing up.
          </p>
        )}
        <Button className="w-full" type="submit" disabled={pending}>
          {pending ? "Please wait…" : title}
        </Button>
      </form>
      <p className="mt-5 text-sm">
        {signup ? "Already have an account? " : "New to descgen? "}
        <Link href={signup ? "/login" : "/signup"} className="text-cyan-700 underline">
          {signup ? "Log in" : "Sign up"}
        </Link>
      </p>
    </main>
  );
}
