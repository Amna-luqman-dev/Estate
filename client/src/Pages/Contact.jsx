import React, { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!name) errs.name = "Name required";
    if (!email) errs.email = "Email required";
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = "Invalid email";
    if (!message) errs.message = "Message required";

    setErrors(errs);

    if (Object.keys(errs).length === 0) {
      setSuccess("Message sent!");
      setName(""); setEmail(""); setMessage("");
      setTimeout(() => setSuccess(""), 3000);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
      <h1 className="text-3xl font-bold text-center mb-6">Contact Us</h1>
      {success && <p className="bg-green-200 text-green-700 p-3 rounded mb-4 text-center">{success}</p>}
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block font-semibold mb-1">Name</label>
          <input type="text" className="w-full p-3 border rounded-lg" value={name} onChange={e=>setName(e.target.value)} />
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
        </div>
        <div className="mb-4">
          <label className="block font-semibold mb-1">Email</label>
          <input type="email" className="w-full p-3 border rounded-lg" value={email} onChange={e=>setEmail(e.target.value)} />
          {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
        </div>
        <div className="mb-4">
          <label className="block font-semibold mb-1">Message</label>
          <textarea className="w-full p-3 border rounded-lg" value={message} onChange={e=>setMessage(e.target.value)} />
          {errors.message && <p className="text-red-500 text-sm">{errors.message}</p>}
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700">Send Message</button>
      </form>
    </div>
  );
}
