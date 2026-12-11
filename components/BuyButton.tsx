"use client";
import { useState } from "react";
export default function BuyButton({ interval }: { interval: "monthly" | "yearly" }) {
  const [err, setErr] = useState("");
  async function go() {
    const email = prompt("Email for your receipt") || "";
    const r = await fetch("/api/paystack/checkout", { method: "POST", body: JSON.stringify({ email, interval }) });
    const d = await r.json();
    if (d.url) location.href = d.url; else setErr(d.error || "Could not start checkout.");
  }
  return <><button onClick={go}>Start Pro ({interval})</button>{err && <p className="fail">{err}</p>}</>;
}
