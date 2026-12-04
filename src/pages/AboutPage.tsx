import { Icon } from "../components/Icon";
import { PageCta } from "../components/PageCta";
import { PageHero } from "../components/PageHero";
import { HeroMedia, InfoTable, SectionHead, Statement } from "../components/SolutionBlocks";

const statements = [
  {
    label: "Our mission",
    title: "Safer, more secure environments",
    text: [
      "To help create safer, more secure environments through proactive protection, professional patrol practices and a commitment to community safety.",
      "We strive to prevent security concerns before they escalate, promote awareness, and provide dependable support that helps people feel confident and protected.",
    ],
  },
  {
    label: "Our vision",
    title: "A trusted name in safety and security",
    text: [
      "To set high standards for vigilance, professionalism, accountability and community protection.",
      "We envision communities and workplaces where people live, work and interact with greater confidence — knowing that safety is always a priority.",
    ],
  },
  {
    label: "Our purpose",
    title: "Safety that is accessible, proactive and dependable",
    text: [
      "We aim to reduce security risks, encourage safer environments, and build lasting relationships based on trust and responsibility.",
    ],
  },
];

const commitments = [
  {
    title: "Protecting people",
    text: "Prioritizing the safety and well-being of individuals and communities.",
  },
  {
    title: "Preventing risks",
    text: "Taking proactive steps to identify and address potential security concerns.",
  },
  {
    title: "Building trust",
    text: "Maintaining professionalism, honesty and accountability in everything we do.",
  },
  {
    title: "Promoting awareness",
    text: "Encouraging a culture of vigilance and shared responsibility.",
  },
  {
    title: "Delivering reliability",
    text: "Striving for consistent, dependable and responsive service.",
  },
];

const pillars = [
  {
    title: "Safety First",
    lead: "Protection is at the heart of everything we do.",
    text: "We put the safety and well-being of people, properties and communities first. Every decision and action reflects our commitment to creating secure environments and reducing potential risks.",
  },
  {
    title: "Trust & Integrity",
    lead: "Building confidence through honesty and accountability.",
    text: "Trust is earned through consistent actions, transparency and responsible conduct. We hold ourselves to high ethical standards and build lasting relationships with the people we serve.",
  },
  {
    title: "Vigilance & Prevention",
    lead: "Stay alert. Identify risks. Prevent incidents.",
    text: "Proactive security is more effective than simply reacting to problems. Through awareness, observation and preventive practices, we aim to identify concerns before they become serious incidents.",
  },
  {
    title: "Professionalism & Reliability",
    lead: "Dependable service. Professional standards. Consistent commitment.",
    text: "We value discipline, responsibility, preparedness and professionalism, and deliver dependable service while maintaining high standards in every interaction and operation.",
  },
  {
    title: "Community & Responsibility",
    lead: "Safer communities start with shared responsibility.",
    text: "Safety is a collective effort. We encourage collaboration, support community well-being, and help create environments where everyone feels respected, valued and secure.",
  },
];

export function AboutPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="About us"
        title="About Safe Zone Patrol"
        lead="Your Safety. Our Priority. We help families and neighbours look out for each other — connecting the people and places that matter, on the web and on your phone."
        aside={
          <HeroMedia
            src="/assets/hero-city.webp"
            alt="Illustrated neighbourhood map with safe zones, alerts and connected homes"
            width={1536}
            height={844}
          />
        }
      />

      <section className="page-section page-section--tint" aria-labelledby="about-intro-title">
        <div className="container content-split">
          <div className="content-split__intro">
            <p className="eyebrow">Who we are</p>
            <h2 className="section-title" id="about-intro-title">
              Your Safety. Our Priority.
            </h2>
          </div>
          <div className="content-split__body">
            <p>
              At <strong>Safe Zone Patrol</strong>, we believe everyone deserves to feel safe,
              protected and secure wherever they live, work and spend their time.
            </p>
            <p>
              We promote safer environments through proactive security, professional patrol
              services and a strong focus on community well-being. Our approach is built on
              prevention, awareness, vigilance and timely responses to potential safety concerns.
            </p>
            <p>
              Effective security goes beyond simply monitoring an area. It means identifying
              potential risks, maintaining a visible presence, responding responsibly to concerns,
              and building confidence among the people and organizations we serve.
            </p>
            <p>
              Our goal is to provide dependable safety solutions that give individuals, families,
              businesses and communities greater peace of mind. For us, safety is more than a
              service — it is our responsibility, our commitment and the foundation of everything we
              do.
            </p>
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="about-mission-title">
        <div className="container">
          <SectionHead
            id="about-mission-title"
            eyebrow="Mission, vision & purpose"
            title="What drives us"
            sub="Three statements that shape how we protect people, properties and communities."
          />
          <ul className="focus-grid list-reset" role="list">
            {statements.map((item) => (
              <li key={item.label}>
                <article className="focus-card">
                  <p className="focus-card__label">{item.label}</p>
                  <h3 className="focus-card__title">{item.title}</h3>
                  {item.text.map((paragraph) => (
                    <p className="focus-card__text" key={paragraph}>
                      {paragraph}
                    </p>
                  ))}
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="page-section page-section--tint" aria-labelledby="about-commitment-title">
        <div className="container">
          <SectionHead
            id="about-commitment-title"
            eyebrow="Our commitment"
            title="What we commit to, every day"
          />
          <ul className="commit-grid commit-grid--five list-reset" role="list">
            {commitments.map((item) => (
              <li key={item.title}>
                <article className="commit-card">
                  <div className="commit-card__mark" aria-hidden="true">
                    <Icon id="i-check-circle" className="icon" />
                  </div>
                  <div>
                    <h3 className="commit-card__title">{item.title}</h3>
                    <p className="commit-card__text">{item.text}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="page-section" aria-labelledby="about-pillars-title">
        <div className="container">
          <SectionHead
            id="about-pillars-title"
            eyebrow="Our brand pillars"
            title="Five principles behind everything we do"
            sub="These pillars define Safe Zone Patrol and guide how we operate, communicate and serve the people who rely on us."
          />
          <ol className="pillar-list list-reset" role="list">
            {pillars.map((item, index) => (
              <li className="pillar-item" key={item.title}>
                <span className="pillar-item__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="pillar-item__title">{item.title}</h3>
                  <p className="pillar-item__lead">{item.lead}</p>
                  <p className="pillar-item__text">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="page-section page-section--tint" aria-labelledby="about-glance-title">
        <div className="container">
          <SectionHead
            id="about-glance-title"
            eyebrow="At a glance"
            title="Safe Zone Patrol in a few words"
          />
          <div className="solution-narrow">
            <InfoTable
              caption="Safe Zone Patrol at a glance"
              columns={["Who we are", "Safe Zone Patrol"]}
              rows={[
                ["Our tagline", "Your Safety. Our Priority."],
                ["Our purpose", "Creating Safer Spaces, Building Stronger Communities."],
                ["Our promise", "Proactive Protection. Trusted Security."],
                ["Our character", "Professional, trustworthy, vigilant, dependable and community-focused"],
                ["Our core values", "Safety, integrity, prevention, reliability and responsibility"],
                ["Our role", "A proactive safety and security partner"],
              ]}
            />
          </div>
        </div>
      </section>

      <section className="page-section" aria-label="Our promise">
        <div className="container">
          <Statement
            label="Our promise"
            title="Safer Spaces. Stronger Communities."
            text="At Safe Zone Patrol, we don't just believe in security. We believe in prevention, preparedness and peace of mind — dedicated to promoting safety, preventing risks and building confidence through proactive protection."
            tagline="Safe Zone Patrol — Creating Safer Spaces, Building Stronger Communities."
          />
        </div>
      </section>

      <PageCta
        title="Explore the platform"
        text="See how setup works, compare plans, or contact us about partnership and enterprise needs."
        actions={[
          { to: "/how-it-works", label: "How it works", primary: true },
          { to: "/contact", label: "Contact us" },
        ]}
      />
    </main>
  );
}
