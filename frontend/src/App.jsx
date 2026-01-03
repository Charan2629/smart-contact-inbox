import { useEffect, useState } from "react";
import axios from "axios";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";

const API_URL = "https://smart-contact-inbox.onrender.com/api/contacts";

function App() {
  const [contacts, setContacts] = useState([]);

  const fetchContacts = async () => {
    const res = await axios.get(API_URL);
    setContacts(res.data);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-6xl mx-auto px-6 py-8">

        {/* HEADER (Balanced Height) */}
        <div className="rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-8 py-6 mb-10 shadow-xl">
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Smart Contact Inbox
          </h1>

          <p className="mt-2 max-w-2xl text-blue-100 text-base">
            Manage, review, and take action on incoming contact requests from a single dashboard.
          </p>

          {/* TAGS (BACK, BUT SUBTLE) */}
          <div className="mt-4 flex flex-wrap gap-3">
            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-white/20 text-white">
              MERN Stack
            </span>
            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-white/20 text-white">
              Admin Dashboard
            </span>
            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-white/20 text-white">
              CRUD Operations
            </span>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">

          {/* FORM */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-1">
              Add New Contact
            </h2>
            <p className="text-slate-500 mb-6 text-sm">
              Capture incoming contact details for structured review.
            </p>

            <ContactForm refresh={fetchContacts} />
          </div>

          {/* WORKFLOW (COLOR RESTORED, NOT OVERPOWERING) */}
          <div className="rounded-2xl bg-blue-50 border border-blue-200 p-8 shadow-md">
            <h3 className="text-lg font-bold text-blue-700 mb-4">
              Inbox Workflow
            </h3>

            <ul className="space-y-3 text-blue-700 text-sm">
              <li>• New contacts are highlighted automatically</li>
              <li>• Mark contacts as reviewed once processed</li>
              <li>• Delete contacts after resolution</li>
            </ul>
          </div>

        </div>

        {/* INBOX */}
        <ContactList contacts={contacts} refresh={fetchContacts} />

      </div>
    </div>
  );
}

export default App;
