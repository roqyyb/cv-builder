import "../styles/Output.css";

import OutputSection from "./OutputSection";
import OutputSubsection from "./OutputSubsection";
import OutputPersonalInfo from "./OutputPersonalInfo";

export default function Output({ personalData, exList }) {
  return (
    <div id="content-to-print">
      <OutputPersonalInfo {...personalData} />

      {exList.map((ex) => (
        <OutputSection key={ex.id} title="Work Experience">
          <OutputSubsection {...ex} />
        </OutputSection>
      ))}

      <OutputSection title="Education">
        <OutputSubsection title={"Degree"} category={"Institution Name"} />
      </OutputSection>

      <OutputSection title={"Skills"}>
        <div className="skills">
          <span>Javascript</span>
          <span>React</span>
          <span>Node.js</span>
          <span>Typescript</span>
        </div>
      </OutputSection>
    </div>
  );
}
