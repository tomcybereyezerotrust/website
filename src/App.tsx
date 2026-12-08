import { MotionConfig, motion } from "motion/react";
import ContactForm from "./components/ContactForm";
import Reveal from "./components/Reveal";
import { nav, pillars, plan, services, site, team, testimonials, trust } from "./content";

const cta = site.bookingUrl || "https://calendar.proton.me/bookings#MvCtFID_IbOZkNYIuPK1vSD4zr5ctP_fdYkv0Dj7nak=";
// Calendar opens in a new tab; "nofollow" asks search engines not to follow the link.
const ctaProps = site.bookingUrl ? { target: "_blank", rel: "nofollow noopener noreferrer" } : {};

const enter = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});

function Logo() {
  return (
    <a className="logo" href="#top">
      {/* Uses public/logo.png; shows the placeholder mark if that file is missing. */}
      <img
        src={`${import.meta.env.BASE_URL}logo.png`}
        alt={site.showNameBesideLogo ? "" : "CyberEye Zero Trust"}
        height="40"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = `${import.meta.env.BASE_URL}favicon.svg`;
        }}
      />
      {site.showNameBesideLogo && <span>CyberEye <em>Zero Trust</em></span>}
    </a>
  );
}

function Head({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <Reveal className="head">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </Reveal>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <header className="top" id="top">
        <div className="wrap bar">
          <Logo />
          <nav aria-label="Main">
            {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          </nav>
          <a className="btn small" href={site.phoneHref}>{site.phone}</a>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap">
            <motion.p className="pill" {...enter(0)}>NCUA-ready zero trust for credit unions</motion.p>
            <motion.h1 {...enter(0.08)}>
              Zero Trust Security. <span>Built for institutions that can't afford assumptions.</span>
            </motion.h1>
            <motion.p className="lead" {...enter(0.16)}>
              Our experts help credit unions align with the GLBA Safeguards Rule, satisfy examiner expectations, and
              lower cyber insurance premiums — with architecture that verifies every user, every device, every time.
            </motion.p>
            <motion.div className="actions" {...enter(0.24)}>
              <a className="btn" href={cta} {...ctaProps}>Request my complimentary assessment</a>
              <a className="btn ghost" href="#services">See services</a>
            </motion.div>
          </div>
        </section>

        <section className="trust" aria-label="Frameworks and certifications">
          <div className="wrap">
            <p className="eyebrow">Frameworks we work in · Certifications we hold</p>
            <ul>{trust.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </section>

        <section id="services">
          <div className="wrap">
            <Head eyebrow="Services" title="How we protect your institution" lead="You have earned the trust of your members over decades. Our goal is to make sure that trust is never misplaced. Choose where you need us most — or engage us end to end." />
            <div className="grid three">
              {services.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.08} lift className="card">
                  <span className="tag">{s.tag}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <a className="more" href="#contact" aria-label={`Ask about ${s.title}`}>Ask about this →</a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="soft">
          <div className="wrap">
            <Head eyebrow="Why CyberEye" title="Security your examiners and your board understand" />
            <div className="grid two">
              {pillars.map((p, i) => (
                <Reveal key={p.title} delay={(i % 2) * 0.08} lift className="card">
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="approach">
          <div className="wrap split">
            <Head eyebrow="Approach" title="A security plan built around your institution" lead="No two credit unions face identical risks — your core platform, branch footprint, and member base shape your threat profile. We design your zero trust roadmap around your institution, not a template." />
            <ol className="steps">
              {plan.map((step, i) => (
                <li key={step}>
                  <Reveal delay={i * 0.05} className="step">
                    <span>{String(i + 1).padStart(2, "0")}</span>{step}
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="team" className="soft">
          <div className="wrap">
            <Head eyebrow="Team" title="Practitioners, not a sales desk" lead="A cybersecurity professor got tired of vendors refusing small institutions — so he built CyberEye." />
            <div className="grid two">
              {team.map((m, i) => (
                <Reveal key={m.name} delay={i * 0.08} lift className="card">
                  <span className="tag">{m.role}</span>
                  <h3>{m.name}</h3>
                  <p>{m.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {testimonials.length > 0 && (
          <section>
            <div className="wrap">
              <Head eyebrow="Testimonials" title="What our clients say" />
              <div className="grid three">
                {testimonials.map((t, i) => (
                  <Reveal key={t.name} delay={i * 0.08} lift className="card">
                    <blockquote>“{t.quote}”</blockquote>
                    <p><strong>{t.name}</strong><br />{t.title}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="contact">
          <div className="wrap split">
            <div>
              <Head eyebrow="Contact" title="Know where you stand before your next exam" lead="Request a complimentary, no-obligation Zero Trust Readiness Assessment. In one session, we'll map your current controls against NCUA expectations and give you a prioritized action list — yours to keep, whether or not we work together." />
              <dl>
                <dt>Phone</dt><dd><a href={site.phoneHref}>{site.phone}</a> — ask for Dan Gavin or Tom Jewkes</dd>
                <dt>Office hours</dt><dd>{site.hours}</dd>
                <dt>Location</dt><dd>Southern Arizona, serving institutions nationwide</dd>
              </dl>
            </div>
            <Reveal><ContactForm /></Reveal>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap bar">
          <Logo />
          <p>© {new Date().getFullYear()} CyberEye — Zero Trust Security Consulting</p>
          {site.privacyUrl && <a href={site.privacyUrl}>Privacy Policy</a>}
        </div>
      </footer>
    </MotionConfig>
  );
}
