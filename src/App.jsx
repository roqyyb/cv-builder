import Header from "./components/Header";
import "./App.css";
import PersonalInfo from "./components/PersonalInfo";
import WorkExperienceList from "./components/WorkExperienceList";
import EducationList from "./components/EducationList";

function App() {
  return (
    <div>
      <Header />
      <main id="app-wrapper">
        <PersonalInfo />
        <WorkExperienceList />
        <EducationList />
      </main>
    </div>
  );
}

export default App;
