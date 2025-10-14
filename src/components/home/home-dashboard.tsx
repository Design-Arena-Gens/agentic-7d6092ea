'use client'

import { useState } from "react"
import type { ComponentType, SVGProps } from "react"
import { Bell, Feather, Home, Search, User2 } from "lucide-react"

import type { Tweet, TweetDraft } from "@/data/posts"
import type { TrendingTopic } from "@/data/trending"
import type { FollowSuggestion } from "@/data/suggestions"
import { ComposeTweet } from "@/components/feed/compose-tweet"
import { TweetCard } from "@/components/feed/tweet-card"
import { LeftSidebar } from "@/components/layout/left-sidebar"
import { RightSidebar } from "@/components/layout/right-sidebar"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

type HomeDashboardProps = {
  initialTweets: Tweet[]
  trending: TrendingTopic[]
  suggestions: FollowSuggestion[]
  currentUser: {
    name: string
    handle: string
    avatar: string
  }
}

export function HomeDashboard({ initialTweets, trending, suggestions, currentUser }: HomeDashboardProps) {
  const [tweets, setTweets] = useState(initialTweets)
  const [tab, setTab] = useState("for-you")

  function handleCreate(draft: TweetDraft) {
    const hashtags = extractHashtags(draft.content)
    const newTweet: Tweet = {
      id: `${Date.now()}`,
      author: {
        name: currentUser.name,
        handle: currentUser.handle,
        avatar: currentUser.avatar,
        verified: true,
      },
      content: draft.content,
      media: draft.mediaUrl
        ? [
            {
              type: "image" as const,
              url: draft.mediaUrl,
              alt: "User submitted image",
            },
          ]
        : undefined,
      createdAt: new Date().toISOString(),
      stats: {
        replies: 0,
        reposts: 0,
        likes: 0,
        views: Math.floor(Math.random() * 1000) + 200,
      },
      tags: hashtags.length ? hashtags : undefined,
    }
    setTweets((previous) => [newTweet, ...previous])
  }

  return (
    <div className="relative mx-auto flex max-w-7xl gap-6 px-3 pb-20 pt-4 sm:px-6 lg:pb-8">
      <LeftSidebar onCreate={handleCreate} currentUser={currentUser} />
      <main className="relative w-full max-w-2xl border-x border-border">
        <Tabs value={tab} onValueChange={setTab} className="">
          <div className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur">
            <h1 className="px-4 py-4 text-xl font-semibold">Home</h1>
            <div className="px-2">
              <TabsList className="grid h-12 grid-cols-2 rounded-none border-b border-border bg-transparent p-0">
                <TabsTrigger
                  value="for-you"
                  className="rounded-none border-b-2 border-transparent text-sm font-semibold tracking-tight text-muted-foreground data-[state=active]:border-primary data-[state=active]:text-foreground"
                >
                  For you
                </TabsTrigger>
                <TabsTrigger
                  value="following"
                  className="rounded-none border-b-2 border-transparent text-sm font-semibold tracking-tight text-muted-foreground data-[state=active]:border-primary data-[state=active]:text-foreground"
                >
                  Following
                </TabsTrigger>
              </TabsList>
            </div>
          </div>
          <TabsContent value="for-you" className="m-0">
            <ComposeTweet
              onSubmit={handleCreate}
              avatar={currentUser.avatar}
              displayName={currentUser.name}
              autoFocus
            />
            <section aria-label="Timeline" className="flex flex-col">
              {tweets.map((tweet) => (
                <TweetCard key={tweet.id} tweet={tweet} />
              ))}
            </section>
          </TabsContent>
          <TabsContent value="following" className="m-0">
            <div className="flex flex-col items-center gap-4 px-8 py-12 text-center text-muted-foreground">
              <h2 className="text-lg font-semibold text-foreground">No posts yet</h2>
              <p className="text-sm">Start following more people to fill this timeline.</p>
              <Button variant="secondary" className="rounded-full">
                Discover accounts
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </main>
      <RightSidebar trending={trending} suggestions={suggestions} />
      <MobileDock onCreate={handleCreate} currentUser={currentUser} />
    </div>
  )
}

function extractHashtags(content: string) {
  const matches = content.match(/#[A-Za-z0-9_]+/g) ?? []
  return matches.slice(0, 4)
}

type MobileDockProps = {
  onCreate: (draft: TweetDraft) => void
  currentUser: {
    name: string
    handle: string
    avatar: string
  }
}

function MobileDock({ onCreate, currentUser }: MobileDockProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-3xl items-center justify-around px-6 py-3">
        <DockButton icon={Home} label="Home" active />
        <DockButton icon={Search} label="Search" />
        <Button
          className="h-12 w-12 rounded-full"
          size="icon"
          onClick={() => setOpen(true)}
        >
          <Feather className="h-5 w-5" />
          <span className="sr-only">Compose</span>
        </Button>
        <DockButton icon={Bell} label="Alerts" />
        <DockButton icon={User2} label="Profile" />
      </div>
      {open ? (
        <>
          <div
            className="fixed inset-0 z-30 bg-background/80 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="fixed inset-x-4 bottom-24 z-40 rounded-3xl border border-border bg-background p-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">New post</span>
              <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
                Cancel
              </Button>
            </div>
            <div className="mt-4">
              <ComposeTweet
                onSubmit={(draft) => {
                  onCreate(draft)
                  setOpen(false)
                }}
                avatar={currentUser.avatar}
                displayName={currentUser.name}
                variant="sheet"
              />
            </div>
          </div>
        </>
      ) : null}
    </div>
  )
}

type DockButtonProps = {
  icon: ComponentType<SVGProps<SVGSVGElement>>
  label: string
  active?: boolean
}

function DockButton({ icon: Icon, label, active }: DockButtonProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className={cn(
        "h-10 w-10 rounded-full text-muted-foreground",
        active && "text-foreground"
      )}
    >
      <Icon className="h-5 w-5" />
      <span className="sr-only">{label}</span>
    </Button>
  )
}
