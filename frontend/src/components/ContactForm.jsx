import { useState } from "react";
import axios from "axios";

const API_URL = "https://smart-contact-inbox.onrender.com/api/contacts";

export default function ContactForm({ refresh }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const isValid = form.name && form.email && form.phone;

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(API_URL, form);
    setForm({ name: "", email: "", phone: "", message: "" });
    refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      <input
        className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
        placeholder="Full Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
        placeholder="Email Address"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input
        className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
        placeholder="Phone Number"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />

      <textarea
        className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
        placeholder="Message (optional)"
        rows="4"
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
      />

      <button
        disabled={!isValid}
        className={`w-full py-3 rounded-lg font-semibold text-white ${
          isValid
            ? "bg-blue-600 hover:bg-blue-700"
            : "bg-slate-400 cursor-not-allowed"
        }`}
      >
        Submit Contact
      </button>

    </form>
  );
}
