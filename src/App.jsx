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

  const [exList, setExList] = useState([]);
  const [edList, setEdList] = useState([]);
  const [skills, setSkills] = useState([]);

  function handleSkillsChange(e) {
    const value = e.target.value;

    const newSkills = value.split(",");
    setSkills(newSkills);
  }

  function handleAddEducation() {
    const newEd = {
      id: crypto.randomUUID(),
      degree: "",
      institution: "",
      from: "",
      to: "",
      desc: "",
    };

    setEdList([...edList, newEd]);
  }

  function handleDeleteEducation(id) {
    const newList = edList.filter((ed) => ed.id !== id);
    setEdList(newList);
  }

  function handleEducationDataChange(e, edID) {
    setEdList((oldList) => {
      const newList = oldList.map((ed) => {
        if (ed.id === edID) {
          // console.log(e.target.id, e.target.value);
          return { ...ed, [e.target.id]: e.target.value };
        }
        return ed;
      });

      return newList;
    });
  }

  function handleAddExperience() {
    const newEx = {
      id: crypto.randomUUID(),
      title: "",
      company: "",
      from: "",
      to: "",
      desc: "",
    };

    setExList([...exList, newEx]);
  }

  function handleDeleteExperience(id) {
    const newList = exList.filter((ex) => ex.id !== id);
    setExList(newList);
  }

  function handleExListDataChange(e, exID) {
    setExList((oldList) => {
      const newList = oldList.map((ex) => {
        if (ex.id === exID) {
          // console.log(e.target.id, e.target.value);
          return { ...ex, [e.target.id]: e.target.value };
        }
        return ex;
      });

      return newList;
    });
  }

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
          <WorkExperienceList
            onAddExperience={handleAddExperience}
            onDeleteExperience={handleDeleteExperience}
            exList={exList}
            onExListDataChange={handleExListDataChange}
          />
          <EducationList
            onAddEducation={handleAddEducation}
            onDeleteEducation={handleDeleteEducation}
            edList={edList}
            onEducationListChange={handleEducationDataChange}
          />
          <Skills onChangeSkills={handleSkillsChange} />
        </main>
        <aside>
          <Output
            personalData={personalData}
            exList={exList}
            edList={edList}
            skills={skills}
          />
        </aside>
      </div>
    </div>
  );
}

export default App;
