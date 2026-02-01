import "../styles/Header.css";

export default function Header() {
  function handlePrint() {
    window.print();
  }

  return (
    <header className="main-header">
      <div id="header">
        <div id="logo">
          <img
            src="https://img.icons8.com/?size=100&id=23877&format=png&color=000000"
            alt="logo"
          />
          <h1>CV Builder</h1>
        </div>
        <button onClick={handlePrint}>
          {" "}
          <img
            src="https://img.icons8.com/?size=100&id=sXUnPq4XYR1D&format=png&color=000000"
            alt=""
          />
          Download PDF
        </button>
      </div>
    </header>
  );
}
