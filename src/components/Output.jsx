import "../styles/Output.css";

import OutputSection from "./OutputSection";
import OutputSubsection from "./OutputSubsection";
import OutputPersonalInfo from "./OutputPersonalInfo";

export default function Output({ personalData, exList, edList, skills }) {
  return (
    <div id="content-to-print">
      <OutputPersonalInfo {...personalData} />

      <OutputSection title="Work Experience">
        {exList.map((ex) => (
          <OutputSubsection
            key={ex.id}
            title={ex.title}
            desc={ex.desc}
            from={ex.from}
            to={ex.to}
            category={ex.company}
          />
        ))}
      </OutputSection>

      <OutputSection title="Education">
        {edList.map((ed) => (
          <OutputSubsection
            key={ed.id}
            title={ed.degree}
            category={ed.institution}
            desc={ed.desc}
            from={ed.from}
            to={ed.to}
          />
        ))}
      </OutputSection>

      <OutputSection title={"Skills"}>
        <div className="skills">
          {skills.map((s, index) => {
            if (s.trim()) return <span key={index}>{s}</span>;
          })}
        </div>
      </OutputSection>
    </div>
  );
}
