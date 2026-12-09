import { ChapterLabel } from "@/components/layout/chapter-label";
import { Container } from "@/components/layout/container";
import { getResumeHref } from "@/content/profile";
import { getContactConfig, getPublicEmail } from "@/lib/contact";
import { getGitHubUsername } from "@/lib/github";
import { ContactForm } from "./contact-form";

function getLinkedIn() {
  try {
    const url = new URL(process.env.PUBLIC_LINKEDIN_URL ?? "");
    if (url.origin === "https://www.linkedin.com" && /^\/in\/[\w%-]+\/?$/.test(url.pathname) &&
        !url.username && !url.password) return url.origin + url.pathname;
  } catch {
    return undefined;
  }
}

export function Contact() {
  const email = getPublicEmail();
  const github = getGitHubUsername();
  const linkedIn = getLinkedIn();
  const resume = getResumeHref();
  const delivery = Boolean(getContactConfig());
  return (
    <section className="contact-chapter" aria-labelledby="contact">
      <Container className="contact-grid">
        <div>
          <ChapterLabel index={9} title="Contact" />
          <h2 className="chapter-heading contact-heading" id="contact" tabIndex={-1}>Good things start with a conversation.</h2>
          {email ? <a className="contact-email" href={`mailto:${encodeURIComponent(email).replace("%40", "@")}`}>{email} <span aria-hidden="true">↗</span></a>
            : !delivery && <p className="contact-note">Public contact details are in preparation.</p>}
          {(github || linkedIn || resume) && (
            <ul className="contact-links" aria-label="Professional links">
              {github && <li><a href={`https://github.com/${github}`}>GitHub ↗</a></li>}
              {linkedIn && <li><a href={linkedIn}>LinkedIn ↗</a></li>}
              {resume && <li><a href={resume}>Résumé ↗</a></li>}
            </ul>
          )}
        </div>
        <ContactForm initialConfig={delivery} />
      </Container>
    </section>
  );
}
