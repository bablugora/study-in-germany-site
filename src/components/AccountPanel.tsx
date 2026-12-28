"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function AccountPanel() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);

    try {
      const response = await fetch(
        mode === "register" ? "/api/auth/register" : "/api/auth/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        },
      );
      const result = (await response.json()) as {
        error?: string;
        user?: { role: "student" | "admin" };
      };
      if (!response.ok) {
        setError(result.error ?? "Could not complete the request.");
        return;
      }
      router.push(result.user?.role === "admin" ? "/admin" : "/");
      router.refresh();
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="account-card">
      <div className="portal-kicker">SECURE TEAM ACCESS</div>
      <h1 className="portal-title">
        {mode === "login" ? "Welcome back." : "Create your account."}
      </h1>
      <p className="portal-lead">
        Sign in to review visa enquiries, or create an account before admin
        access is granted.
      </p>
      <div className="account-tabs" role="tablist" aria-label="Account action">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "login"}
          onClick={() => { setMode("login"); setError(""); }}
        >
          Sign in
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "register"}
          onClick={() => { setMode("register"); setError(""); }}
        >
          Create account
        </button>
      </div>
      <form className="portal-form" onSubmit={submit}>
        {mode === "register" && (
          <label>
            <span>Your name</span>
            <input
              autoComplete="name"
              maxLength={80}
              minLength={2}
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </label>
        )}
        <label>
          <span>Email address</span>
          <input
            autoComplete="email"
            maxLength={254}
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>
        <label>
          <span>Password</span>
          <input
            autoComplete={mode === "register" ? "new-password" : "current-password"}
            maxLength={128}
            minLength={mode === "register" ? 10 : 1}
            required
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          {mode === "register" && (
            <small>Use at least 10 characters.</small>
          )}
        </label>
        {error && <p className="portal-error" role="alert">{error}</p>}
        <button className="button button-dark" type="submit" disabled={busy}>
          {busy ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}
        </button>
      </form>
      <p className="account-footnote">
        This prototype stores account data locally. New accounts need an admin
        role before they can open the private enquiry inbox.
      </p>
      <Link className="back-link" href="/">Back to My Dream Guide →</Link>
    </section>
  );
}
