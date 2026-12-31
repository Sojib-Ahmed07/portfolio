// src/app/(site)/work/[slug]/page.jsx
import Link from "next/link";
import { notFound } from "next/navigation";
import { Logo } from "@/components/logo";
import { Contact } from "@/components/site/footer";
import { Gallery } from "@/components/site/gallery";
import { Nav } from "@/components/site/nav";
import { RichText } from "@/components/site/rich-text";
import { img } from "@/lib/images";
import { getProfile, getProject, getPublishedProjects } from "@/lib/queries";

export const generateStaticParams = async () => (await getPublishedProjects()).map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const p = await getProject((await params).slug);
  if (!p) return {};
  return { title: p.title, description: p.summary, openGraph: { title: p.title, description: p.summary, ...(p.coverUrl && { images: [img(p.coverUrl, 1200)] }) } };
}

export default async function ProjectPage({ params }) {
  const [p, me, all] = await Promise.all([getProject((await params).slug), getProfile(), getPublishedProjects()]);
  if (!p) notFound();
  const i = all.findIndex((x) => x.id === p.id);
  const next = all.length > 1 ? all[(i + 1) % all.length] : null;
  return (
    <>
      <Nav name={me.name} hasWork />
      <main className="case">
        <header>
          <h1>{p.title}</h1>
          <p>{p.summary}</p>
          {(p.liveUrl || p.repoUrl) && (
            <div className="case-links">
              {p.liveUrl && <a className="btn btn-main" href={p.liveUrl} target="_blank" rel="noreferrer">Visit the site</a>}
              {p.repoUrl && <a className="btn btn-ghost" href={p.repoUrl} target="_blank" rel="noreferrer">Read the code</a>}
            </div>
          )}
        </header>
        {p.videoUrl ? (
          <video className="case-cover" src={p.videoUrl} poster={img(p.coverUrl, 1800) || undefined} controls muted playsInline preload="metadata" />
        ) : p.coverUrl && <img className="case-cover" src={img(p.coverUrl, 1800)} alt={`${p.title} on screen`} />}
        <div className="case-body">
          <dl>
            {p.myRole && <><dt>My role</dt><dd>{p.myRole}</dd></>}
            {p.year && <><dt>Year</dt><dd>{p.year}</dd></>}
            {p.skills.length > 0 && <><dt>Built with</dt><dd><ul>{p.skills.map((s) => <li key={s.id}><Logo logo={s.logo} />{s.name}</li>)}</ul></dd></>}
          </dl>
          <div className="prose"><RichText text={p.body} /></div>
        </div>
        {p.gallery.length > 0 && <Gallery title={p.title} pictures={p.gallery} />}
        {next && <Link className="case-next" href={`/work/${next.slug}`}>Next project <strong>{next.title}</strong></Link>}
      </main>
      <Contact p={me} />
    </>
  );
}
