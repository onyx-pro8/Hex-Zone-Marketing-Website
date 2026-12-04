/* FAQ content for /faq.
   An answer is a list of blocks. Plain strings are paragraphs and may contain
   links written as [label](/path). */

export type FaqBlock =
  | string
  | { list: string[] }
  | { steps: string[] }
  | { terms: { term: string; text: string }[] };

export type FaqItem = {
  q: string;
  a: FaqBlock[];
};

export type FaqGroup = {
  id: string;
  label: string;
  /** Short label for compact chips on small screens. */
  short: string;
  intro: string;
  items: FaqItem[];
};

export const faqGroups: FaqGroup[] = [
  {
    id: "products",
    label: "Products & Features",
    short: "Products",
    intro:
      "What Safe Zone Patrol is, how zones and alerts work, and the tools available for neighbourhoods and properties.",
    items: [
      {
        q: "What is Safe Zone Patrol?",
        a: [
          "Safe Zone Patrol is a community safety application that connects residents and helps neighbourhoods become safer and better informed. You can create or join neighbourhood watch programs, define geographical zones, share real-time safety information, receive relevant alerts and communicate with other members of your community.",
          "The platform also includes property access management tools and an integrated [Neighbourhood Marketplace](/delivery-logistics).",
        ],
      },
      {
        q: "How does Safe Zone Patrol work?",
        a: [
          "You join or establish a community and define the geographical zones that matter to you. Members share safety alerts, communicate with neighbours and receive notifications about incidents or activity within their selected zones.",
          "The app also provides tools for managing authorized property access and for taking part in local buying, selling and delivery.",
        ],
      },
      {
        q: "What is a Safe-Zone?",
        a: [
          "A Safe-Zone is a geographical area defined by a user or a community. It can represent a neighbourhood, residential complex, apartment building, gated community, business area or any other designated location.",
          "You receive information and alerts based on the zones you have access to or participate in.",
        ],
      },
      {
        q: "Can I participate in multiple neighbourhoods or zones?",
        a: [
          "Yes. You can stay connected with several communities — where you live, work, own property or have authorized access — subject to your account permissions and subscription plan.",
        ],
      },
      {
        q: "Can I receive real-time neighbourhood safety alerts?",
        a: [
          "Yes. You receive safety notifications and updates shared within your communities and zones, so you stay informed about suspicious activity, safety concerns and other neighbourhood incidents.",
        ],
      },
      {
        q: "Can I report suspicious activities or neighbourhood incidents?",
        a: [
          "Yes. You can share safety information with authorized members of your community. When reporting, please provide accurate information and avoid unverified accusations.",
          "For emergencies or immediate threats, always contact your local emergency services first.",
        ],
      },
      {
        q: "Is Safe Zone Patrol a replacement for police or emergency services?",
        a: [
          "No. Safe Zone Patrol is a community communication and safety-awareness platform. It does not replace law enforcement, emergency responders or professional security services.",
          "Contact the appropriate emergency authorities whenever immediate assistance is required.",
        ],
      },
      {
        q: "Can property managers use Safe Zone Patrol to control access to their properties?",
        a: [
          "Yes. Access management features help property managers control authorized entry to apartment buildings, gated communities, private properties, rooms, restricted facilities and designated zones. Learn more on the [Facility Access](/facility-access) page.",
        ],
      },
      {
        q: "What access management features does Safe Zone Patrol offer?",
        a: [
          "Safe Zone Patrol provides several access management tools:",
          {
            terms: [
              {
                term: "QR Access Code",
                text: "Lets authorized individuals use a QR code for designated access.",
              },
              {
                term: "Guest Pass",
                text: "Lets property managers or authorized users give visitors temporary access.",
              },
              {
                term: "Public Access Key",
                text: "Provides access through a designated key where permitted — for example, for a community event.",
              },
              {
                term: "Universal Access Key",
                text: "Supports broader authorized access across designated properties or zones, depending on the assigned permissions.",
              },
            ],
          },
        ],
      },
      {
        q: "Can I issue temporary access to visitors, delivery personnel and contractors?",
        a: [
          "Yes. Property managers and authorized users can grant entry to visitors, delivery personnel, contractors and service providers without coordinating every visit by hand.",
          "Assign access according to the property's security requirements and the applicable permissions.",
        ],
      },
      {
        q: "Can I control when someone is allowed to access my property?",
        a: [
          "Safe Zone Patrol's access tools give authorized property managers greater control over entry. The specific durations, restrictions and permissions available depend on the access feature and its configuration.",
        ],
      },
      {
        q: "Who can use Safe Zone Patrol?",
        a: [
          "Safe Zone Patrol is designed for:",
          {
            list: [
              "Homeowners and tenants",
              "Residents of apartment buildings and gated communities",
              "Neighbourhood watch groups",
              "Property managers and landlords",
              "Residential community associations",
              "Business and property owners",
              "Buyers and sellers in local communities",
              "Drivers and Pit-Stop Storage Providers",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "plans",
    label: "Plans, Subscriptions & Billing",
    short: "Plans & Billing",
    intro: "How plans, upgrades, billing, cancellations and receipts work.",
    items: [
      {
        q: "Does Safe Zone Patrol offer free and paid subscription plans?",
        a: [
          "Safe Zone Patrol offers subscription plans designed for individuals, families, neighbourhood groups and property managers. The features and usage limits available depend on the plan you choose.",
        ],
      },
      {
        q: "What is included in each subscription plan?",
        a: [
          "Each plan provides access to a different set of features, which can include neighbourhood participation, safety alerts, communication tools, property access management and Marketplace services.",
          "See the [Plans & Pricing](/pricing) page for a breakdown of what each subscription includes.",
        ],
      },
      {
        q: "Do I need a subscription to use Safe Zone Patrol?",
        a: [
          "Some features are available without a paid subscription, while others require a subscription or additional service fees. Requirements depend on the feature and the applicable plan.",
        ],
      },
      {
        q: "Can property managers subscribe for an entire building or community?",
        a: [
          "Yes. Safe Zone Patrol supports property managers and residential communities that need centralized access management and neighbourhood communication tools. The arrangements available depend on the plans offered — [contact us](/contact) to discuss your property.",
        ],
      },
      {
        q: "Can I upgrade or downgrade my subscription?",
        a: [
          "Yes. You can manage your subscription using the available plan options. Upgrading or downgrading changes the features and usage limits available on your account.",
        ],
      },
      {
        q: "How often will I be billed?",
        a: [
          "Billing frequency depends on the subscription you select. The available options, such as monthly or annual billing, are shown during sign-up.",
        ],
      },
      {
        q: "What payment methods does Safe Zone Patrol accept?",
        a: [
          "Accepted payment methods are shown at checkout. Marketplace payment options may differ from subscription payment methods.",
        ],
      },
      {
        q: "Can I cancel my subscription?",
        a: [
          "Yes. You can manage or cancel eligible subscriptions according to the cancellation terms of your plan. Cancelling may affect access to subscription-based features.",
        ],
      },
      {
        q: "Will I receive a refund if I cancel my subscription?",
        a: [
          "Refund eligibility depends on the applicable billing and refund policy. Please review the Terms of Service or [contact customer support](/contact) for help.",
        ],
      },
      {
        q: "What happens if my subscription payment fails?",
        a: [
          "If a payment cannot be processed, you will receive a billing notification. Access to paid features may be affected until the payment issue is resolved.",
        ],
      },
      {
        q: "Can I receive an invoice or payment receipt?",
        a: [
          "Yes. Receipts or invoices are made available for eligible transactions through the billing process.",
        ],
      },
      {
        q: "Are Marketplace purchases included in my subscription?",
        a: [
          "No. Marketplace purchases, product delivery charges and transportation services are separate from your Safe Zone Patrol subscription. Any applicable fees are shown during the transaction.",
        ],
      },
    ],
  },
  {
    id: "security",
    label: "Access, Security & Privacy",
    short: "Security & Privacy",
    intro:
      "How your information is protected, who can see it, and how access credentials are issued and revoked.",
    items: [
      {
        q: "Is my personal information secure on Safe Zone Patrol?",
        a: [
          "Safe Zone Patrol is designed for secure community participation and property access management. Personal information and access permissions are handled according to our Privacy Policy and applicable data protection requirements. See [Security & Privacy](/security-privacy) for more.",
        ],
      },
      {
        q: "Who can see my personal information?",
        a: [
          "Access to personal information is limited by the platform's privacy settings, account permissions and applicable policies. Review your privacy settings to understand what other community members can see.",
          "Your broadcast name is visible to members of your community.",
        ],
      },
      {
        q: "Can other users see my exact location?",
        a: [
          "Safe Zone Patrol uses geographical zones to deliver relevant community information and alerts. Taking part in a zone does not mean other users can see your exact location.",
          "Location information and permissions are governed by the app's features and your privacy settings.",
        ],
      },
      {
        q: "Can I control which neighbourhoods or zones I receive alerts from?",
        a: [
          "Yes. You receive information from the communities and zones you participate in. The notification and zone preferences available depend on your configuration.",
        ],
      },
      {
        q: "Who can issue QR Access Codes and Guest Passes?",
        a: [
          "Authorized property managers and users with the appropriate permissions can issue access credentials to visitors, residents, delivery personnel, contractors and other approved individuals.",
        ],
      },
      {
        q: "Can I revoke an access code or Guest Pass?",
        a: [
          "Yes. Authorized users manage access credentials through the access management controls. Where supported, credentials can be revoked or disabled as soon as access is no longer required.",
        ],
      },
      {
        q: "What happens if someone shares my access code without permission?",
        a: [
          "Notify the property manager or responsible administrator immediately if you believe a credential has been compromised. The credential is then reviewed and revoked or replaced where the access controls permit.",
        ],
      },
      {
        q: "What is the difference between a Public Access Key and a Universal Access Key?",
        a: [
          "They are two different access mechanisms:",
          {
            terms: [
              {
                term: "Public Access Key",
                text: "Intended for designated public or shared access arrangements, such as a community event.",
              },
              {
                term: "Universal Access Key",
                text: "Supports broader authorized access across designated properties or zones.",
              },
            ],
          },
          "The exact permissions and restrictions of each key depend on how the property administrator configures them.",
        ],
      },
      {
        q: "Can unauthorized individuals access my building using Safe Zone Patrol?",
        a: [
          "Safe Zone Patrol's access features help property managers control entry through authorized credentials and permissions.",
          "However, no digital access system can guarantee that unauthorized access will never occur. Property managers should follow appropriate security procedures and monitor access arrangements.",
        ],
      },
      {
        q: "Can I delete my Safe Zone Patrol account?",
        a: [
          "Yes. You can request account closure or deletion in line with our account management and data retention policies. Some information may need to be retained where required by law.",
        ],
      },
      {
        q: "Does Safe Zone Patrol share my personal information with third parties?",
        a: [
          "Information sharing is governed by the Safe Zone Patrol Privacy Policy. Some information may need to be shared with integrated service providers, such as Need-it-Fresh, to provide the Marketplace, payment or delivery services you request.",
        ],
      },
      {
        q: "Does Safe Zone Patrol guarantee that my neighbourhood will be crime-free?",
        a: [
          "No. Safe Zone Patrol helps residents communicate, share safety information and take part in proactive community safety. It cannot guarantee crime prevention or eliminate security risks.",
        ],
      },
    ],
  },
  {
    id: "marketplace",
    label: "Safe Zone Patrol Neighbourhood Marketplace",
    short: "Marketplace",
    intro:
      "Buying and selling within your neighbourhood — listings, payment options, pickup, delivery and seller responsibilities.",
    items: [
      {
        q: "What is the Safe Zone Patrol Neighbourhood Marketplace?",
        a: [
          "The Neighbourhood Marketplace is an integrated community marketplace where you can buy and sell products and services within your neighbourhood and participating zones.",
          "Through its integration with Need-it-Fresh, you can create product listings, promote your offerings, arrange purchases and access transportation services. [See how it works](/delivery-logistics).",
        ],
      },
      {
        q: "What products and services can I buy or sell?",
        a: [
          "You can list a wide variety of products and services, including:",
          {
            list: [
              "Fresh vegetables and fruit",
              "Meat, poultry and seafood",
              "Homemade meals and prepared foods",
              "Groceries and specialty food products",
              "Household items and used goods",
              "Clothing and accessories",
              "Local services",
              "Other permitted products and services",
            ],
          },
          "All listings must comply with applicable laws and Marketplace policies.",
        ],
      },
      {
        q: "How do I create a product listing?",
        a: [
          "Listings are created and managed through the integrated Need-it-Fresh platform.",
          "Once listed, eligible products are broadcast on the Safe Zone Patrol Neighbourhood Marketplace, where buyers in participating neighbourhoods and zones can see them.",
        ],
      },
      {
        q: "Do I need a separate Need-it-Fresh account to sell products?",
        a: [
          "No. The Marketplace uses the Need-it-Fresh integration for product listings and transportation management. Account requirements and linking steps depend on the supported integration process.",
        ],
      },
      {
        q: "Can I sell products to people outside my neighbourhood?",
        a: [
          "Yes. Through the integrated Need-it-Fresh transportation network, sellers can reach buyers in other participating neighbourhoods and zones.",
          "Availability depends on the seller's delivery preferences and the transportation network in the area.",
        ],
      },
      {
        q: "How do I purchase an item from the Marketplace?",
        a: [
          "Browse the available listings, select the product or service you want, review its details and follow the purchase instructions.",
          "Depending on what the seller offers, you can buy online, arrange a pickup, or choose an available payment and delivery option.",
        ],
      },
      {
        q: "What payment options are available on the Marketplace?",
        a: [
          "The Marketplace supports several purchase and payment arrangements:",
          {
            terms: [
              {
                term: "Online Purchase",
                text: "Pay electronically through the online payment process.",
              },
              {
                term: "Order Pickup",
                text: "Collect your purchase directly from the seller.",
              },
              {
                term: "Payment Forwarded First (PFF)",
                text: "Forward payment to the seller before the product is shipped or transferred.",
              },
              {
                term: "Cash-on-Delivery (COD)",
                text: "Pay when your order is delivered, subject to the seller's and delivery provider's terms.",
              },
            ],
          },
        ],
      },
      {
        q: "What is Payment Forwarded First (PFF)?",
        a: [
          "Payment Forwarded First lets buyers send payment to the seller before the goods are shipped or transferred. It can be useful when products travel between different neighbourhoods or zones.",
          "Review the seller's terms and the applicable payment protections before completing the transaction.",
        ],
      },
      {
        q: "What is Cash-on-Delivery (COD)?",
        a: [
          "Cash-on-Delivery lets you pay when your products are delivered. It is available for eligible orders, depending on the seller, the delivery arrangement and the participating transportation providers.",
        ],
      },
      {
        q: "Can I pick up my order directly from the seller?",
        a: [
          "Yes. Sellers can offer Order Pickup, so you collect your purchase directly instead of using delivery. Confirm the pickup details before completing the transaction.",
        ],
      },
      {
        q: "How are products delivered to buyers in other neighbourhoods?",
        a: [
          "Safe Zone Patrol integrates with Need-it-Fresh and its Multi-Driver Transport Management System (MDTMS).",
          "MDTMS moves packages between neighbourhoods and zones through participating drivers and designated Pit-Stop Storage Providers. See the Need-it-Fresh Delivery & Community Transportation questions for details.",
        ],
      },
      {
        q: "Can I sell homemade food or fresh agricultural products?",
        a: [
          "Yes. The Marketplace supports listings such as fruit, vegetables, meat, seafood and prepared meals.",
          "Sellers are responsible for making sure their products meet all applicable food safety, licensing, packaging, labelling and other regulatory requirements.",
        ],
      },
      {
        q: "How do I know whether a seller is trustworthy?",
        a: [
          "Review the seller's information, product descriptions, photographs and transaction terms before you buy.",
          "Communicate through the platform's channels and report any suspicious listings or transactions.",
        ],
      },
      {
        q: "Can I cancel an order or request a refund?",
        a: [
          "Cancellations, returns and refunds depend on the seller's policies, the product category and the transaction terms. Review the seller's cancellation and refund conditions before purchasing.",
        ],
      },
      {
        q: "Who is responsible for the quality of products sold on the Marketplace?",
        a: [
          "Sellers are responsible for the accuracy of their listings and for the quality, safety and condition of their products.",
          "Safe Zone Patrol provides the community marketplace; individual sellers are responsible for fulfilling their product and service commitments.",
        ],
      },
    ],
  },
  {
    id: "delivery",
    label: "Need-it-Fresh Delivery & Community Transportation",
    short: "Delivery & Earning",
    intro:
      "Earn extra income by helping move products between neighbourhoods — as a Driver, a Pit-Stop Storage Provider, or both.",
    items: [
      {
        q: "What is Need-it-Fresh, and how does it work with Safe Zone Patrol?",
        a: [
          "Need-it-Fresh is an integrated platform for product listings and multi-driver transportation management.",
          "Together with Safe Zone Patrol, it lets you buy and sell through the Neighbourhood Marketplace and move goods between participating neighbourhoods and zones.",
        ],
      },
      {
        q: "What is the Multi-Driver Transport Management System (MDTMS)?",
        a: [
          "MDTMS coordinates the movement of packages through multiple drivers and designated transfer locations.",
          "Instead of one driver taking a package all the way from seller to buyer, packages are handed between participating drivers as they move through different neighbourhoods and zones.",
        ],
      },
      {
        q: "Can I earn money by delivering packages for my neighbours?",
        a: [
          "Yes. Eligible users can join the Need-it-Fresh transportation network as Drivers and earn money transporting packages between neighbourhoods and designated zones — earning extra income while helping neighbours receive their purchases.",
        ],
      },
      {
        q: "What is a Driver in the Need-it-Fresh transportation network?",
        a: [
          "A Driver is a participating user who transports packages between designated neighbourhoods or zones.",
          "Drivers define their operating zones and carry eligible packages that match their routes and availability.",
        ],
      },
      {
        q: "How do I become a Driver?",
        a: [
          "Register for transportation services through the Need-it-Fresh integration. You will need to provide the required information and meet the applicable eligibility, verification and transportation requirements.",
        ],
      },
      {
        q: "Can I choose which neighbourhoods or zones I deliver to?",
        a: [
          "Yes. Drivers define their own operating zones, so they only take part in deliveries within areas that suit their routes and availability.",
        ],
      },
      {
        q: "What is a Pit-Stop Storage Provider?",
        a: [
          "A Pit-Stop Storage Provider is a participating individual or business that offers a designated location for temporarily storing and transferring packages between drivers.",
          "For example, if the next driver is delayed or unavailable, the Pit-Stop Storage Provider holds the package until that driver arrives to continue the delivery.",
        ],
      },
      {
        q: "Why are Pit-Stop Storage Providers important?",
        a: [
          "They keep deliveries moving. Temporary storage locations make it easier to hand packages between drivers, especially when schedules do not line up perfectly.",
        ],
      },
      {
        q: "Can I earn money as a Pit-Stop Storage Provider?",
        a: [
          "Yes. Eligible users can earn income by offering temporary package storage and transfer services.",
          "Compensation and participation requirements depend on the applicable Need-it-Fresh service arrangements.",
        ],
      },
      {
        q: "Do I need to own a business to become a Pit-Stop Storage Provider?",
        a: [
          "Not necessarily. Individuals or businesses with a suitable designated storage location may be eligible, subject to the platform's requirements and the applicable safety, insurance and regulatory obligations.",
        ],
      },
      {
        q: "How does a package move between multiple drivers?",
        a: [
          "A package can travel through several stages:",
          {
            steps: [
              "The seller prepares the order for shipment.",
              "An initial driver collects the package.",
              "The driver transports it to the next designated transfer location.",
              "A receiving driver collects the package and continues the journey.",
              "If the next driver is delayed, a Pit-Stop Storage Provider temporarily stores the package.",
              "The package continues through the network until it reaches its destination.",
            ],
          },
        ],
      },
      {
        q: "What happens if the next driver is late?",
        a: [
          "An available Pit-Stop Storage Provider can hold the package until the forwarding driver collects it or another approved transportation arrangement is made. This reduces delays and keeps transfers running smoothly.",
        ],
      },
      {
        q: "Can I become both a Driver and a Pit-Stop Storage Provider?",
        a: [
          "Yes, subject to eligibility and platform requirements. You can offer transportation as a Driver and temporary storage as a Pit-Stop Storage Provider.",
        ],
      },
      {
        q: "How are Drivers and Pit-Stop Storage Providers paid?",
        a: [
          "Compensation depends on the transportation service, the activities completed and the payment arrangements established through Need-it-Fresh.",
          "Earnings, service fees and payment terms are shown during the relevant service process.",
        ],
      },
      {
        q: "Who is responsible if a package is lost or damaged during transportation?",
        a: [
          "Responsibility depends on the transportation agreement, the circumstances of the incident and the applicable Need-it-Fresh policies.",
          "Drivers and Pit-Stop Storage Providers must follow the package handling, storage and transfer procedures. Review the applicable liability and claims policies before participating.",
        ],
      },
    ],
  },
  {
    id: "support",
    label: "Getting Started & Support",
    short: "Support",
    intro: "Signing up, inviting neighbours, recovering your account and reaching our team.",
    items: [
      {
        q: "Is Safe Zone Patrol available on mobile devices?",
        a: [
          "Yes. Safe Zone Patrol is available on the web and as a mobile app. Supported devices, operating systems and access methods are listed when you [get started](/register).",
        ],
      },
      {
        q: "How do I register for Safe Zone Patrol?",
        a: [
          "[Create an account](/register), provide the required information and follow the instructions to join or establish a community.",
        ],
      },
      {
        q: "What should I do if I forget my password?",
        a: [
          "Use the [Forgot password](/forgot-password) option on the sign-in page and follow the recovery instructions.",
        ],
      },
      {
        q: "How can I invite my neighbours to join?",
        a: [
          "Share your Neighbourhood ID or send a QR invite code so neighbours can join your community. Wider participation strengthens communication and community awareness.",
        ],
      },
      {
        q: "Can businesses participate in Safe Zone Patrol?",
        a: [
          "Yes. Businesses can take part where supported — through Marketplace listings, eligible service offerings and property access management arrangements.",
        ],
      },
      {
        q: "How do I report a problem or contact customer support?",
        a: [
          "Reach the Safe Zone Patrol support team through our [contact page](/contact) or the in-app support channels. Include as much relevant detail as possible so the team can investigate quickly.",
        ],
      },
    ],
  },
];

/** Plain text of an answer, used for search. */
export function faqAnswerText(blocks: FaqBlock[]): string {
  return blocks
    .map((block) => {
      if (typeof block === "string") return block;
      if ("list" in block) return block.list.join(" ");
      if ("steps" in block) return block.steps.join(" ");
      return block.terms.map((item) => `${item.term} ${item.text}`).join(" ");
    })
    .join(" ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}
