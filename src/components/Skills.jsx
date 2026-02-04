export default function Skills({ onChangeSkills }) {
  return (
    <section className="card">
      <div className="header">
        <h2>Skills</h2>
      </div>
      <div className="input-group">
        <label htmlFor="skills">Skills(comma-separated)</label>
        <textarea
          name="skills"
          id="skills"
          onChange={onChangeSkills}
          placeholder="Javascript, React, Typescript, Node.js, Pyhton, SQL"
        ></textarea>
      </div>
    </section>
  );
}
