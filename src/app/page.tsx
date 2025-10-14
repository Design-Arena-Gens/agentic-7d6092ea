import { initialTweets } from "@/data/posts"
import { suggestions } from "@/data/suggestions"
import { trendingTopics } from "@/data/trending"
import { HomeDashboard } from "@/components/home/home-dashboard"

const currentUser = {
  name: "Avery Parker",
  handle: "@averycodes",
  avatar: "https://images.unsplash.com/photo-1521579971123-1192931a1452?auto=format&fit=facearea&w=96&h=96&q=80",
}

export default function Home() {
  return (
    <HomeDashboard
      initialTweets={initialTweets}
      trending={trendingTopics}
      suggestions={suggestions}
      currentUser={currentUser}
    />
  )
}
