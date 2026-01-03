import axios from "axios";

const API_URL = "https://smart-contact-inbox.onrender.com/api/contacts";

export default function ContactItem({ contact, refresh }) {
  const markReviewed = async () => {
    await axios.patch(`${API_URL}/${contact._id}`);
    refresh();
  };

  const deleteContact = async () => {
    if (window.confirm("Delete this contact?")) {
      await axios.delete(`${API_URL}/${contact._id}`);
      refresh();
    }
  };

  return (
    <div
      className={`rounded-2xl border p-6 mb-6 shadow-md ${
        contact.status === "New"
          ? "bg-blue-50 border-blue-300"
          : "bg-white border-slate-200"
      }`}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-bold text-slate-800">
            {contact.name}
          </h3>
          <p className="text-sm text-slate-600">{contact.email}</p>
          <p className="text-sm text-slate-600">{contact.phone}</p>
        </div>

        <span
          className={`text-xs px-3 py-1 rounded-full font-semibold ${
            contact.status === "New"
              ? "bg-blue-600 text-white"
              : "bg-slate-200 text-slate-700"
          }`}
        >
          {contact.status}
        </span>
      </div>

      {contact.message && (
        <div className="mt-4 border-l-4 border-blue-500 pl-4">
          <p className="text-sm text-slate-700">
            {contact.message}
          </p>
        </div>
      )}

      <div className="flex gap-3 mt-6">
        {contact.status === "New" && (
          <button
            onClick={markReviewed}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
          >
            Mark Reviewed
          </button>
        )}

        <button
          onClick={deleteContact}
          className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
