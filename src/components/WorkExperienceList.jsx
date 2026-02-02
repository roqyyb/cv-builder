import { useState } from "react";
import "../styles/WorkExperienceList.css";
import WorkExperience from "./WorkEperience";

export default function WorkExperienceList({
  onAddExperience,
  onDeleteExperience,
  exList,
  onExListDataChange,
}) {
  // const [list, setList] = useState([]);

  return (
    <section id="work-experience-container" className="card">
      <div className="header">
        <h2>Work Experience</h2>
        <button onClick={onAddExperience} id="add-btn">
          <span>+</span> Add Experience
        </button>
      </div>
      {exList.length === 0 && (
        <p className="no-content-msg">
          No work experience added yet. Click "Add Experience" to get started.
        </p>
      )}
      {exList.map((ex) => (
        <WorkExperience
          {...ex}
          key={ex.id}
          onDeleteExperience={onDeleteExperience}
          onExListDataChange={onExListDataChange}
        />
      ))}
    </section>
  );
}
