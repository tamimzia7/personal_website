import { useParams } from "react-router-dom";
import { CaseStudyFeatures } from "../components/case-study/CaseStudyFeatures";
import { CaseStudyHero } from "../components/case-study/CaseStudyHero";
import { CaseStudyOverview } from "../components/case-study/CaseStudyOverview";
import { CaseStudyTechnologies } from "../components/case-study/CaseStudyTechnologies";
import { DevelopmentProcess } from "../components/case-study/DevelopmentProcess";
import { InterfaceShowcase } from "../components/case-study/InterfaceShowcase";
import { ProjectNavigation } from "../components/case-study/ProjectNavigation";
import { getProject } from "../data/projects";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { NotFound } from "./NotFound";

export function CaseStudy() {
  const { slug } = useParams<{ slug: string }>();
  const project = getProject(slug);

  useDocumentMeta({
    title: project?.caseStudy.meta.title ?? "Project not found | Tamim Zia",
    description:
      project?.caseStudy.meta.description ??
      "The requested project case study could not be found.",
    image: project?.coverImage ?? null,
  });

  if (!project) return <NotFound />;

  return (
    <div className="relative z-10 pb-8 pt-28 md:pt-32">
      <div className="shell">
        <CaseStudyHero project={project} />
        <CaseStudyOverview project={project} />
        <CaseStudyTechnologies project={project} />
        <CaseStudyFeatures project={project} />
        <InterfaceShowcase project={project} />
        <DevelopmentProcess project={project} />
        <ProjectNavigation project={project} />
      </div>
    </div>
  );
}
