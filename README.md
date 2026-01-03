# 📇 Smart Contact Inbox

A full-stack Contact Management Web Application built using the **MERN Stack**.

## 📌 Project Overview

**Smart Contact Inbox** is a web application designed to streamline how businesses or individuals handle incoming inquiries. Users can submit contact requests, and administrators can efficiently manage, review, and resolve those requests through a centralized, real-time dashboard.

The project emphasizes core MERN fundamentals: **RESTful API design**, **database persistence**, and **state-driven UI workflows**.

---

## 🚀 Features

* **Request Submission:** Add new contact requests with built-in form validation.
* **Real-time Inbox:** View all submitted contacts instantly.
* **Status Highlighting:** Automatically highlight "New" vs. "Reviewed" contacts.
* **Administrative Actions:**
  * Mark contacts as **Reviewed** to track progress
  * **Delete** contacts after resolution
* **Responsive UI:** Clean, admin-style dashboard optimized for all screen sizes.
* **Persistent Storage:** Data is stored and managed via MongoDB.

---

## 🛠 Tech Stack

### Frontend
* **React.js (Vite)** – Fast development and optimized builds.
* **Tailwind CSS** – Utility-first CSS for a clean, modern UI.
* **Axios** – Promise-based HTTP client for API communication.

### Backend
* **Node.js & Express.js** – Robust backend environment and routing.
* **MongoDB & Mongoose** – NoSQL database with schema-based modeling.

---

## 🧩 Application Workflow

1.  **Submission:** Users submit contact details via the frontend form.
2.  **Storage:** Data is sent to the Express API and stored in MongoDB.
3.  **Management:** The Admin dashboard fetches all records. New entries are visually distinct.
4.  **Action:** The Admin toggles the "Reviewed" status or removes the record via the API.

---

## ⚙️ Local Setup Instructions

### 1️⃣ Clone the repository
```bash
git clone <your-github-repo-url>
cd smart-contact-inbox
```
### 2️⃣ Backend Setup

Navigate to the backend directory and install the necessary dependencies:

```bash
cd backend
npm install
```
**Configure Environment Variables:** Create a file named `.env` in the `backend/` root folder and add your configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```
**Start the Server:**
Run the following command to start the Node.js/Express server:

```bash
npm start
```
* **Backend Base URL:** `http://localhost:5000`

---

## 📡 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **POST** | `/api/contacts` | Create a new contact request |
| **GET** | `/api/contacts` | Fetch all contact requests |
| **PATCH** | `/api/contacts/:id` | Update status to "Reviewed" |
| **DELETE** | `/api/contacts/:id` | Permanently delete a contact |


---

## 🎯 Evaluation Focus

This project demonstrates proficiency in:

* **Building a complete CRUD** (Create, Read, Update, Delete) cycle.
* **Designing a clean REST API** structure.
* **Handling asynchronous state** in React.
* **Database integration** and schema design.
* **Writing maintainable** and readable code.

---

## 🔗 Live Demo
https://smart-contact-inbox.vercel.app/

---

## 📄 License
This project is created for evaluation and learning purposes.

## 👤 Author
**Charan Teja Sanku**

This project was built as part of a technical evaluation to demonstrate practical full-stack development skills rather than UI-heavy design.
