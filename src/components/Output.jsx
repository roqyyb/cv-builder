import "../styles/Output.css";

import OutputSection from "./OutputSection";
import OutputSubsection from "./OutputSubsection";
import OutputPersonalInfo from "./OutputPersonalInfo";

export default function Output({ personalData }) {
  return (
    <div id="content-to-print">
      <OutputPersonalInfo {...personalData} />

      <OutputSection title="Work Experience">
        <OutputSubsection
          title={"Software Engineer"}
          category={"Tech Corp"}
          desc={"Key description etc..."}
        />
      </OutputSection>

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
