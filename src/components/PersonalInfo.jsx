import { useState } from "react";

import "../styles/PersonalInfo.css";

export default function PersonalInfo() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [professionalSummary, setProfessionalSummary] = useState("");

  return (
    <section className="card">
      <div className="header">
        <h2>Personal Information</h2>
      </div>
      <div className="input-group">
        <label htmlFor="name">Full Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          id="name"
          placeholder="Roqeeb Oladokun"
          required
        />
      </div>
      <div className="input-group">
        <label htmlFor="email">email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="text"
          id="email"
          placeholder="example@email.com"
          required
        />
      </div>
      <div className="input-group">
        <label htmlFor="phone">Phone</label>
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          type="phone"
          id="phone"
          placeholder="123456789"
          required
        />
      </div>
      <div className="input-group">
        <label htmlFor="location">Location</label>
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          type="text"
          id="location"
          placeholder="Lagos, Nigeria"
          required
        />
      </div>
      <div className="input-group">
        <label htmlFor="job-summary">Professional summary</label>
        <textarea
          value={professionalSummary}
          onChange={(e) => setProfessionalSummary(e.target.value)}
          name=""
          id="job-summary"
          placeholder="A brief summary of your professional summary and goals..."
          required
        ></textarea>
      </div>
    </section>
  );
}
