import ContactItem from "./ContactItem";

export default function ContactList({ contacts, refresh }) {
  return (
    <section>
      <h2 className="text-3xl font-bold text-slate-800 mb-6">
        Inbox
      </h2>

      {contacts.length === 0 && (
        <div className="bg-white rounded-xl p-8 text-center text-slate-500 shadow">
          No contact requests yet.
        </div>
      )}

      {contacts.map((contact) => (
        <ContactItem
          key={contact._id}
          contact={contact}
          refresh={refresh}
        />
      ))}
    </section>
  );
}
