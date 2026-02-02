import Header from "./components/Header";
import "./App.css";
import PersonalInfo from "./components/PersonalInfo";
import WorkExperienceList from "./components/WorkExperienceList";
import EducationList from "./components/EducationList";
import Skills from "./components/Skills";
import Output from "./components/Output";
import { useState } from "react";

function App() {
  const [personalData, setPersonalData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    summary: "",
  });

  function handlePersonalDataChange(trigger, value) {
    setPersonalData({ ...personalData, [trigger]: value });
  }

  return (
    <div>
      <Header />
      <div id="app-wrapper">
        <main>
          <PersonalInfo
            onChangePersonalData={handlePersonalDataChange}
            personalData={personalData}
          />
          <WorkExperienceList />
          <EducationList />
          <Skills />
        </main>
        <aside>
          <Output personalData={personalData} />
        </aside>
      </div>
    </div>
  );
}

export default App;
