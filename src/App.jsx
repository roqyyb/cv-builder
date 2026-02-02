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
          <EducationList />
          <Skills />
        </main>
        <aside>
          <Output personalData={personalData} exList={exList} />
        </aside>
      </div>
    </div>
  );
}

export default App;
