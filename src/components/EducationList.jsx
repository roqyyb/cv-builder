import { useState } from "react";
import Education from "./Education";

export default function EducationList() {
  const [list, setList] = useState([]);

  function handleClick() {
    const newEducation = {
      id: crypto.randomUUID(),
    };

    setList([...list, newEducation]);
  }
  function handleDelete(id) {
    const newList = list.filter((ed) => ed.id !== id);
    setList(newList);
  }

  return (
    <section className="card">
      <div className="header">
        <h2>Education</h2>
        <button onClick={handleClick} id="add-btn">
          <span>+</span> Add Education
        </button>
      </div>
      <>
        {list.length === 0 && (
          <p className="no-content-msg">
            No work education added yet. Click "Add Education" to get started.
          </p>
        )}
        {list.map((ed) => (
          <Education key={ed.id} onDelete={() => handleDelete(ed.id)} />
        ))}
      </>
    </section>
  );
}
