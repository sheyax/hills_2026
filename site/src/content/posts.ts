export type PostBlock =
  | { kind: "p"; text: string }
  | { kind: "h2"; text: string }
  | { kind: "ul"; items: string[] };

export interface Post {
  slug: string;
  title: string;
  date: string;
  readingMinutes: number;
  excerpt: string;
  image: string;
  imageAlt: string;
  body: PostBlock[];
}

export const posts: Post[] = [
  {
    slug: "packing-for-a-lagoon-weekend",
    title: "What to pack for a lagoon weekend",
    date: "2026-11-18",
    readingMinutes: 4,
    excerpt:
      "Two nights near the water need less than you think. Here is the short list we give guests who ask.",
    image: "/images/placeholders/post-packing.svg",
    imageAlt: "Placeholder image: open weekend bag on a bed",
    body: [
      {
        kind: "p",
        text: "A lagoon weekend is not a beach holiday with a suitcase of outfits. It is two days of water, food and very little else. Pack as if you are going to spend most of your time slightly damp.",
      },
      { kind: "h2", text: "Clothes" },
      {
        kind: "ul",
        items: [
          "Two swimsuits, so one can dry while you wear the other.",
          "A loose shirt for the walk from the pool to lunch.",
          "One outfit that feels a little more considered for dinner.",
          "Sandals you do not mind getting wet.",
          "Something warm for the evening; the breeze turns cool after ten.",
        ],
      },
      { kind: "h2", text: "The small things" },
      {
        kind: "ul",
        items: [
          "Reef-safe sunscreen and a hat.",
          "A refillable water bottle; we have filtered water at the bar.",
          "A paperback, or two, if you read quickly.",
          "A dry bag for the boat and the pool, if you are bringing a phone.",
        ],
      },
      {
        kind: "p",
        text: "We keep towels, robes and children's life jackets on site, so you can leave those at home. If you forget something, the front desk can usually find it.",
      },
      { kind: "h2", text: "What we suggest leaving" },
      {
        kind: "p",
        text: "Laptops, for one. The Wi-Fi works, but the point of a lagoon weekend is that you do not need it. Bring a camera if you like; the light between five and six is the reason.",
      },
    ],
  },
  {
    slug: "planning-a-beach-proposal-in-lagos",
    title: "How to plan a beach proposal in Lagos",
    date: "2026-12-02",
    readingMinutes: 6,
    excerpt:
      "The tide, the light and the one thing most people forget. A practical guide to a proposal by the water.",
    image: "/images/placeholders/post-proposal.svg",
    imageAlt: "Placeholder image: proposal setup on the beach at sunset",
    body: [
      {
        kind: "p",
        text: "A beach proposal works because the setting does most of the work. Your job is to remove the friction: the wrong light, the wrong tide, the audience you did not plan for.",
      },
      { kind: "h2", text: "Start with the light" },
      {
        kind: "p",
        text: "On this stretch of coast the best light is the hour before sunset, and the water is calmest an hour after high tide. Ask the resort for the tide table for your date; a proposal at low tide on a windy day is a different experience entirely.",
      },
      { kind: "h2", text: "Decide who is watching" },
      {
        kind: "p",
        text: "Some people want an audience and some very much do not. If privacy matters, ask for the far end of the beach and a time when the pool crowd is at lunch. If you want photographs, hire someone who knows the property rather than a friend with a phone.",
      },
      { kind: "h2", text: "The one thing people forget" },
      {
        kind: "p",
        text: "A plan for after the question. A table with a cold drink, a route back to the room that does not involve a long awkward walk, and someone who has been briefed. The moment is short; the rest of the evening should already be arranged.",
      },
      {
        kind: "p",
        text: "We can set up a private table on the deck, keep a bottle cold and arrange a photographer discreetly. Tell us what you want the evening to feel like and we will build it around that.",
      },
    ],
  },
  {
    slug: "a-family-day-out-at-hillsview",
    title: "A family day out that does not exhaust you",
    date: "2026-12-15",
    readingMinutes: 5,
    excerpt:
      "What a day pass actually looks like with children in tow, from the first swim to the drive home.",
    image: "/images/placeholders/post-family.svg",
    imageAlt: "Placeholder image: family playing by the pool",
    body: [
      {
        kind: "p",
        text: "A good family day out has a rhythm: something active, something to eat, something quiet. Ours is built around the pool and the playground, which are close enough together that you are never really leaving one for the other.",
      },
      { kind: "h2", text: "The morning" },
      {
        kind: "p",
        text: "Arrive early. The pool is quietest before eleven, and the shallow end is genuinely shallow. Life jackets and pool noodles are at the equipment desk; you do not need to bring your own.",
      },
      { kind: "h2", text: "Lunch and the flat hour" },
      {
        kind: "p",
        text: "Lunch is served from midday. After that, the games room and the cinema are the sensible options: air-conditioned, supervised and dark enough for a nap if the youngest needs one.",
      },
      { kind: "h2", text: "The afternoon" },
      {
        kind: "p",
        text: "The heat drops around four, which is when the beach becomes comfortable again. Sandcastles, a walk to the water, and a slow exit before the evening traffic.",
      },
      {
        kind: "p",
        text: "Day Pass Plus includes lunch for everyone, so the only decision left is whether to add the ice cream.",
      },
    ],
  },
];

export const getPost = (slug: string): Post | undefined =>
  posts.find((post) => post.slug === slug);
