import emailIcon from "../assets/icons8-email-100.png";
import locationIcon from "../assets/icons8-location-100.png";
import phoneIcon from "../assets/icons8-phone-100.png";

export default function OutputPersonalInfo({
  name,
  email,
  phone,
  location,
  summary,
}) {
  console.log("personal data", summary);
  return (
    <div className="personal-info">
      <header>
        <h2 className="name">{name || "Your Name"}</h2>
        <div className="contact">
          <div className="email">
            <img src={emailIcon} alt="" className="icon" />{" "}
            {email || "email@example.com"}
          </div>
          <div className="phone">
            <img src={phoneIcon} alt="" className="icon" />{" "}
            {phone || "12345678910"}
          </div>
          <div className="location">
            <img src={locationIcon} alt="" className="icon" />{" "}
            {location || "Lagos, Nigeria"}
          </div>
        </div>
      </header>
      <footer>
        <h2 className="subtitle">Professional Summary</h2>
        <p className="details">{summary || "professional summary"}</p>
      </footer>
    </div>
  );
}
