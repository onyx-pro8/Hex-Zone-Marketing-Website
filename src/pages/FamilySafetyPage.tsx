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

const highlights = [
  {
    index: "10",
    title: "Members on one account",
    text: "Parents, children, spouses, siblings and elderly relatives share one Family Account under a single administrator.",
  },
  {
    index: "1–2",
    title: "Shared primary zones",
    text: "The administrator sets up to two primary zones that every member of the family is connected to.",
  },
  {
    index: "3",
    title: "Zones per member",
    text: "Each member watches up to three zones in total: the family's primary zones plus their own private secondary zones.",
  },
  {
    index: "Anywhere",
    title: "Family-wide alerts",
    text: "Alerts sent from a primary zone reach every member, whether they are at work, at school or travelling.",
  },
];

const primaryZoneMessages = [
  {
    name: "Panic Alert",
    text: "Signals an emergency that needs immediate attention.",
    tone: "panic" as const,
  },
  {
    name: "NS Panic Alert",
    text: "Signals a non-specific emergency while keeping the sender's details hidden, for situations where they fear retaliation.",
    tone: "ns-panic" as const,
  },
  {
    name: "Unknown Alert",
    text: "Flags suspicious or unidentified activity so others can stay alert.",
    tone: "unknown" as const,
  },
  {
    name: "Wellness Check",
    text: "Asks for help when someone may need a welfare check.",
    tone: "wellness" as const,
  },
  {
    name: "Sensor Alert",
    text: "Shares an event triggered by a connected security sensor.",
    tone: "sensor" as const,
  },
  {
    name: "Public Announcement",
    text: "Keeps the family informed about announcements issued from inside a primary zone.",
    tone: "pa" as const,
  },
  {
    name: "Service Message",
    text: "Passes on useful service and community information from the family's primary zones.",
    tone: "service" as const,
  },
];

const zoneTypes = [
  {
    side: "Primary zones — shared",
    items: [
      "Created by the Family Account administrator (one or two zones)",
      "Every member is connected, wherever they are",
      "Eligible alerts from inside the zone reach the whole family",
      "Ideal for the family home and the neighbourhood you share",
    ],
  },
  {
    side: "Secondary zones — private",
    items: [
      "Created by an individual member for places that matter to them",
      "Only the member who created the zone is notified",
      "Keeps personal monitoring from flooding the rest of the family",
      "Can be placed anywhere in the world",
    ],
  },
];

const sensorSteps = [
  {
    title: "A sensor is triggered",
    text: "A door contact, window sensor or motion detector on your self-monitoring alarm detects unexpected activity.",
  },
  {
    title: "Your alarm notifies you",
    text: "The alarm system alerts you or another family member connected to it.",
  },
  {
    title: "Send a Sensor Alert",
    text: "With one action in Safe Zone Patrol, you let the surrounding neighbourhood know what happened.",
  },
  {
    title: "Neighbours look out",
    text: "People nearby are aware of a possible incident and can keep an eye on the property.",
  },
];

const everydayExamples = [
  {
    label: "At work",
    title: "A parent stays connected to home",
    text: "Alerts from the family neighbourhood reach a parent across town without them having to be there.",
  },
  {
    label: "At school",
    title: "A student watches their campus",
    text: "A private secondary zone around the school keeps a student informed about what happens nearby.",
  },
  {
    label: "Across the city",
    title: "Someone keeps an eye on grandparents",
    text: "A secondary zone around an elderly parent's neighbourhood means help can be requested quickly.",
  },
];

export function FamilySafetyPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Family Safety"
        title="One account. Your whole family, connected."
        lead="The Safe Zone Patrol Family Account brings up to 10 family members into one safety network — with shared zones, private zones and family-wide alerts, wherever each of you happens to be."
        aside={
          <HeroMedia
            src="/assets/feature-family.webp?v=4"
            alt="Family of three watching the sunset together"
            width={1280}
            height={720}
          />
        }
      />

      <section className="page-section page-section--tint" aria-labelledby="family-overview-title">
        <div className="container content-split">
          <div className="content-split__intro">
            <p className="eyebrow">Overview</p>
            <h2 className="section-title" id="family-overview-title">
              Peace of mind that goes wherever your family goes
            </h2>
          </div>
          <div className="content-split__body">
            <p>
              Family members are rarely in one place. They are at home, at work, at school,
              travelling or living in different neighbourhoods. Knowing that someone can alert
              them the moment an emergency happens makes a real difference.
            </p>
            <p>
              The Family Account adds a layer of safety, communication and neighbourhood
              support. Members share important alerts, monitor several locations and respond
              quickly to situations that need attention.
            </p>
            <p>
              With room for up to 10 members, it extends safety well beyond the boundaries of a
              single household.
            </p>
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="family-glance-title">
        <div className="container">
          <SectionHead
            id="family-glance-title"
            eyebrow="At a glance"
            title="Built for the way families actually live"
            sub="Immediate families, extended families and multi-generation households can all share one network."
          />
          <ul className="pro-card-grid list-reset" role="list">
            {highlights.map((item) => (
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

      <section className="page-section page-section--tint" aria-labelledby="family-primary-title">
        <div className="container">
          <SectionHead
            id="family-primary-title"
            eyebrow="Shared primary zones"
            title="When one of you raises an alert, all of you know"
            sub="Messages sent from inside a primary zone reach every member of the Family Account — even members who are nowhere near that zone."
          />
          <AlertTypeGrid items={primaryZoneMessages} />
        </div>
      </section>

      <section className="page-section" aria-labelledby="family-secondary-title">
        <div className="container content-split">
          <div className="content-split__intro">
            <p className="eyebrow">Personal secondary zones</p>
            <h2 className="section-title" id="family-secondary-title">
              Every member watches the places that matter to them
            </h2>
            <div className="content-split__body">
              <p>
                Alongside the family's shared primary zones, each member can define private
                secondary zones. How many depends on how many primary zones the administrator
                has created.
              </p>
            </div>
          </div>
          <div className="content-split__body">
            <InfoTable
              caption="Zones available to each family member"
              columns={["Primary zones set by the administrator", "Private secondary zones per member"]}
              rows={[
                ["One primary zone", "Up to two secondary zones"],
                ["Two primary zones", "Up to one secondary zone"],
              ]}
            />
            <p>Popular places for a secondary zone include:</p>
            <CheckList
              columns={2}
              items={[
                "Your workplace",
                "Your children's school",
                "An elderly parent's neighbourhood",
                "A relative's residence",
                "A holiday or second home",
                "Any other location in the world",
              ]}
            />
          </div>
        </div>
      </section>

      <section className="page-section page-section--tint" aria-labelledby="family-privacy-title">
        <div className="container">
          <SectionHead
            id="family-privacy-title"
            eyebrow="Privacy and control"
            title="Shared where it helps. Private where it should be."
            sub="Primary zones create a shared safety environment, while secondary zones stay personal to the member who created them."
          />
          <div className="responsibility-grid">
            {zoneTypes.map((column) => (
              <article className="responsibility-card" key={column.side}>
                <h3 className="responsibility-card__title">{column.side}</h3>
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

      <section className="page-section" aria-labelledby="family-alarm-title">
        <div className="container">
          <SectionHead
            id="family-alarm-title"
            eyebrow="Home alarm integration"
            title="Extend your home alarm to the whole neighbourhood"
            sub="Self-monitoring alarm systems usually notify only the homeowner. Safe Zone Patrol lets you pass a triggered sensor on to the people nearby who can help."
          />
          <StepGrid steps={sensorSteps} />
        </div>
      </section>

      <section className="page-section page-section--tint" aria-labelledby="family-wellness-title">
        <div className="container content-split">
          <div className="content-split__intro">
            <p className="eyebrow">Wellness checks</p>
            <h2 className="section-title" id="family-wellness-title">
              Extra support for elderly family members
            </h2>
          </div>
          <div className="content-split__body">
            <p>
              Many elderly parents and relatives live independently. When a loved one does not
              answer calls, messages or regular check-ins, it is natural to worry — especially
              when you cannot get there yourself.
            </p>
            <p>
              If an elderly family member has not responded for a while, any member can send a{" "}
              <strong>Wellness Check</strong> through Safe Zone Patrol. The surrounding
              neighbourhood is asked to look in on them, giving the family another way to get help
              quickly.
            </p>
            <p>
              It also gives neighbours a meaningful way to support the more vulnerable members of
              their community.
            </p>
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="family-beyond-title">
        <div className="container">
          <SectionHead
            id="family-beyond-title"
            eyebrow="Beyond the front door"
            title="A safety network that is not tied to one address"
            sub="Traditional security protects a single property. A Family Account combines family communication, location-based monitoring and neighbourhood support under one account."
          />
          <ul className="focus-grid list-reset" role="list">
            {everydayExamples.map((item) => (
              <li key={item.label}>
                <article className="focus-card">
                  <p className="focus-card__label">{item.label}</p>
                  <h3 className="focus-card__title">{item.title}</h3>
                  <p className="focus-card__text">{item.text}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="page-section page-section--tint" aria-label="Family Account summary">
        <div className="container">
          <Statement
            label="Safe Zone Patrol Family Account"
            title="Family safety should not stop at the front door."
            text="Up to 10 members, shared primary zones, private secondary zones, family-wide emergency alerts, home alarm integration and neighbourhood Wellness Checks — all in one account."
            tagline="Stay connected. Stay informed. Look out for one another."
          />
        </div>
      </section>

      <PageCta
        title="Bring your family's safety network together"
        text="Create a Family Account today, or compare plans to find the right fit for your household."
        actions={[
          { to: "/register", label: "Create a Family Account", primary: true },
          { to: "/pricing", label: "View pricing" },
        ]}
      />
    </main>
  );
}
