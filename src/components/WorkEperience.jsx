import deleteIcon from "../assets/icons8-delete-100.png";

export default function WorkExperience({ onDelete }) {
  return (
    <div className="card">
      <div className="input-group">
        <label htmlFor="job-title">Job Title</label>
        <input type="text" id="job-title" placeholder="Software Engineer" />
      </div>
      <div className="input-group">
        <label htmlFor="company">Company</label>
        <input type="text" id="company" placeholder="Tech Corp" />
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
          placeholder=" Key responsibilities and achievements..."
        ></textarea>
      </div>

      <button onClick={onDelete} className="remove-btn">
        <img src={deleteIcon} alt="" aria-label="delete work experience" />
      </button>
    </div>
  );
}
