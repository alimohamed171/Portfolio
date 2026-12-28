import Image from "next/image";
import {
  apps,
  roles,
  education,
  skills,
  contact,
  project,
  github,
  linkedin,
} from "./profile";
import { Portrait } from "./portrait";

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
function Timeline({ title, items }: { title: string; items: string[][] }) {
  return (
    <section id={title.toLowerCase()}>
      <h2>{title}</h2>
      {items.map(([date, org, role, description]) => (
        <article className="split" key={org}>
          <small>{date}</small>
          <div>
            <h3>{org}</h3>
            <strong>{role}</strong>
            <p>{description}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
export default function Home() {
  return (
    <>
      <a className="sr-only focus:not-sr-only" href="#main">
        Skip to content
      </a>
      <header className="flex items-center justify-between">
        <a className="logo" href="#" aria-label="Ali Mohamed home">
          AM<i>.</i>
        </a>
        <nav className="flex gap-5 max-md:hidden">
          {["About", "Skills", "Projects", "Experience", "Education"].map(
            (t) => (
              <a key={t} href={"#" + t.toLowerCase()}>
                {t}
              </a>
            ),
          )}
        </nav>
        <a className="outlineBtn" href="#contact">
          Get in touch　
          <span className="arrow" aria-hidden="true" />
        </a>
      </header>
      <main id="main">
        <div className="hero">
          <div>
            <small>Java Backend Engineer · {contact.location}</small>
            <h1>
              Ali Mohamed
              <br />
              <em>Mahmoud</em>
            </h1>
            <p>
              I build Java and Spring Boot APIs, drawing on my experience with
              the Android apps that use them.
            </p>
            <div className="flex items-center gap-7 flex-wrap">
              <a className="primary" href="#projects">
                View projects　↓
              </a>
              <a className="cv" href="/Ali-Mohamed-CV.pdf" download>
                Download CV ↓
              </a>
            </div>
          </div>
          <Portrait />
        </div>
        <section className="split" id="about">
          <h2>About me</h2>
          <div>
            <p>
              Working on Android taught me how a slow response or a repeated
              request feels to the person holding the phone. That perspective
              shapes how I design APIs, handle errors and test backend services.
            </p>
          </div>
        </section>
        <section id="skills">
          <h2>Skills</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {Object.entries(skills).map(([title, items]) => (
              <div className="skillGroup" key={title}>
                <h3>{title}</h3>
                <Tags items={items} />
              </div>
            ))}
          </div>
        </section>
        <section id="projects">
          <h2>Projects</h2>
          <article className="feature">
            <div>
              <small>Backend project</small>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <Tags items={project.stack} />
              <a className="link" href={project.url}>
                View repository <span className="arrow" aria-hidden="true" />
              </a>
            </div>
            <div className="checks">
              <small>Compatibility checks</small>
              {project.checks.map((t) => (
                <div key={t}>✓　{t}</div>
              ))}
            </div>
          </article>
          <AppProjects />
        </section>
        <Timeline title="Experience" items={roles} />
        <Timeline title="Education" items={education} />
        <section id="contact">
          <small>Contact</small>
          <h2>Let’s connect.</h2>
          <address className="flex flex-wrap gap-x-7 gap-y-2 items-center mb-7 not-italic">
            <span>{contact.location}</span>
            <a
              className="link text-xl"
              href={"tel:" + contact.phone.replaceAll(" ", "")}
            >
              {contact.phone}
            </a>
          </address>
          <div className="flex flex-wrap gap-7">
            <a className="primary" href={linkedin}>
              LinkedIn　
              <span className="arrow" aria-hidden="true" />
            </a>
            <a className="link" href={github}>
              GitHub <span className="arrow" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
function AppProjects() {
  return (
    <div className="cases">
      {apps.map((app) => (
        <article className="case" key={app.id}>
          <div className="showcase">
            {app.images.map((index, i) => (
              <Image
                key={i}
                src={
                  "/apps/" +
                  ((i === 1 && app.driver) || app.id) +
                  index +
                  ".webp"
                }
                alt={app.name + " — " + app.alt[i]}
                width={300}
                height={592}
                unoptimized
              />
            ))}
          </div>
          <div className="caseBody">
            <div className="flex gap-4 items-center">
              <Image
                src={"/apps/" + app.id + ".webp"}
                width={58}
                height={58}
                alt=""
                unoptimized
              />
              <div>
                <small>{app.category}</small>
                <h3>{app.name}</h3>
              </div>
            </div>
            <p>{app.summary}</p>
            {app.work && (
              <div className="role">
                <strong>{app.role}</strong>
                <p>{app.work}</p>
              </div>
            )}
            <div className="flex gap-5 flex-wrap">
              {[app.id, app.driver].map(
                (id, i) =>
                  id && (
                    <a
                      key={id}
                      className="link"
                      aria-label={
                        app.name +
                        (app.driver ? (i ? " driver" : " rider") : "") +
                        " on Google Play"
                      }
                      href={
                        "https://play.google.com/store/apps/details?id=" + id
                      }
                    >
                      {app.driver
                        ? i
                          ? "Driver app"
                          : "Rider app"
                        : "Google Play"}{" "}
                      <span className="arrow" aria-hidden="true" />
                    </a>
                  ),
              )}
              {app.website && (
                <a className="link" href={app.website}>
                  Website <span className="arrow" aria-hidden="true" />
                </a>
              )}
            </div>
            <footer>Google Play images · {app.publisher}</footer>
          </div>
        </article>
      ))}
    </div>
  );
}
