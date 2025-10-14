export type FollowSuggestion = {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  note?: string;
};

export const suggestions: FollowSuggestion[] = [
  {
    id: "1",
    name: "Indie Research Lab",
    handle: "@indieresearch",
    avatar: "https://images.unsplash.com/photo-1481214110143-ed630356e1bb?auto=format&fit=facearea&w=128&h=128&q=80",
    note: "Followed by Nova Flores",
  },
  {
    id: "2",
    name: "Studio Kofu",
    handle: "@studiokofu",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=facearea&w=128&h=128&q=80",
    note: "UI motion & audio",
  },
  {
    id: "3",
    name: "Orbit Foundry",
    handle: "@orbitfoundry",
    avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=facearea&w=128&h=128&q=80",
    note: "Trending in design",
  },
];
