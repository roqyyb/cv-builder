import { useState } from "react";
import "../styles/WorkExperienceList.css";
import WorkExperience from "./WorkEperience";

export default function WorkExperienceList() {
  const [list, setList] = useState([]);

  function handleClick() {
    console.log("handleClick");
    const newExperience = {
      id: crypto.randomUUID(),
    };

    setList([...list, newExperience]);
  }

  function handleDelete(id) {
    console.log(id);
    const newList = list.filter((ex) => ex.id !== id);
    setList(newList);
  }

  if (list.length === 0) {
  }

  return (
    <section id="work-experience-container" className="card">
      <div className="header">
        <h2>Work Experience</h2>
        <button onClick={handleClick} id="add-btn">
          <span>+</span> Add Experience
        </button>
      </div>
      {list.length === 0 && (
        <p className="no-content-msg">
          No work experience added yet. Click "Add Experience" to get started.
        </p>
      )}
      {list.map((ex) => (
        <WorkExperience key={ex.id} onDelete={() => handleDelete(ex.id)} />
      ))}
    </section>
  );
}
