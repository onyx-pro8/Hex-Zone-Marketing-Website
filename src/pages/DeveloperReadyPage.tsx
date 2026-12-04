import { Link } from "react-router-dom";
import { Icon } from "../components/Icon";
import { PageHero } from "../components/PageHero";
import {
  AlertTypeGrid,
  CheckList,
  HeroMedia,
  SectionHead,
  StepGrid,
  Statement,
} from "../components/SolutionBlocks";

const API_DOCS_URL = "https://safezonepatrol.com/api";

const identityApis = [
  {
    label: "Registration API",
    title: "Register users in your app",
    text: "Create Safe Zone Patrol accounts inside your own onboarding — a property app can sign residents up as they move in, or a community app as members create profiles.",
  },
  {
    label: "Login API",
    title: "Authenticate existing users",
    text: "Connect users to their Safe Zone Patrol accounts from your own login experience, so they can send alerts and talk to their neighbourhood without switching apps.",
  },
  {
    label: "Token API",
    title: "Secure every request",
    text: "Request authentication tokens after sign-in and attach them to protected API calls, following the documented expiry and renewal rules.",
  },
];

const alertApis = [
  {
    name: "Panic Alert",
    text: "Send an emergency notification when a user needs immediate assistance.",
    tone: "panic" as const,
  },
  {
    name: "NS Panic Alert",
    text: "Send a non-specific panic notification for situations that call for a discreet alert.",
    tone: "ns-panic" as const,
  },
  {
    name: "Sensor Alert",
    text: "Forward events from connected security systems, IoT devices and other supported sensors.",
    tone: "sensor" as const,
  },
  {
    name: "Wellness Check",
    text: "Ask the neighbourhood for help when someone may need a welfare check.",
    tone: "wellness" as const,
  },
  {
    name: "Unknown Alert",
    text: "Notify the neighbourhood about suspicious or unknown situations.",
    tone: "unknown" as const,
  },
];

const communication = [
  {
    side: "Private messaging",
    intro: "Let community members message each other without leaving your app. A natural fit for:",
    items: [
      "Residential community applications",
      "Property management platforms",
      "Neighbourhood social applications",
      "Community security applications",
      "Local service applications",
    ],
  },
  {
    side: "Public announcements",
    intro: "Let authorized users and administrators reach a whole neighbourhood with:",
    items: [
      "Community safety announcements",
      "Neighbourhood event notifications",
      "Important community updates",
      "Public service information",
      "Property management notices, such as maintenance or closures",
    ],
  },
];

const industries = [
  {
    index: "01",
    title: "Property management",
    text: "Add emergency alerts, announcements and neighbourhood messaging to existing resident apps.",
  },
  {
    index: "02",
    title: "Personal safety",
    text: "Offer panic alerts, wellness checks and other safety notifications to protect individuals.",
  },
  {
    index: "03",
    title: "Home security and IoT",
    text: "Turn supported sensor and monitoring events into neighbourhood notifications.",
  },
  {
    index: "04",
    title: "Community and social",
    text: "Add private messaging, public announcements and marketplace listings to community products.",
  },
  {
    index: "05",
    title: "Delivery and services",
    text: "Bring neighbourhood communication and safety notifications into operational apps.",
  },
  {
    index: "06",
    title: "Smart city and community tech",
    text: "Use Safe Zone Patrol's communication layer as part of wider connected-community solutions.",
  },
];

const gettingStarted = [
  {
    title: "Register an account",
    text: "Create a Safe Zone Patrol account — API access is available to every registered user.",
  },
  {
    title: "Review the documentation",
    text: "Explore the available endpoints, request formats and permissions in the API docs.",
  },
  {
    title: "Add registration and login",
    text: "Integrate the registration and login APIs where your user journey needs them.",
  },
  {
    title: "Request tokens",
    text: "Obtain authentication tokens for authorized API operations.",
  },
  {
    title: "Integrate features",
    text: "Add emergency alerts, private messaging, public announcements or marketplace listings.",
  },
  {
    title: "Test and harden",
    text: "Verify the integration and implement proper authentication, authorization and error handling.",
  },
];

export function DeveloperReadyPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Developer Ready"
        title="Bring neighbourhood safety into your application"
        lead="Safe Zone Patrol APIs let you add emergency alerts, private messaging, public announcements and marketplace listings to your own software — without building the infrastructure from scratch."
        aside={
          <HeroMedia
            src="/assets/feature-developer.webp?v=4"
            alt="Developer at a desk with live map dashboards on screen"
            width={1280}
            height={720}
          />
        }
      />

      <section className="page-section page-section--tint" aria-labelledby="dev-overview-title">
        <div className="container content-split">
          <div className="content-split__intro">
            <p className="eyebrow">Overview</p>
            <h2 className="section-title" id="dev-overview-title">
              Extend your app with a real-world safety network
            </h2>
          </div>
          <div className="content-split__body">
            <p>
              Developers are always looking for ways to add real value to their software. Whether
              you build mobile apps, property management platforms, security solutions, community
              products or IoT systems, connecting to an established neighbourhood safety network
              opens up new possibilities.
            </p>
            <p>
              Rather than building safety communication infrastructure yourself, integrate Safe
              Zone Patrol's existing platform and give your users emergency alerts, private
              messaging, public announcements and neighbourhood marketplace listings.
            </p>
            <p>
              <strong>API access is available to every registered user</strong>, so you can start
              exploring integrations straight away.
            </p>
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="dev-identity-title">
        <div className="container">
          <SectionHead
            id="dev-identity-title"
            eyebrow="Accounts and authentication"
            title="Onboard and authenticate users inside your product"
            sub="Registration, login and token APIs let your users connect to Safe Zone Patrol without ever leaving your application."
          />
          <ul className="focus-grid list-reset" role="list">
            {identityApis.map((item) => (
              <li key={item.label}>
                <article className="focus-card">
                  <p className="focus-card__label">{item.label}</p>
                  <h3 className="focus-card__title">{item.title}</h3>
                  <p className="focus-card__text">{item.text}</p>
                </article>
              </li>
            ))}
          </ul>
          <p className="solution-note">
            Handle tokens as documented — including expiry, renewal and secure storage. Never expose
            authentication tokens or other credentials in publicly accessible code.
          </p>
        </div>
      </section>

      <section className="page-section page-section--tint" aria-labelledby="dev-alerts-title">
        <div className="container">
          <SectionHead
            id="dev-alerts-title"
            eyebrow="Emergency alerts API"
            title="Send safety alerts directly from your app"
            sub="Add emergency notifications to your product without building a separate neighbourhood alert network."
          />
          <AlertTypeGrid items={alertApis} />
        </div>
      </section>

      <section className="page-section" aria-labelledby="dev-alerts-use-title">
        <div className="container content-split">
          <div className="content-split__intro">
            <p className="eyebrow">In practice</p>
            <h2 className="section-title" id="dev-alerts-use-title">
              Turn everyday apps into safety solutions
            </h2>
          </div>
          <div className="content-split__body">
            <CheckList
              items={[
                <>
                  <strong>Property management:</strong> residents who already manage their
                  apartment, submit maintenance requests and contact management in your app can
                  also send emergency alerts to the surrounding neighbourhood.
                </>,
                <>
                  <strong>Personal safety:</strong> users send panic alerts without switching
                  between applications.
                </>,
                <>
                  <strong>IoT and home security:</strong> connected sensors raise Sensor Alerts
                  automatically when specific events occur.
                </>,
              ]}
            />
          </div>
        </div>
      </section>

      <section className="page-section page-section--tint" aria-labelledby="dev-comms-title">
        <div className="container">
          <SectionHead
            id="dev-comms-title"
            eyebrow="Messaging and announcements"
            title="Connect your users with their community"
            sub="Extend your app beyond its original purpose with neighbourhood communication built on an existing platform."
          />
          <div className="responsibility-grid">
            {communication.map((column) => (
              <article className="responsibility-card" key={column.side}>
                <h3 className="responsibility-card__title">{column.side}</h3>
                <p className="dev-card-intro">{column.intro}</p>
                <ul className="responsibility-card__list list-reset" role="list">
                  {column.items.map((item) => (
                    <li key={item}>
                      <Icon id="i-check-circle" className="icon responsibility-card__icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="dev-market-title">
        <div className="container content-split">
          <div className="content-split__intro">
            <p className="eyebrow">Marketplace API</p>
            <h2 className="section-title" id="dev-market-title">
              Publish listings to the Neighbourhood Marketplace
            </h2>
          </div>
          <div className="content-split__body">
            <p>
              Post listings to the Safe Zone Patrol Neighbourhood Marketplace from your own
              application — ideal for apps where residents advertise services, sell household items
              or promote local businesses.
            </p>
            <CheckList
              columns={2}
              items={[
                "Local community applications",
                "Neighbourhood social networks",
                "Property management applications",
                "Local business applications",
                "Buy-and-sell platforms",
              ]}
            />
            <p>
              Reach a local audience beyond your own user base, and give your product a feature that
              sets it apart.
            </p>
          </div>
        </div>
      </section>

      <section className="page-section page-section--tint" aria-labelledby="dev-industries-title">
        <div className="container">
          <SectionHead
            id="dev-industries-title"
            eyebrow="Use cases"
            title="Integration opportunities across industries"
            sub="What you build depends on your requirements and the API functionality the platform supports."
          />
          <ul className="pro-card-grid list-reset" role="list">
            {industries.map((item) => (
              <li key={item.title}>
                <article className="pro-card">
                  <span className="pro-card__index" aria-hidden="true">
                    {item.index}
                  </span>
                  <h3 className="pro-card__title">{item.title}</h3>
                  <p className="pro-card__text">{item.text}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="page-section" aria-labelledby="dev-time-title">
        <div className="container content-split">
          <div className="content-split__intro">
            <p className="eyebrow">Save development time</p>
            <h2 className="section-title" id="dev-time-title">
              Focus on your product. We handle the safety layer.
            </h2>
          </div>
          <div className="content-split__body">
            <p>
              Building a complete neighbourhood safety and communication platform from scratch is a
              major undertaking. With Safe Zone Patrol you do not need to build and maintain:
            </p>
            <CheckList
              columns={2}
              items={[
                "User registration and authentication",
                "Emergency notification services",
                "Private messaging infrastructure",
                "Public announcement services",
                "Community marketplace functionality",
                "Neighbourhood-based communication",
              ]}
            />
            <p>
              Spend your time on your core features, and add new capabilities through integration
              instead.
            </p>
          </div>
        </div>
      </section>

      <section className="page-section page-section--tint" aria-labelledby="dev-start-title">
        <div className="container">
          <SectionHead
            id="dev-start-title"
            eyebrow="Getting started"
            title="From sign-up to a live integration in six steps"
          />
          <StepGrid steps={gettingStarted} />
        </div>
      </section>

      <section className="page-section" aria-label="Developer summary">
        <div className="container">
          <Statement
            label="Safe Zone Patrol API"
            title="Build around your own ideas. Extend them with Safe Zone Patrol."
            text="Whether you are building a personal safety app, a property management system, a community network, an IoT security solution or a smart community platform, our APIs help your software do more."
            tagline="Connecting applications, empowering developers, and building safer, smarter communities."
          />
        </div>
      </section>

      <section className="page-section page-section--tint page-section--cta" aria-label="Next steps">
        <div className="container page-cta">
          <div className="page-cta__copy">
            <h2 className="page-cta__title">Start integrating today</h2>
            <p className="page-cta__text">
              Explore the API documentation to see every available endpoint, or create an account to
              get your API access.
            </p>
          </div>
          <div className="page-cta__actions">
            <a className="btn btn--primary" href={API_DOCS_URL} target="_blank" rel="noreferrer">
              View API documentation
              <Icon id="i-arrow-right" />
            </a>
            <Link className="btn btn--outline" to="/register">
              Create an account
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
