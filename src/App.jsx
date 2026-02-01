import Header from "./components/Header";
import "./App.css";
import PersonalInfo from "./components/PersonalInfo";
import WorkExperienceList from "./components/WorkExperienceList";
import EducationList from "./components/EducationList";
import Skills from "./components/Skills";
import Output from "./components/Output";

function App() {
  return (
    <div>
      <Header />
      <div id="app-wrapper">
        <main>
          <PersonalInfo />
          <WorkExperienceList />
          <EducationList />
          <Skills />
        </main>
        <aside>
          <Output />
        </aside>
      </div>
    </div>
  );
}

export default App;
