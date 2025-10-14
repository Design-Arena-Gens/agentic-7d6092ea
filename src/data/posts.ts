export type Tweet = {
  id: string;
  author: {
    name: string;
    handle: string;
    avatar: string;
    verified?: boolean;
  };
  content: string;
  media?: {
    type: "image";
    url: string;
    alt: string;
  }[];
  createdAt: string;
  stats: {
    replies: number;
    reposts: number;
    likes: number;
    views: number;
  };
  tags?: string[];
};

export const initialTweets: Tweet[] = [
  {
    id: "0",
    author: {
      name: "Avery Parker",
      handle: "@averycodes",
      avatar: "https://images.unsplash.com/photo-1521579971123-1192931a1452?auto=format&fit=facearea&w=128&h=128&q=80",
      verified: true,
    },
    content:
      "Spent the weekend polishing our new realtime feed interactions. Shout out to the team for sweating the tiny transitions — they make the experience feel magic ✨",
    createdAt: "2024-10-14T15:45:00.000Z",
    stats: {
      replies: 46,
      reposts: 132,
      likes: 990,
      views: 28100,
    },
    tags: ["#nextjs", "#productdesign"],
  },
  {
    id: "1",
    author: {
      name: "Nova Flores",
      handle: "@novaflows",
      avatar: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=facearea&w=128&h=128&q=80",
      verified: true,
    },
    content:
      "Launching Flowspace 2.0 today. A calmer, smarter way to organize your creative work. Built with love by a remote team across 4 timezones. 💫",
    media: [
      {
        type: "image",
        url: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80",
        alt: "Dashboard preview",
      },
    ],
    createdAt: "2024-10-14T14:25:00.000Z",
    stats: {
      replies: 92,
      reposts: 340,
      likes: 2480,
      views: 54000,
    },
    tags: ["#buildinpublic", "#startups"],
  },
  {
    id: "2",
    author: {
      name: "The Design Archive",
      handle: "@designarchive",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=facearea&w=128&h=128&q=80",
    },
    content:
      "We just published our 2024 type trend report. Variable fonts + responsive layouts are changing how teams collaborate. Here's what we learned after auditing 200+ design systems.",
    createdAt: "2024-10-14T13:40:00.000Z",
    stats: {
      replies: 38,
      reposts: 112,
      likes: 980,
      views: 18300,
    },
    tags: ["#designsystems", "#typography"],
  },
  {
    id: "3",
    author: {
      name: "Kai Mendez",
      handle: "@kaicodes",
      avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=facearea&w=128&h=128&q=80",
    },
    content:
      "TIL: You can ship a full stack prototype in a weekend with Next.js App Router + Drizzle + Vercel. Here's a breakdown of what worked (and what didn't).",
    media: [
      {
        type: "image",
        url: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=900&q=80",
        alt: "Code editor screenshot",
      },
    ],
    createdAt: "2024-10-14T10:05:00.000Z",
    stats: {
      replies: 54,
      reposts: 201,
      likes: 1487,
      views: 45900,
    },
    tags: ["#nextjs", "#vercel", "#fullstack"],
  },
  {
    id: "4",
    author: {
      name: "Open Source Observatory",
      handle: "@osociety",
      avatar: "https://images.unsplash.com/photo-1521579971123-1192931a1452?auto=format&fit=facearea&w=128&h=128&q=80",
    },
    content:
      "Maintainers! What's one ritual you added this year that improved your community's health? We're compiling ideas for our next field guide.",
    createdAt: "2024-10-13T23:18:00.000Z",
    stats: {
      replies: 127,
      reposts: 89,
      likes: 610,
      views: 9740,
    },
    tags: ["#opensource", "#community"],
  },
  {
    id: "5",
    author: {
      name: "Orbit Coffee",
      handle: "@orbitcoffee",
      avatar: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=facearea&w=128&h=128&q=80",
    },
    content:
      "Meet our seasonal cold brew: Guatemalan cherry with notes of cacao + orange peel. Brewing live at the SF popup all week. First 50 visitors get a flight on us!",
    media: [
      {
        type: "image",
        url: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
        alt: "Cold brew coffee",
      },
    ],
    createdAt: "2024-10-13T20:52:00.000Z",
    stats: {
      replies: 21,
      reposts: 67,
      likes: 482,
      views: 8800,
    },
    tags: ["#coffee", "#sf"],
  },
];

export type TweetDraft = {
  content: string;
  mediaUrl?: string;
};
