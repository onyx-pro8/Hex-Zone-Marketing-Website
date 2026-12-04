import { Icon } from "../components/Icon";
import { PageCta } from "../components/PageCta";
import { PageHero } from "../components/PageHero";
import {
  CheckList,
  HeroMedia,
  InfoTable,
  MediaSplit,
  SectionHead,
  StepGrid,
  Statement,
} from "../components/SolutionBlocks";

const asset = (name: string) => `/assets/delivery/${name}.webp`;

const deliverySteps = [
  {
    title: "Customer places an order",
    text: "A resident browses the Neighbourhood Marketplace, chooses vegetables, fruit, meat or other products, and submits an order.",
  },
  {
    title: "Seller receives the order",
    text: "The participating seller receives the purchase request and prepares the products for collection.",
  },
  {
    title: "MDTMS coordinates transport",
    text: "The order enters Need-it-Fresh's Multi-Driver Transport Management System, which coordinates a suitable driver.",
  },
  {
    title: "Driver collects the products",
    text: "The assigned driver collects the order from the seller or a designated pickup location.",
  },
  {
    title: "Pit-stop storage, when required",
    text: "If an order needs holding, consolidation or a transfer, an approved Pit-stop provider stores it under the applicable handling requirements.",
  },
  {
    title: "Delivery to the community",
    text: "MDTMS coordinates the next leg, so an appropriate driver carries the order toward its destination.",
  },
  {
    title: "Customer receives the order",
    text: "The products arrive at the designated delivery location, following the community's access procedures.",
  },
];

const accessBenefits = [
  {
    title: "Authorized delivery identification",
    text: "Delivery personnel are identified through an approved access process.",
  },
  {
    title: "Community entry coordination",
    text: "Drivers follow established procedures for entering participating communities.",
  },
  {
    title: "Improved delivery communication",
    text: "Customers and authorized personnel coordinate deliveries more efficiently.",
  },
  {
    title: "Controlled access",
    text: "Community security procedures stay in place while legitimate deliveries are facilitated.",
  },
  {
    title: "Reduced delivery delays",
    text: "Clear access instructions and coordinated entry cut unnecessary waiting.",
  },
  {
    title: "Safety is never compromised",
    text: "The aim is to remove avoidable barriers — not to weaken the community's protection.",
  },
];

const ecosystemPillars = [
  {
    label: "Neighbourhood Marketplace",
    title: "Buy and sell locally",
    text: "Residents and businesses buy and sell fresh products and everyday essentials.",
  },
  {
    label: "Need-it-Fresh MDTMS",
    title: "Move orders efficiently",
    text: "Multiple drivers and Pit-stop providers coordinate the movement of purchased products.",
  },
  {
    label: "Safe Zone Patrol",
    title: "Open the right doors",
    text: "Participating communities provide a structured environment for residents, sellers and authorized delivery personnel.",
  },
];

export function DeliveryLogisticsPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Delivery & Logistics"
        title="Your neighbourhood. Your marketplace. Your opportunity."
        lead="Safe Zone Patrol and Need-it-Fresh bring together a neighbourhood marketplace, multi-driver delivery and community access — connecting residents, local vendors, delivery drivers and storage providers."
        aside={
          <HeroMedia
            src="/assets/feature-delivery.webp?v=4"
            alt="White delivery van parked on a residential street"
            width={1280}
            height={720}
          />
        }
      />

      <section className="page-section page-section--tint" aria-labelledby="delivery-intro-title">
        <div className="container content-split">
          <div className="content-split__intro">
            <p className="eyebrow">Introduction</p>
            <h2 className="section-title" id="delivery-intro-title">
              Bringing neighbourhood commerce to the doorstep
            </h2>
          </div>
          <div className="content-split__body">
            <p>
              Safe Zone Patrol is expanding what neighbourhood living can offer by incorporating
              the Need-it-Fresh platform into its community ecosystem. Residents can buy and sell
              fresh vegetables, fruit, meat, groceries and other everyday essentials — while
              community members gain new ways to earn an income.
            </p>
            <p>
              Combining Safe Zone Patrol's <strong>Neighbourhood Marketplace</strong> package with
              Need-it-Fresh's <strong>Multi-Driver Transport Management System (MDTMS)</strong>{" "}
              creates a connected marketplace where purchasing, selling, storage and delivery work
              together.
            </p>
            <p>
              The goal is simple: make fresh products easier to access, help local businesses reach
              more customers, and let individuals earn money by joining the delivery and storage
              network. It is more than online shopping — it is a community-driven economy.
            </p>
          </div>
        </div>
      </section>

      <MediaSplit
        id="delivery-marketplace-title"
        eyebrow="01 · Neighbourhood Marketplace"
        title="A new way to shop and sell locally"
        mosaicLayout="trio"
        mosaic={[
          {
            src: asset("marketplace-phone"),
            alt: "Shopper ordering fresh produce on a phone beside a table of vegetables",
            width: 618,
            height: 412,
          },
          {
            src: asset("marketplace-farm-stand"),
            alt: "Farm fresh organic produce stand with tomatoes, carrots and peppers",
            width: 622,
            height: 415,
          },
          {
            src: asset("marketplace-stalls"),
            alt: "Market stalls filled with cabbage, tomatoes and yellow peppers",
            width: 622,
            height: 415,
          },
        ]}
      >
        <p>
          With Need-it-Fresh built in, Safe Zone Patrol members can buy and sell a wide range of
          products:
        </p>
        <CheckList
          columns={2}
          items={[
            "Fresh vegetables and fruit",
            "Fresh and frozen meats",
            "Poultry, seafood and other foods",
            "Groceries and household essentials",
            "Locally produced agricultural goods",
            "Other approved marketplace goods",
          ]}
        />
        <p>
          <strong>Buyers</strong> browse products, place orders and arrange delivery to their homes.{" "}
          <strong>Sellers</strong> — farmers, grocers, butchers and independent vendors — list
          products and sell directly to customers. <strong>Community entrepreneurs</strong> can take
          part without owning a store or retail business.
        </p>
      </MediaSplit>

      <MediaSplit
        id="delivery-mdtms-title"
        eyebrow="02 · Need-it-Fresh"
        title="The technology powering marketplace deliveries"
        image={{
          src: asset("need-it-fresh-packing"),
          alt: "Staff packing fresh produce into crates in a cool room",
          width: 768,
          height: 512,
        }}
        reverse
        tint
      >
        <p>
          A thriving marketplace needs more than buyers and sellers — it needs an efficient way to
          move products from sellers to customers. That is the role Need-it-Fresh plays in the Safe
          Zone Patrol ecosystem.
        </p>
        <p>
          Its <strong>Multi-Driver Transport Management System (MDTMS)</strong> coordinates the
          transport and delivery of marketplace purchases across a network of participating
          drivers, rather than relying on a single courier or transport company.
        </p>
        <p>
          Assignments are coordinated around each driver's availability, delivery locations and
          responsibilities — and Neighbourhood Marketplace orders flow directly into the
          Need-it-Fresh delivery process.
        </p>
      </MediaSplit>

      <MediaSplit
        id="delivery-process-title"
        eyebrow="03 · Delivery with MDTMS"
        title="How a marketplace order reaches the doorstep"
        image={{
          src: asset("driver-loading"),
          alt: "Delivery driver loading a crate of fresh produce into a car",
          width: 768,
          height: 512,
        }}
      >
        <p>
          Every delivery connects four parties: the customer, the marketplace seller, the delivery
          driver and — where needed — a Pit-stop storage provider.
        </p>
        <p>
          Coordinating across multiple drivers and designated storage locations means sellers no
          longer have to arrange transport themselves.
        </p>
      </MediaSplit>

      <section className="page-section page-section--tint" aria-labelledby="delivery-steps-title">
        <div className="container">
          <SectionHead
            id="delivery-steps-title"
            eyebrow="Step by step"
            title="From order to doorstep in seven steps"
          />
          <StepGrid steps={deliverySteps} />
        </div>
      </section>

      <MediaSplit
        id="delivery-driver-title"
        eyebrow="04 · Earn as a driver"
        title="Make money as a Need-it-Fresh delivery driver"
        image={{
          src: asset("driver-doorstep"),
          alt: "Smiling delivery driver holding two bags of groceries at a front door",
          width: 768,
          height: 512,
        }}
        reverse
      >
        <p>
          Community members with suitable transport who meet the driver requirements can join the
          Need-it-Fresh delivery network. Depending on the arrangements available, drivers can:
        </p>
        <CheckList
          items={[
            "Accept available marketplace delivery assignments",
            "Collect grocery and fresh-food orders from vendors",
            "Transport products between designated Pit-stop locations",
            "Deliver orders within participating communities",
            "Take part in multi-driver delivery routes",
            "Earn income for each completed assignment",
          ]}
        />
        <p>
          It is a flexible way to turn spare driving time into extra income — and as more sellers
          and customers join, demand for deliveries grows.
        </p>
      </MediaSplit>

      <MediaSplit
        id="delivery-pitstop-title"
        eyebrow="05 · Earn as a Pit-stop provider"
        title="Make money as a Pit-stop storage provider"
        image={{
          src: asset("pit-stop-cold-storage"),
          alt: "Refrigerated storage room stacked with crates of fresh produce",
          width: 631,
          height: 421,
        }}
        tint
      >
        <p>
          Not everyone wants to drive — but suitable space can support the network too. A{" "}
          <strong>Pit-stop</strong> is a designated intermediate location where products are
          received, held, organized or transferred before continuing to their destination.
          Approved providers can:
        </p>
        <CheckList
          items={[
            "Receive products from incoming drivers",
            "Provide temporary storage for eligible orders",
            "Organize orders for the next driver to collect",
            "Support transfers between delivery routes",
            "Make approved space available to the network",
          ]}
        />
        <p>
          Providers earn agreed storage, handling or transfer fees. Anyone handling fresh or
          perishable products must meet the applicable food-safety, refrigeration, sanitation and
          temperature-control requirements — not every residential space will qualify.
        </p>
      </MediaSplit>

      <MediaSplit
        id="delivery-access-title"
        eyebrow="06 · Community access"
        title="Making community access easier for delivery personnel"
        mosaic={[
          {
            src: asset("access-building-door"),
            alt: "Courier with a delivery backpack entering an apartment building",
            width: 230,
            height: 153,
          },
          {
            src: asset("access-intercom"),
            alt: "Delivery driver with a parcel using a gate intercom",
            width: 234,
            height: 156,
          },
          {
            src: asset("access-gate"),
            alt: "Gated community entrance with a security barrier",
            width: 243,
            height: 162,
          },
          {
            src: asset("access-community-path"),
            alt: "Delivery rider walking along a path inside a residential community",
            width: 200,
            height: 150,
          },
          {
            src: asset("access-front-door"),
            alt: "Courier with an insulated delivery bag waiting at a front door",
            width: 247,
            height: 148,
          },
        ]}
      >
        <p>
          Gated communities, condominiums and townhouse developments often slow deliveries down.
          Common challenges include:
        </p>
        <CheckList
          columns={2}
          items={[
            "Unfamiliar community entrances",
            "Finding the right building or residence",
            "Delays getting permission to enter",
            "Repeated calls for access instructions",
            "Waiting at gates or reception",
            "Unclear delivery locations",
          ]}
        />
        <p>
          Through its community access and security processes, Safe Zone Patrol gives authorized
          delivery personnel a structured way into participating neighbourhoods.
        </p>
      </MediaSplit>

      <section className="page-section page-section--tint" aria-labelledby="delivery-access-benefits-title">
        <div className="container">
          <SectionHead
            id="delivery-access-benefits-title"
            eyebrow="What it supports"
            title="Faster deliveries, with security intact"
            sub="Depending on each community's configuration and enabled features, Safe Zone Patrol can support:"
          />
          <ul className="commit-grid list-reset" role="list">
            {accessBenefits.map((item) => (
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

      <MediaSplit
        id="delivery-together-title"
        eyebrow="07 · Working together"
        title="How all three opportunities work together"
        image={{
          src: asset("ecosystem-warehouse"),
          alt: "Two people with crates of fresh produce in front of refrigerated delivery trucks",
          width: 768,
          height: 512,
        }}
        reverse
      >
        <p>
          The combined ecosystem connects three essential parts of neighbourhood commerce. Safe Zone
          Patrol is not only connecting people to products — it is creating an environment where
          those products can move, and arrive, more easily.
        </p>
        <ul className="list-reset ecosystem-list" role="list">
          {ecosystemPillars.map((item, index) => (
            <li key={item.label}>
              <span className="ecosystem-list__index" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <p className="ecosystem-list__label">{item.label}</p>
                <p className="ecosystem-list__text">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </MediaSplit>

      <section className="page-section page-section--tint" aria-labelledby="delivery-flow-title">
        <div className="container">
          <SectionHead
            id="delivery-flow-title"
            eyebrow="The flow"
            title="From marketplace to front door"
          />
          <div className="solution-flow" role="list">
            <div className="solution-flow__stage solution-flow__stage--accent" role="listitem">
              <p className="solution-flow__title">Safe Zone Patrol Neighbourhood Marketplace</p>
              <p className="solution-flow__text">Customers buy fresh products from participating sellers</p>
            </div>
            <div className="solution-flow__arrow" aria-hidden="true" />
            <div className="solution-flow__stage" role="listitem">
              <p className="solution-flow__title">Need-it-Fresh MDTMS</p>
              <p className="solution-flow__text">Coordinates delivery assignments and multi-driver transport</p>
            </div>
            <div className="solution-flow__arrow" aria-hidden="true" />
            <div className="solution-flow__pair" role="listitem">
              <div className="solution-flow__stage">
                <p className="solution-flow__title">Delivery drivers</p>
                <p className="solution-flow__text">Collect and transport orders</p>
              </div>
              <div className="solution-flow__stage">
                <p className="solution-flow__title">Pit-stop providers</p>
                <p className="solution-flow__text">Provide approved temporary storage and transfer</p>
              </div>
            </div>
            <div className="solution-flow__arrow" aria-hidden="true" />
            <div className="solution-flow__stage solution-flow__stage--accent" role="listitem">
              <p className="solution-flow__title">Safe Zone Patrol community access</p>
              <p className="solution-flow__text">
                Authorized delivery personnel enter through participating community procedures
              </p>
            </div>
            <div className="solution-flow__arrow" aria-hidden="true" />
            <div className="solution-flow__stage" role="listitem">
              <p className="solution-flow__title">Customer receives the order</p>
              <p className="solution-flow__text">
                Fresh products and everyday essentials arrive at the designated destination
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="delivery-benefits-title">
        <div className="container">
          <SectionHead
            id="delivery-benefits-title"
            eyebrow="Shared value"
            title="Opportunities for everyone involved"
          />
          <div className="solution-narrow">
            <InfoTable
              caption="Who benefits and how"
              columns={["Participant", "Opportunity"]}
              rows={[
                ["Residents", "Buy fresh products conveniently"],
                ["Farmers and vendors", "Sell directly to customers"],
                ["Delivery drivers", "Earn money transporting orders"],
                ["Pit-stop providers", "Earn money providing approved storage"],
                ["Communities", "Improve delivery coordination and access"],
                ["Safe Zone Patrol", "Expand neighbourhood marketplace services"],
                ["Need-it-Fresh", "Coordinate marketplace transport and logistics"],
              ]}
            />
          </div>
        </div>
      </section>

      <section className="page-section page-section--tint" aria-labelledby="delivery-economy-title">
        <div className="container content-split">
          <div className="content-split__intro">
            <p className="eyebrow">08 · A community economy</p>
            <h2 className="section-title" id="delivery-economy-title">
              One order. Several local beneficiaries.
            </h2>
          </div>
          <div className="content-split__body">
            <p>
              Instead of depending entirely on large delivery companies, the model encourages local
              participation. Picture several residents ordering vegetables, fruit and meat through
              the marketplace:
            </p>
            <CheckList
              items={[
                "A local farmer or grocer receives the orders and earns revenue from the sale",
                "A participating driver collects the products and earns delivery income",
                "Another driver may handle a later leg of the journey",
                "An approved Pit-stop provider earns a fee for storage or transfer",
                "Safe Zone Patrol helps drivers through the community's access procedures",
                "The customer enjoys convenient access to fresh products",
              ]}
            />
            <p>That is the foundation of a community-based marketplace economy.</p>
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="delivery-vision-title">
        <div className="container">
          <SectionHead
            id="delivery-vision-title"
            eyebrow="09 · The bigger vision"
            title="Every community can become a marketplace"
            sub="The long-term goal is a network of connected neighbourhood marketplaces, supported by coordinated transport and community access. As more communities join, the ecosystem can support:"
          />
          <div className="solution-narrow">
            <CheckList
              columns={2}
              items={[
                "More local grocery and fresh-food vendors",
                "More independent delivery drivers",
                "More approved Pit-stop storage locations",
                "More efficient multi-driver transport",
                "Greater access to local agricultural products",
                "More income opportunities for community members",
                "More convenient shopping for residents",
                "New marketplace categories, subject to platform policies and regulations",
              ]}
            />
          </div>
        </div>
      </section>

      <section className="page-section page-section--tint" aria-labelledby="delivery-conclusion-title">
        <div className="container content-split">
          <div className="content-split__intro">
            <p className="eyebrow">Conclusion</p>
            <h2 className="section-title" id="delivery-conclusion-title">
              Shop locally. Earn locally. Deliver locally.
            </h2>
          </div>
          <div className="content-split__body">
            <p>
              Through the Neighbourhood Marketplace package, members can buy and sell vegetables,
              fruit, meat, groceries and other everyday essentials.
            </p>
            <p>
              Need-it-Fresh's MDTMS coordinates those purchases across participating drivers and
              approved Pit-stop providers, while Safe Zone Patrol's community access capabilities give
              authorized delivery personnel a more structured way into participating communities —
              with established security procedures respected.
            </p>
            <p>
              Most importantly, community members become more than customers: they become sellers,
              drivers, storage providers and local entrepreneurs.{" "}
              <strong>
                Safe Zone Patrol connects the community. Need-it-Fresh moves the marketplace.
                Together, they help communities shop, earn and grow.
              </strong>
            </p>
          </div>
        </div>
      </section>

      <section className="page-section" aria-label="Marketplace positioning">
        <div className="container">
          <Statement
            label="Safe Zone Patrol + Need-it-Fresh"
            title="Your Neighbourhood. Your Marketplace. Your Opportunity."
            text="Shop for fresh products, support local sellers, earn money as a delivery driver or Pit-stop provider, and enjoy a more convenient community delivery experience."
            tagline="Shop Local. Sell Local. Earn Local. Deliver Local."
          />
          <p className="solution-note">
            This page describes the integrated Safe Zone Patrol and Need-it-Fresh operating model.
            Driver assignment, payments, access credentials, tracking and Pit-stop workflows become
            available as they are introduced in each participating community. Food handling,
            privacy, insurance and community access requirements apply.
          </p>
        </div>
      </section>

      <PageCta
        title="Join your neighbourhood marketplace"
        text="Create an account to shop and sell locally, or contact us about becoming a delivery driver or Pit-stop provider."
        actions={[
          { to: "/register", label: "Get started", primary: true },
          { to: "/contact", label: "Become a partner" },
        ]}
      />
    </main>
  );
}
