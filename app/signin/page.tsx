"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
export default function SignIn() {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr("");
    const f = new FormData(e.currentTarget); const email = String(f.get("email")), password = String(f.get("password"));
    if (mode === "up") {
      const r = await fetch("/api/signup", { method: "POST", body: JSON.stringify({ email, password }) });
      if (!r.ok) return setErr((await r.json()).error);
    }
    const r = await signIn("credentials", { email, password, redirect: false });
    if (r?.error) setErr("Email or password is wrong."); else location.href = "/";
  }
  return (
    <main>
      <h1>{mode === "in" ? "Sign in" : "Create your account"}</h1>
      <form onSubmit={submit} style={{ display: "grid", gap: ".75rem", maxWidth: "22rem" }}>
        <label>Email<input name="email" type="email" required style={{ width: "100%", padding: ".5rem" }} /></label>
        <label>Password<input name="password" type="password" minLength={8} required style={{ width: "100%", padding: ".5rem" }} /></label>
        <button>{mode === "in" ? "Sign in" : "Create account"}</button>
        {err && <p className="fail" role="alert">{err}</p>}
      </form>
      <p><a href="#" onClick={(e) => { e.preventDefault(); setMode(mode === "in" ? "up" : "in"); }}>{mode === "in" ? "New here? Create an account" : "Have an account? Sign in"}</a></p>
    </main>
  );
}
