import { useState } from "react";
import deleteIcon from "../assets/icons8-delete-100.png";

export default function WorkExperience({
  onDeleteExperience,
  onExListDataChange,
  id,
  title,
  company,
  from,
  to,
  desc,
}) {
  return (
    <div className="card">
      <div className="input-group">
        <label htmlFor="job-title">Job Title</label>
        <input
          value={title}
          onChange={(e) => onExListDataChange(e, id)}
          type="text"
          id="title"
          placeholder="Software Engineer"
        />
      </div>

      <div className="input-group">
        <label htmlFor="company">Company</label>
        <input
          value={company}
          onChange={(e) => onExListDataChange(e, id)}
          type="text"
          id="company"
          placeholder="Tech Corp"
        />
      </div>
      <div className="date">
        <div className="input-group">
          <label htmlFor="from">Start Date</label>
          <input
            value={from}
            onChange={(e) => onExListDataChange(e, id)}
            type="month"
            id="from"
          />
        </div>
        <div className="input-group">
          <label htmlFor="end-date">End Date</label>
          <input
            value={to}
            onChange={(e) => onExListDataChange(e, id)}
            type="month"
            id="to"
          />
        </div>
      </div>
      <div className="input-group">
        <label htmlFor="desc">Description</label>
        <textarea
          value={desc}
          onChange={(e) => onExListDataChange(e, id)}
          name=""
          id="desc"
          placeholder="Key responsibilities and achievements..."
        ></textarea>
      </div>
      <button onClick={() => onDeleteExperience(id)} className="remove-btn">
        <img src={deleteIcon} alt="" aria-label="delete work experience" />
      </button>
    </div>
  );
}
