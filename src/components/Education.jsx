import deleteIcon from "../assets/icons8-delete-100.png";
import "../styles/Education.css";

export default function Education({
  onDeleteEducation,
  onEducationListChange,
  id,
  degree,
  institution,
  from,
  to,
  desc,
}) {
  return (
    <div className="card">
      <div className="input-group">
        <label htmlFor="degree">Degree</label>
        <input
          type="text"
          id="degree"
          value={degree}
          onChange={(e) => onEducationListChange(e, id)}
          placeholder="Bachelor of Science in Computer Science"
        />
      </div>
      <div className="input-group">
        <label htmlFor="institution">Institution</label>
        <input
          type="text"
          id="institution"
          value={institution}
          onChange={(e) => onEducationListChange(e, id)}
          placeholder="University Name"
        />
      </div>

      <div className="date">
        <div className="input-group">
          <label htmlFor="from">Start Date</label>
          <input
            type="month"
            id="from"
            value={from}
            onChange={(e) => onEducationListChange(e, id)}
          />
        </div>
        <div className="input-group">
          <label htmlFor="to">End Date</label>
          <input
            type="month"
            id="to"
            value={to}
            onChange={(e) => onEducationListChange(e, id)}
          />
        </div>
      </div>

      <div className="input-group">
        <label htmlFor="description">Description</label>
        <textarea
          name=""
          id="description"
          value={desc}
          onChange={(e) => onEducationListChange(e, id)}
          placeholder="Honors, relevant coursework, activities..."
        ></textarea>
      </div>

      <button onClick={() => onDeleteEducation(id)} className="remove-btn">
        <img src={deleteIcon} alt="" aria-label="delete work experience" />
      </button>
    </div>
  );
}
