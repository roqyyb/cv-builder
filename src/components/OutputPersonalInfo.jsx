import emailIcon from "../assets/icons8-email-100.png";
import locationIcon from "../assets/icons8-location-100.png";
import phoneIcon from "../assets/icons8-phone-100.png";

export default function OutputPersonalInfo({
  email,
  phone,
  location,
  jobSummary,
}) {
  return (
    <div className="personal-info">
      <header>
        <h2 className="name">Roqeeb Oladokun</h2>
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
        <p className="details">{jobSummary || "professional summary"}</p>
      </footer>
    </div>
  );
}
