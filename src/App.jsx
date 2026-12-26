import { lazy, Suspense, useRef, useState } from "react";
import { profile, projects, skills, experience, hobbies } from "./data";
const Flow = lazy(() => import("./Flow"));

const asset = path => import.meta.env.BASE_URL + path;
const photos = Array.from({ length: 9 }, (_, i) => asset(`images/gallery/gallery${i + 1}.jpeg`));

function Gallery() {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const move = step => setIndex(current => (current + step + photos.length) % photos.length);
  return (
    <section id="gallery">
      <h2>Gallery</h2>
      <div className="gallery">
        {photos.map((src, i) => (
          <button key={src} onClick={() => {
            setIndex(i);
            dialog.current.showModal();
          }}>
            <img src={src} alt={`View photo ${i + 1}`} loading="lazy" />
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-label="Photo viewer" onKeyDown={event => {
        if (event.key === "ArrowRight") move(1);
        if (event.key === "ArrowLeft") move(-1);
      }}>
        <button onClick={() => dialog.current.close()}>Close ×</button>
        <img src={photos[index]} alt={`Photo ${index + 1} of 9`} />
        <button onClick={() => move(-1)}>← Previous</button>
        <button onClick={() => move(1)}>Next →</button>
      </dialog>
    </section>
  );
}

function Project({ project }) {
  return (
    <article className={project.featured ? "featured" : ""}>
      {project.image && (
        <a className="preview" href={asset("images/" + project.image)} target="_blank" rel="noreferrer">
          <img className="project-image" src={asset("images/" + project.image)} alt={project.alt} loading="lazy" />
        </a>
      )}
      <small>{project.type}</small>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      {project.architecture && (
        <ol>{project.architecture.map(stage => <li key={stage}>{stage}</li>)}</ol>
      )}
      {project.impact && (
        <details>
          <summary>Project impact</summary>
          <p>{project.impact}</p>
        </details>
      )}
      <p className="tech">{project.tech.join(" · ")}</p>
      <a href={project.repo}>GitHub ↗</a>
      {project.demo && <a href={project.demo}>Live demo ↗</a>}
    </article>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header id="top">
        <a className="brand" href={asset("")}>Ian Wambaire</a>
        <button aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="navigation" className={open ? "open" : ""}>
          {["Projects", "About", "Experience", "Skills", "Gallery", "Contact"].map(label => (
            <a key={label} href={"#" + label.toLowerCase()} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </header>
      <main>
        <section className="hero">
          <div>
            <small>{profile.role} · {profile.location}</small>
            <h1>Ian <em>Wambaire.</em></h1>
            <p>I build software for communities and data pipelines for energy markets.</p>
            <a className="primary" href="#projects">View projects ↓</a>
            <a href={asset(profile.cv)} download>Download CV ↓</a>
          </div>
          <div className="portrait">
            <Suspense fallback={<canvas aria-hidden="true" />}>
              <Flow />
            </Suspense>
          </div>
        </section>
        <section id="projects">
          <h2>Projects</h2>
          <div className="grid">
            {projects.map(project => <Project key={project.title} project={project} />)}
          </div>
        </section>
        <section id="about">
          <h2>About</h2>
          <p>I’ve completed my computer science studies at Strathmore University in Nairobi and expect to graduate in July 2027. My work spans mobile development, data analysis and public reporting tools.</p>
          <p>{hobbies.map(hobby => hobby.description).join(" ")}</p>
        </section>
        <section id="experience">
          <h2>Experience</h2>
          {experience.map(job => (
            <article key={job.company}>
              <small>{job.period}</small>
              <h3>{job.role} · {job.company}</h3>
              <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
            </article>
          ))}
        </section>
        <section id="skills">
          <h2>Skills</h2>
          <div className="grid">
            {skills.map(skill => (
              <div className="skill" key={skill.category}>
                <h3>{skill.category}</h3>
                <p>{skill.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>
        <Gallery />
      </main>
      <footer id="contact">
        <h2>Contact</h2>
        <a className="email" href={"mailto:" + profile.email}>{profile.email}</a>
        <div className="contact-links">
          <a href={profile.github}>GitHub ↗</a>
          <a href={profile.linkedin}>LinkedIn ↗</a>
          <a href={asset(profile.cv)} download>Download CV ↓</a>
        </div>
      </footer>
    </>
  );
}
