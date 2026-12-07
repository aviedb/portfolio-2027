import { About } from "@/components/About";
import { ActiveSectionProvider } from "@/components/ActiveSection";
import { Contact } from "@/components/Contact";
import { Editor } from "@/components/Editor";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Feedback } from "@/components/Feedback";
import { Hero } from "@/components/Hero";
import { PrinciplesBand } from "@/components/PrinciplesBand";
import { SectionIndex } from "@/components/SectionIndex";
import { Toolbox } from "@/components/Toolbox";
import { WhatIDo } from "@/components/WhatIDo";
import { WorkSection } from "@/components/WorkSection";
import { sections } from "@/content/site";

const sectionIds = sections.map((s) => s.id);

/** aviedb.info — the homepage "file". Renders the main panel and its outline. */
export default function Home() {
  return (
    <ActiveSectionProvider ids={sectionIds}>
      <Editor>
        <Hero />
        <WorkSection />
        <PrinciplesBand />
        <About />
        <Experience />
        <Education />
        <WhatIDo />
        <Toolbox />
        <Feedback />
        <Contact />
      </Editor>
      <SectionIndex items={sections} />
    </ActiveSectionProvider>
  );
}
