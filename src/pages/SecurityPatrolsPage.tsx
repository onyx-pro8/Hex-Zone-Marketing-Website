import { Icon } from "../components/Icon";
import { PageCta } from "../components/PageCta";
import { PageHero } from "../components/PageHero";
import {
  AlertTypeGrid,
  CheckList,
  HeroMedia,
  InfoTable,
  SectionHead,
  StepGrid,
  Statement,
} from "../components/SolutionBlocks";

const relevance = [
  {
    title: "Your residential neighbourhood",
    text: "Receive the alerts that originate inside the area around your home — not from distant neighbourhoods.",
  },
  {
    title: "Your workplace",
    text: "Stay informed about activity around your workplace, even on days you are working remotely.",
  },
  {
    title: "Your parents' neighbourhood",
    text: "Hear about situations affecting elderly parents, even when you live in another part of town.",
  },
  {
    title: "Nothing from outside your zones",
    text: "Messages that originate outside your zones do not enter your personal zone-based feed.",
  },
];

const messageTypes = [
  {
    name: "Panic Alert",
    text: "Communicates an emergency where someone needs assistance, drawing attention to it within your monitored area.",
    tone: "panic" as const,
  },
  {
    name: "NS Panic Alert",
    text: "A non-specific panic alert that communicates an emergency to the surrounding community while protecting the sender's identity.",
    tone: "ns-panic" as const,
  },
  {
    name: "Unknown Alert",
    text: "Notifies the neighbourhood about suspicious or unidentified situations that may need attention.",
    tone: "unknown" as const,
  },
  {
    name: "Sensor Alert",
    text: "Shares an event from a connected security system — for example, a door, window or motion sensor.",
    tone: "sensor" as const,
  },
  {
    name: "Wellness Check",
    text: "Requests neighbourhood assistance when you are concerned about another person's well-being.",
    tone: "wellness" as const,
  },
  {
    name: "Public Announcement",
    text: "Shares relevant information with everyone monitoring the affected area.",
    tone: "pa" as const,
  },
  {
    name: "Service Message",
    text: "Shares useful neighbourhood and community information through a dedicated channel.",
    tone: "service" as const,
  },
];

const deliverySteps = [
  {
    title: "Scan the QR Access Code",
    text: "At the property entrance, the driver scans the property's designated Safe Zone Patrol QR Access Code.",
  },
  {
    title: "Enter the Event ID",
    text: "The driver enters the Event ID or package tracking number arranged for the delivery.",
  },
  {
    title: "Submit the request",
    text: "The access request is sent and checked against the authorization you arranged.",
  },
  {
    title: "Access is granted",
    text: "If the authorization is valid, the driver can enter and complete the delivery.",
  },
];

const familyExamples = [
  "Parents monitor the family home neighbourhood",
  "A child monitors the area around their school",
  "Another member monitors their workplace",
  "Someone keeps watch over an elderly parent's neighbourhood",
];

const capabilities = [
  "Monitor the neighbourhoods that matter to you",
  "Receive relevant safety and community notifications",
  "Send and receive emergency alerts",
  "Request Wellness Checks",
  "Receive announcements and service messages",
  "Share connected home security sensor events",
  "Arrange temporary access for visitors",
  "Simplify delivery access with Guest Passes",
  "Coordinate monitoring with family members",
];

export function SecurityPatrolsPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Security & Patrols"
        title="Monitor what matters. Welcome with confidence."
        lead="Choose the places you want to watch, receive only the alerts that come from them, and welcome guests and deliveries without the usual hassle."
        aside={
          <HeroMedia
            src="/assets/feature-security.webp?v=4"
            alt="Security officer on patrol outside an office campus"
            width={1280}
            height={720}
          />
        }
      />

      <section className="page-section page-section--tint" aria-labelledby="patrol-overview-title">
        <div className="container content-split">
          <div className="content-split__intro">
            <p className="eyebrow">Overview</p>
            <h2 className="section-title" id="patrol-overview-title">
              Stay informed — without the notification overload
            </h2>
          </div>
          <div className="content-split__body">
            <p>
              Knowing what is happening around your home, workplace and neighbourhood matters. But
              traditional neighbourhood platforms often send everything to everyone, making it hard
              to spot the alerts that genuinely need your attention.
            </p>
            <p>
              Safe Zone Patrol takes a different approach. You define the areas you want to monitor,
              receive the alerts that originate there, and arrange access for the people you invite.
            </p>
            <p>
              <strong>The idea is simple:</strong> you choose the locations that matter, and Safe
              Zone Patrol keeps you informed about what happens there.
            </p>
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="patrol-monitor-title">
        <div className="container content-split">
          <div className="content-split__intro">
            <p className="eyebrow">Location-based monitoring</p>
            <h2 className="section-title" id="patrol-monitor-title">
              Watch over more than one neighbourhood
            </h2>
          </div>
          <div className="content-split__body">
            <p>
              Most neighbourhood apps are tied to a single address. Safe Zone Patrol lets you draw
              zones around any location that is part of your everyday life:
            </p>
            <CheckList
              columns={2}
              items={[
                "Your residential neighbourhood",
                "Your workplace",
                "Your children's school",
                "Your parents' or relatives' neighbourhood",
                "A family member's residence",
                "A holiday property",
                "Any other location in the world",
              ]}
            />
            <p>
              Live in one neighbourhood and work in another city? Create a zone around each. When
              an eligible alert is sent from either zone, you are notified — wherever you are.
            </p>
          </div>
        </div>
      </section>

      <section className="page-section page-section--tint" aria-labelledby="patrol-relevant-title">
        <div className="container">
          <SectionHead
            id="patrol-relevant-title"
            eyebrow="Relevant notifications"
            title="Only the alerts from the zones you choose"
            sub="Zone-based notifications replace information overload with a feed that reflects the places you actually care about."
          />
          <ul className="commit-grid list-reset" role="list">
            {relevance.map((item) => (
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

      <section className="page-section" aria-labelledby="patrol-types-title">
        <div className="container">
          <SectionHead
            id="patrol-types-title"
            eyebrow="Message types"
            title="A clear purpose for every message"
            sub="Each message type is designed for a different kind of situation, so you can understand what is happening at a glance."
          />
          <AlertTypeGrid items={messageTypes} />
        </div>
      </section>

      <section className="page-section page-section--tint" aria-labelledby="patrol-zones-title">
        <div className="container">
          <SectionHead
            id="patrol-zones-title"
            eyebrow="Multiple zones"
            title="Up to three zones, arranged around your priorities"
            sub="Depending on your account configuration, you can monitor up to three zones — without joining several neighbourhood groups or switching between apps."
          />
          <div className="solution-narrow">
            <InfoTable
              caption="Example zone arrangement"
              columns={["Monitored zone", "Why you might monitor it"]}
              rows={[
                ["Home neighbourhood", "Stay informed about local safety and community alerts"],
                ["Workplace", "Know about incidents around your workplace"],
                ["Parents' neighbourhood", "Stay informed about situations affecting elderly parents"],
              ]}
            />
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="patrol-guests-title">
        <div className="container content-split">
          <div className="content-split__intro">
            <p className="eyebrow">Guest Passes</p>
            <h2 className="section-title" id="patrol-guests-title">
              Welcome guests without keys, cards or phone calls
            </h2>
          </div>
          <div className="content-split__body">
            <p>
              Tenants and authorized occupants can arrange temporary access for the people they are
              expecting. Instead of handing out keys or coordinating with security staff, request a
              Guest Pass for your visitor.
            </p>
            <p>A Guest Pass can provide temporary, authorized access to:</p>
            <CheckList
              columns={2}
              items={[
                "Apartment buildings",
                "Designated rooms or facilities",
                "Restricted zones",
                "Gated communities",
                "Private properties",
              ]}
            />
            <p>
              Residents welcome guests more easily, and property managers gain a more organized way
              to manage who comes and goes.
            </p>
          </div>
        </div>
      </section>

      <section className="page-section page-section--tint" aria-labelledby="patrol-delivery-title">
        <div className="container">
          <SectionHead
            id="patrol-delivery-title"
            eyebrow="Deliveries"
            title="Smoother deliveries to controlled-access buildings"
            sub="When a delivery is expected, a Guest Pass can be arranged for the driver. On arrival, entry takes four simple steps."
          />
          <StepGrid steps={deliverySteps} />
        </div>
      </section>

      <section className="page-section" aria-labelledby="patrol-private-title">
        <div className="container content-split">
          <div className="content-split__intro">
            <p className="eyebrow">Private secondary zones</p>
            <h2 className="section-title" id="patrol-private-title">
              Personal monitoring that stays personal
            </h2>
          </div>
          <div className="content-split__body">
            <p>
              Not every place you watch needs to be shared. Secondary zones are private to the
              member who creates them — other members of the same Family Account are not notified
              about them.
            </p>
            <p>
              A Family Account supports up to 10 members. The administrator sets one or two shared
              primary zones that notify the whole family, while each member adds private secondary
              zones of their own. For example:
            </p>
            <CheckList items={familyExamples} />
          </div>
        </div>
      </section>

      <section className="page-section page-section--tint" aria-labelledby="patrol-platform-title">
        <div className="container">
          <SectionHead
            id="patrol-platform-title"
            eyebrow="One platform"
            title="Neighbourhood awareness and convenient access, together"
            sub="Instead of one app for alerts, another for neighbours and a third for guests, Safe Zone Patrol brings it all into one place."
          />
          <div className="solution-narrow">
            <CheckList columns={2} items={capabilities} />
          </div>
        </div>
      </section>

      <section className="page-section" aria-label="Security and patrols summary">
        <div className="container">
          <Statement
            label="Your neighbourhood. Your guests. Your notifications."
            title="Notifications about the places that matter to you."
            text="Stay informed about the people and communities you care about, cut out irrelevant alerts, and enjoy an easier way to welcome the people you invite."
            tagline="Monitor what matters. Welcome with confidence. Stay connected."
          />
        </div>
      </section>

      <PageCta
        title="Start using Safe Zone Patrol today"
        text="Take control of your neighbourhood monitoring, personalize your notifications and make welcoming guests easier."
        actions={[
          { to: "/register", label: "Get started", primary: true },
          { to: "/how-it-works", label: "How it works" },
        ]}
      />
    </main>
  );
}
