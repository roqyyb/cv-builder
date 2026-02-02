import { formatDate } from "../utils/dateFormatter";

export default function OutputSubsection({
  title,
  from = "Present",
  to = "Present",
  category,
  desc,
}) {
  console.log(from, to);
  return (
    <div className="category">
      <header>
        <h3>{title}</h3>
        <div className="date">
          <span className="from">{formatDate(from)} </span>
          {" - "}
          <span className="to">{formatDate(to)}</span>
        </div>
      </header>
      <div className="company">
        <p>{category}</p>
      </div>
      <div className="description">
        <p>{desc}</p>
      </div>
    </div>
  );
}
