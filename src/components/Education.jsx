import deleteIcon from "../assets/icons8-delete-100.png";
import "../styles/Education.css";

export default function Education({ onDelete }) {
  return (
    <div className="card">
      <div className="input-group">
        <label htmlFor="degree">Degree</label>
        <input
          type="text"
          id="degree"
          placeholder="Bachelor of Science in Computer Science"
        />
      </div>
      <div className="input-group">
        <label htmlFor="institution">Institution</label>
        <input type="text" id="institution" placeholder="University Name" />
      </div>

      <div className="date">
        <div className="input-group">
          <label htmlFor="start-date">Start Date</label>
          <input type="month" id="start-date" />
        </div>
        <div className="input-group">
          <label htmlFor="end-date">End Date</label>
          <input type="month" id="end-date" />
        </div>
      </div>

      <div className="input-group">
        <label htmlFor="description">Description</label>
        <textarea
          name=""
          id="description"
          placeholder="Honors, relevant coursework, activities..."
        ></textarea>
      </div>

      <button onClick={onDelete} className="remove-btn">
        <img src={deleteIcon} alt="" aria-label="delete work experience" />
      </button>
    </div>
  );
}
