import { Search } from "lucide-react"

import type { FollowSuggestion } from "@/data/suggestions"
import type { TrendingTopic } from "@/data/trending"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"

type RightSidebarProps = {
  trending: TrendingTopic[]
  suggestions: FollowSuggestion[]
}

export function RightSidebar({ trending, suggestions }: RightSidebarProps) {
  return (
    <aside className="hidden w-[320px] shrink-0 xl:block">
      <div className="sticky top-0 space-y-6 py-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search Chirp"
            className="rounded-full bg-muted/60 pl-11 pr-4 text-sm focus-visible:ring-2"
          />
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">What&apos;s happening</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <ScrollArea className="max-h-[320px] pr-2">
              <div className="space-y-4">
                {trending.map((topic) => (
                  <div key={topic.id} className="space-y-1">
                    <p className="text-xs uppercase text-muted-foreground">{topic.category}</p>
                    <p className="text-base font-semibold">{topic.title}</p>
                    <p className="text-xs text-muted-foreground">{topic.tweetCount}</p>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <Button variant="ghost" className="px-0 text-primary">
              Show more
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Who to follow</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {suggestions.map((profile) => (
              <div key={profile.id} className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={profile.avatar} alt={profile.name} />
                  <AvatarFallback>{profile.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold leading-tight">{profile.name}</p>
                  <p className="text-xs text-muted-foreground">{profile.handle}</p>
                  {profile.note ? (
                    <Badge variant="outline" className="mt-1 text-xs">
                      {profile.note}
                    </Badge>
                  ) : null}
                </div>
                <Button variant="secondary" size="sm">
                  Follow
                </Button>
              </div>
            ))}
            <Button variant="ghost" className="px-0 text-primary">
              Show more
            </Button>
          </CardContent>
        </Card>
      </div>
    </aside>
  )
}
