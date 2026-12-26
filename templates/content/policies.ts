export interface PolicySection {
  id: string;
  title: string;
  paragraphs: string[];
  items?: string[];
}

export const houseRules: PolicySection[] = [
  {
    id: "check-in",
    title: "Check-in and check-out",
    paragraphs: [
      "Check-in is from 14:00 and check-out is by 11:00. Early check-in and late check-out are subject to availability and may carry a fee.",
      "Please bring a valid photo ID for the lead guest. For day passes, check-in for the pool opens at 9:00 and closes at 18:00.",
    ],
  },
  {
    id: "children",
    title: "Children and families",
    paragraphs: [
      "Children are welcome throughout the resort. Children under 12 must be supervised by an adult at the pool and on the beach at all times.",
      "Cots and high chairs are available at no charge. Please request them when booking so we can have them ready in the room.",
    ],
    items: [
      "Life jackets are available at the pool and for boat trips.",
      "The kids' club runs during school holidays and is included in overnight stays.",
      "The shallow pool is 60 cm deep and intended for children under 8 with an adult present.",
    ],
  },
  {
    id: "quiet-hours",
    title: "Quiet hours",
    paragraphs: [
      "Quiet hours are 23:00 to 07:00 in the room areas. Music on the beach and at the bar is kept low after 23:00.",
      "If you are celebrating, let us know in advance so we can place you away from other rooms and keep the evening enjoyable for everyone.",
    ],
  },
  {
    id: "pool-and-beach",
    title: "Pool and beach",
    paragraphs: [
      "The pool closes at 20:00. There is no lifeguard on duty after 18:00, and swimming after dark is not permitted.",
      "The lagoon is tidal. Please follow the marker flags; the drop-off beyond the flags is deeper than it looks and currents can be strong at the change of tide.",
    ],
  },
  {
    id: "smoking-and-pets",
    title: "Smoking, pets and items",
    paragraphs: [
      "All rooms and indoor spaces are non-smoking. Smoking is permitted on open terraces and the beach.",
      "Pets are not allowed except for registered assistance dogs. Please let us know in advance.",
      "Outside food and drink are permitted in rooms only. Glass is not permitted at the pool or on the beach.",
    ],
  },
  {
    id: "cancellation",
    title: "Cancellation and changes",
    paragraphs: [
      "Overnight stays booked through the site can be changed or cancelled up to 72 hours before check-in without charge. Inside 72 hours, the first night is charged.",
      "Day passes can be moved to another date up to 24 hours before the visit. No-shows are charged in full.",
      "These terms apply to demo bookings made through this site. A real booking service may set different terms at the time of booking.",
    ],
  },
];

export const privacySections: PolicySection[] = [
  {
    id: "what-we-collect",
    title: "What this site collects",
    paragraphs: [
      "This is a demonstration website. The booking forms on this site do not send anything anywhere: they validate what you type, show you a confirmation screen and then forget it when you close the page.",
      "The site sets no advertising or analytics cookies and makes no requests to third parties. Any data entered into the demo forms stays in your browser.",
    ],
  },
  {
    id: "photographs",
    title: "Photographs and placeholders",
    paragraphs: [
      "All photography on this site is represented by labelled placeholder images. They are generated illustrations, not photographs of the property, and they are not images of any other business.",
    ],
  },
  {
    id: "contact",
    title: "Questions about this policy",
    paragraphs: [
      "This policy is a template for the demonstration site. When a real booking service is connected, its privacy terms will replace this page.",
      "For questions about the demonstration itself, contact the site owner through the contact page.",
    ],
  },
  {
    id: "your-rights",
    title: "Your rights",
    paragraphs: [
      "Because the demo collects nothing, there is nothing to request, correct or delete. If a booking service is added later, it must publish its own lawful basis, retention period and contact details for data requests.",
    ],
  },
];
