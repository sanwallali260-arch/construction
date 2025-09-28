"use client";

import { useState } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thanks ${name}! We'll contact you at ${email}.`);
    setName(""); setCompany(""); setEmail(""); setMessage("");
  };

  return (
    <section className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-semibold mb-6">Contact Us</h2>

      <form onSubmit={submit} className="bg-white p-6 rounded-lg shadow space-y-4">
        <input className="w-full border px-3 py-2 rounded" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input className="w-full border px-3 py-2 rounded" placeholder="Company (optional)" value={company} onChange={(e) => setCompany(e.target.value)} />
        <input type="email" className="w-full border px-3 py-2 rounded" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <textarea className="w-full border px-3 py-2 rounded" placeholder="Project details / message" value={message} onChange={(e) => setMessage(e.target.value)} rows={4} required />
        <div className="flex justify-end">
          <button type="submit" className="bg-slate-800 text-white px-4 py-2 rounded">Send Request</button>
        </div>
      </form>

      <div className="mt-6 text-sm text-gray-600">
        <p><strong>Office:</strong> 123 Builder Lane, City</p>
        <p><strong>Phone:</strong> +1 (555) 321-0000</p>
        <p><strong>Email:</strong> info@stonebridge.com</p>
      </div>
    </section>
  );
}
