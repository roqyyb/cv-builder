import { useState } from "react";

import "../styles/PersonalInfo.css";

export default function PersonalInfo({ onChangePersonalData, personalData }) {
  return (
    <section className="card">
      <div className="header">
        <h2>Personal Information</h2>
      </div>
      <div className="input-group">
        <label htmlFor="name">Full Name</label>
        <input
          value={personalData.name}
          onChange={(e) => onChangePersonalData(e.target.id, e.target.value)}
          type="text"
          id="name"
          placeholder="Roqeeb Oladokun"
          required
        />
      </div>
      <div className="input-group">
        <label htmlFor="email">email</label>
        <input
          value={personalData.email}
          onChange={(e) => onChangePersonalData(e.target.id, e.target.value)}
          type="text"
          id="email"
          placeholder="example@email.com"
          required
        />
      </div>
      <div className="input-group">
        <label htmlFor="phone">Phone</label>
        <input
          value={personalData.phone}
          onChange={(e) => onChangePersonalData(e.target.id, e.target.value)}
          type="phone"
          id="phone"
          placeholder="123456789"
          required
        />
      </div>
      <div className="input-group">
        <label htmlFor="location">Location</label>
        <input
          value={personalData.location}
          onChange={(e) => onChangePersonalData(e.target.id, e.target.value)}
          type="text"
          id="location"
          placeholder="Lagos, Nigeria"
          required
        />
      </div>
      <div className="input-group">
        <label htmlFor="job-summary">Professional summary</label>
        <textarea
          value={personalData.summary}
          onChange={(e) => onChangePersonalData(e.target.id, e.target.value)}
          name=""
          id="summary"
          placeholder="A brief summary of your professional summary and goals..."
          required
        ></textarea>
      </div>
    </section>
  );
}
