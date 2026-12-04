import { Icon } from "../components/Icon";
import { PageCta } from "../components/PageCta";
import { PageHero } from "../components/PageHero";
import {
  CheckList,
  HeroMedia,
  InfoTable,
  SectionHead,
  StepGrid,
  Statement,
} from "../components/SolutionBlocks";

const accessTools = [
  {
    index: "01",
    title: "Guest Pass",
    text: "Temporary access that tenants and authorized occupants arrange for visitors and expected deliveries.",
  },
  {
    index: "02",
    title: "QR Access Code",
    text: "A code at the property entrance that connects visitors and drivers to the access process in seconds.",
  },
  {
    index: "03",
    title: "Public Access Key",
    text: "Event-specific access, limited to a set date and time, for community gatherings and celebrations.",
  },
  {
    index: "04",
    title: "Universal Access Key",
    text: "Reviewed, ongoing access for delivery drivers, emergency personnel and police who serve many properties.",
  },
];

const qrSteps = [
  {
    title: "Arrive at the entrance",
    text: "The visitor or delivery driver arrives at the participating property.",
  },
  {
    title: "Scan the QR Access Code",
    text: "They scan the property's designated Safe Zone Patrol QR Access Code.",
  },
  {
    title: "Enter the Event ID",
    text: "They enter their assigned Event ID or package tracking number.",
  },
  {
    title: "Request is processed",
    text: "Safe Zone Patrol checks the request against the property's access conditions.",
  },
  {
    title: "Access is provided",
    text: "If the authorization is valid, access is granted according to the applicable permissions.",
  },
];

const universalUsers = [
  {
    label: "Delivery drivers",
    title: "Fewer stops at the gate",
    text: "Couriers who regularly serve apartment buildings, gated communities and private properties can request an arrangement that simplifies their rounds.",
  },
  {
    label: "Emergency personnel",
    title: "Fewer delays when it matters",
    text: "Emergency responders can request access to designated premises in advance, helping avoid unnecessary delays when responding.",
  },
  {
    label: "Police attendants",
    title: "Authorized entry to controlled premises",
    text: "Police personnel can request authorization through the property's designated management process.",
  },
];

const audiences = [
  {
    title: "Residents",
    text: "Invite visitors, receive deliveries and arrange access without constantly coordinating with security staff.",
  },
  {
    title: "Visitors",
    text: "Enter quickly and easily once they have been invited — no physical card or key required.",
  },
  {
    title: "Delivery drivers",
    text: "Complete deliveries efficiently instead of waiting at gates or calling residents for instructions.",
  },
  {
    title: "Property managers",
    text: "Keep control of the facility without manually handling every single entry request.",
  },
];

export function FacilityAccessPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Facility Access"
        title="Property access made easier, smarter and more flexible"
        lead="Guest Passes, QR Access Codes, Public Access Keys and Universal Access Keys give property managers precise control over who can enter — and when."
        aside={
          <HeroMedia
            src="/assets/feature-facility.webp?v=4"
            alt="Modern office building with a landscaped entrance"
            width={1280}
            height={720}
          />
        }
      />

      <section className="page-section page-section--tint" aria-labelledby="facility-overview-title">
        <div className="container content-split">
          <div className="content-split__intro">
            <p className="eyebrow">Overview</p>
            <h2 className="section-title" id="facility-overview-title">
              Security and convenience, without the trade-off
            </h2>
          </div>
          <div className="content-split__body">
            <p>
              Apartment buildings, gated communities, private properties and restricted facilities
              must let residents, visitors, delivery personnel, contractors and service providers in
              — without compromising security or causing unnecessary delays.
            </p>
            <p>
              Physical keys, access cards, intercoms, security desks and hand-written visitor passes
              struggle to keep up with frequent visitors, deliveries, public events and temporary
              access needs.
            </p>
            <p>
              Safe Zone Patrol offers a digital, flexible alternative that lets managers grant
              authorized access to buildings, rooms, zones and private properties while staying in
              control.
            </p>
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="facility-tools-title">
        <div className="container">
          <SectionHead
            id="facility-tools-title"
            eyebrow="Access toolkit"
            title="Four ways to grant the right access"
            sub="Use the method that fits each situation, from a single dinner guest to a community-wide festival."
          />
          <ul className="pro-card-grid list-reset" role="list">
            {accessTools.map((item) => (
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

      <section className="page-section page-section--tint" aria-labelledby="facility-guest-title">
        <div className="container content-split">
          <div className="content-split__intro">
            <p className="eyebrow">Guest Passes</p>
            <h2 className="section-title" id="facility-guest-title">
              Convenient, temporary access for visitors
            </h2>
          </div>
          <div className="content-split__body">
            <p>
              Rather than registering visitors by hand at the entrance — or going downstairs to let
              them in — tenants can request a temporary Guest Pass for the people they expect.
              Depending on the permissions granted, a Guest Pass can open:
            </p>
            <CheckList
              columns={2}
              items={[
                "Apartment buildings",
                "Individual rooms or facilities",
                "Designated access-controlled zones",
                "Private properties",
                "Other authorized premises",
              ]}
            />
            <p>
              Working from home or busy with something else? Arrange access in advance, and let the
              Guest Pass handle the rest while owners and managers stay in control.
            </p>
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="facility-delivery-title">
        <div className="container content-split">
          <div className="content-split__intro">
            <p className="eyebrow">Deliveries</p>
            <h2 className="section-title" id="facility-delivery-title">
              Fewer missed deliveries and waiting drivers
            </h2>
          </div>
          <div className="content-split__body">
            <p>
              Drivers often arrive when tenants are unavailable, security staff have to track
              residents down, and packages are delayed because nobody can let the driver in. A
              Guest Pass arranged for an expected delivery removes that friction for:
            </p>
            <CheckList
              columns={2}
              items={[
                "Food delivery services",
                "Courier companies",
                "Online shopping deliveries",
                "Grocery delivery personnel",
                "Package and parcel services",
                "Other authorized delivery providers",
              ]}
            />
          </div>
        </div>
      </section>

      <section className="page-section page-section--tint" aria-labelledby="facility-qr-title">
        <div className="container">
          <SectionHead
            id="facility-qr-title"
            eyebrow="QR Access Codes"
            title="Scan, enter, and you are in"
            sub="Visitors and drivers do not need a physical card or key. A QR Access Code at the entrance connects them straight to the property's access process."
          />
          <StepGrid steps={qrSteps} />
        </div>
      </section>

      <section className="page-section" aria-labelledby="facility-public-title">
        <div className="container content-split">
          <div className="content-split__intro">
            <p className="eyebrow">Public Access Keys</p>
            <h2 className="section-title" id="facility-public-title">
              Easy entry for community events and special occasions
            </h2>
          </div>
          <div className="content-split__body">
            <p>
              Festivals, holiday celebrations, community meetings and other gatherings can bring
              hundreds of guests to a gated community. Issuing each of them a card or key is not
              practical.
            </p>
            <p>
              Property managers can generate a <strong>Public Access Key</strong> for a specific
              event, limited to a designated date and time. Attendees can then:
            </p>
            <CheckList
              items={[
                "Scan the property's QR Access Code to reach the event entry process, or",
                "Activate the event's Public Access Key to enter the premises",
              ]}
            />
            <p>
              Because each key is tied to one event, day and time, larger groups are welcomed while
              access stays structured.
            </p>
          </div>
        </div>
      </section>

      <section className="page-section page-section--tint" aria-labelledby="facility-universal-title">
        <div className="container">
          <SectionHead
            id="facility-universal-title"
            eyebrow="Universal Access Keys"
            title="Reviewed access for people who serve many properties"
            sub="Instead of requesting a new Guest Pass for every visit, authorized professionals submit an Access Key Request Form to the property manager, who reviews it and issues a Universal Access Key where appropriate."
          />
          <ul className="focus-grid list-reset" role="list">
            {universalUsers.map((item) => (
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

      <section className="page-section" aria-labelledby="facility-matrix-title">
        <div className="container">
          <SectionHead
            id="facility-matrix-title"
            eyebrow="Flexibility for property managers"
            title="The right tool for every access request"
            sub="Residential buildings, gated communities, private estates and controlled facilities can match each situation to the right access method."
          />
          <div className="solution-narrow">
            <InfoTable
              caption="Access requirements and the matching Safe Zone Patrol solution"
              columns={["Access requirement", "Safe Zone Patrol solution"]}
              rows={[
                ["A tenant invites a friend or relative", "Guest Pass"],
                ["A tenant expects a package delivery", "Guest Pass"],
                ["A delivery driver needs temporary property access", "Guest Pass and QR Access Code"],
                ["A community organizes a public event", "Public Access Key"],
                ["A delivery company needs recurring access", "Universal Access Key request"],
                ["Emergency personnel need property access", "Universal Access Key request"],
                ["Police attendants need access to controlled premises", "Universal Access Key request"],
              ]}
            />
          </div>
        </div>
      </section>

      <section className="page-section page-section--tint" aria-labelledby="facility-experience-title">
        <div className="container">
          <SectionHead
            id="facility-experience-title"
            eyebrow="A better experience"
            title="Designed around everyone who comes through the gate"
            sub="Digital access management brings residents, visitors, service providers and managers onto the same page."
          />
          <ul className="commit-grid list-reset" role="list">
            {audiences.map((item) => (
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

      <section className="page-section" aria-label="Facility access summary">
        <div className="container">
          <Statement
            label="Smarter, better-connected communities"
            title="Authorized access, without the keys and paperwork."
            text="Whether you manage an apartment building, a gated community, a private property or a controlled facility, Safe Zone Patrol simplifies how people gain authorized access."
            tagline="Making access easier, communities smarter, and property management more convenient."
          />
        </div>
      </section>

      <PageCta
        title="Ready to modernize access at your property?"
        text="Talk to us about your building or community, or compare plans to see which access features fit."
        actions={[
          { to: "/contact", label: "Contact sales", primary: true },
          { to: "/pricing", label: "View pricing" },
        ]}
      />
    </main>
  );
}
