export type TrendingTopic = {
  id: string;
  category: string;
  title: string;
  tweetCount: string;
};

export const trendingTopics: TrendingTopic[] = [
  {
    id: "1",
    category: "Technology · Trending",
    title: "#AIProductDesign",
    tweetCount: "74.3K posts",
  },
  {
    id: "2",
    category: "Business & finance · Trending",
    title: "Series B",
    tweetCount: "31.8K posts",
  },
  {
    id: "3",
    category: "Music · Trending",
    title: "Solstice Sessions",
    tweetCount: "19.4K posts",
  },
  {
    id: "4",
    category: "Sports · Live",
    title: "Portland vs Seattle",
    tweetCount: "Trending",
  },
  {
    id: "5",
    category: "Science · Trending",
    title: "Aurora Watch",
    tweetCount: "11.2K posts",
  },
];
