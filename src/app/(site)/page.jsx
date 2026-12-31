// src/app/(site)/page.jsx
import Link from "next/link";
import { Contact } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { Nav } from "@/components/site/nav";
import { ProjectList } from "@/components/site/project-list";
import { RichText } from "@/components/site/rich-text";
import { Skills } from "@/components/site/skills";
import { img } from "@/lib/images";
import { getExperiences, getProfile, getProjectsBySkill, getPublishedProjects, getSkillGroups } from "@/lib/queries";

export default async function Home() {
  const [p, groups, jobs, projects, bySkill] = await Promise.all([
    getProfile(), getSkillGroups(), getExperiences(), getPublishedProjects(), getProjectsBySkill(),
  ]);
  const featured = projects.filter((x) => x.featured);
  const shown = featured.length ? featured : projects;
  return (
    <>
      <Nav name={p.name} hasWork={shown.length > 0} />
      <Hero name={p.name} role={p.role} headline={p.headline} intro={p.intro} hasWork={shown.length > 0} />
      <main>
        {shown.length > 0 && (
          <section id="work" className="section">
            <h2>Work</h2>
            <ProjectList projects={shown} />
            {projects.length > shown.length && <Link className="btn btn-ghost" href="/work">See all {projects.length} projects</Link>}
          </section>
        )}
        {groups.length > 0 && (
          <section id="skills" className="section">
            <h2>What I work with</h2>
            <Skills groups={groups} projectsBySkill={bySkill} />
          </section>
        )}
        <section id="about" className="section about">
          <h2>About</h2>
          <div className="about-grid" data-photo={!!p.photoUrl}>
            {p.photoUrl && <img src={img(p.photoUrl, 900)} alt={p.name} loading="lazy" />}
            <div>
              <div className="prose"><RichText text={p.about} /></div>
              {jobs.length > 0 && (
                <ul className="jobs">
                  {jobs.map((j) => (
                    <li key={j.id}>
                      <h3>{j.role}, {j.companyUrl ? <a href={j.companyUrl} target="_blank" rel="noreferrer">{j.company}</a> : j.company}</h3>
                      {j.period && <span>{j.period}</span>}
                      <p>{j.summary}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      </main>
      <Contact p={p} />
    </>
  );
}
