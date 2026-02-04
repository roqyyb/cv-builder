import { useState } from "react";
import Education from "./Education";

export default function EducationList({
  onAddEducation,
  onDeleteEducation,
  edList,
  onEducationListChange,
}) {
  return (
    <section className="card">
      <div className="header">
        <h2>Education</h2>
        <button onClick={onAddEducation} id="add-btn">
          <span>+</span> Add Education
        </button>
      </div>
      <>
        {edList.length === 0 && (
          <p className="no-content-msg">
            No work education added yet. Click "Add Education" to get started.
          </p>
        )}
        {edList.map((ed) => (
          <Education
            {...ed}
            key={ed.id}
            onDeleteEducation={onDeleteEducation}
            onEducationListChange={onEducationListChange}
          />
        ))}
      </>
    </section>
  );
}
