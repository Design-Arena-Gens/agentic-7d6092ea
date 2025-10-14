'use client'

import Image from "next/image"
import { Fragment, useMemo } from "react"
import type { ComponentType, SVGProps } from "react"
import {
  BarChart3,
  Bookmark,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Repeat2,
  Share2,
  Verified,
} from "lucide-react"

import type { Tweet } from "@/data/posts"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

type TweetCardProps = {
  tweet: Tweet
}

const actionStyles = [
  {
    icon: MessageCircle,
    label: "Reply",
    hover: "hover:text-sky-500 hover:bg-sky-500/10",
    key: "replies" as const,
  },
  {
    icon: Repeat2,
    label: "Repost",
    hover: "hover:text-emerald-500 hover:bg-emerald-500/10",
    key: "reposts" as const,
  },
  {
    icon: Heart,
    label: "Like",
    hover: "hover:text-rose-500 hover:bg-rose-500/10",
    key: "likes" as const,
  },
  {
    icon: BarChart3,
    label: "Views",
    hover: "hover:text-amber-500 hover:bg-amber-500/10",
    key: "views" as const,
  },
]

export function TweetCard({ tweet }: TweetCardProps) {
  const initials = useMemo(() => {
    return tweet.author.name
      .split(" ")
      .map((name) => name[0])
      .join("")
      .slice(0, 2)
      .toUpperCase()
  }, [tweet.author.name])

  return (
    <Card className="rounded-none border-0 border-b border-border bg-transparent px-4 py-5 shadow-none">
      <div className="flex gap-3">
        <HoverCard openDelay={200} closeDelay={150}>
          <HoverCardTrigger asChild>
            <Avatar className="h-12 w-12 cursor-pointer">
              <AvatarImage src={tweet.author.avatar} alt={tweet.author.name} />
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
          </HoverCardTrigger>
          <HoverCardContent className="w-64">
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src={tweet.author.avatar} alt={tweet.author.name} />
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-semibold leading-none">
                  {tweet.author.name}
                </p>
                <p className="text-xs text-muted-foreground">{tweet.author.handle}</p>
              </div>
            </div>
            <Separator className="my-4" />
            <p className="text-sm text-muted-foreground">
              Building and sharing inspiration with the world. Joined March 2018.
            </p>
          </HoverCardContent>
        </HoverCard>
        <div className="flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1 text-sm">
                <span className="font-semibold leading-none">
                  {tweet.author.name}
                </span>
                {tweet.author.verified ? (
                  <Verified className="h-4 w-4 text-sky-500" />
                ) : null}
                <span className="text-muted-foreground">{tweet.author.handle}</span>
                <span className="text-muted-foreground">· {formatRelativeTime(tweet.createdAt)}</span>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
              <MoreHorizontal className="h-4 w-4" />
              <span className="sr-only">More</span>
            </Button>
          </div>
          <div className="mt-2 space-y-3 text-base leading-relaxed">
            {tweet.content.split("\n").map((line, index) => (
              <p key={index} className="whitespace-pre-line">
                {line}
              </p>
            ))}
            {tweet.tags ? (
              <div className="flex flex-wrap gap-2">
                {tweet.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            ) : null}
            {tweet.media ? (
              <div className="overflow-hidden rounded-2xl border border-border">
                {tweet.media.map((item, index) => (
                  <Fragment key={item.url}>
                    <div className="relative aspect-video w-full">
                      <Image
                        src={item.url}
                        alt={item.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 600px"
                        priority={index === 0}
                      />
                    </div>
                    {index < tweet.media!.length - 1 ? <Separator /> : null}
                  </Fragment>
                ))}
              </div>
            ) : null}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            {actionStyles.map(({ icon: Icon, label, hover, key }) => (
              <ActionButton
                key={label}
                icon={Icon}
                label={label}
                hoverClass={hover}
                count={tweet.stats[key]}
              />
            ))}
            <Button
              variant="ghost"
              size="sm"
              className="flex items-center gap-2 text-muted-foreground hover:text-blue-500"
            >
              <Share2 className="h-4 w-4" />
              Share
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="flex items-center gap-2 text-muted-foreground hover:text-purple-500"
            >
              <Bookmark className="h-4 w-4" />
              Save
            </Button>
          </div>
          <StatsRow stats={tweet.stats} />
        </div>
      </div>
    </Card>
  )
}

type ActionButtonProps = {
  icon: ComponentType<SVGProps<SVGSVGElement>>
  label: string
  hoverClass: string
  count: number
}

function ActionButton({ icon: Icon, label, hoverClass, count }: ActionButtonProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className={cn(
        "flex items-center gap-2 text-muted-foreground transition-colors",
        hoverClass
      )}
    >
      <Icon className="h-4 w-4" />
      <span className="text-xs font-medium text-muted-foreground">{formatNumber(count)}</span>
      <span className="sr-only">{label}</span>
    </Button>
  )
}

function StatsRow({
  stats,
}: {
  stats: Tweet["stats"]
}) {
  return (
    <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground">
      <Stat label="Replies" value={stats.replies} />
      <Stat label="Reposts" value={stats.reposts} />
      <Stat label="Likes" value={stats.likes} />
      <Stat label="Views" value={stats.views} />
    </div>
  )
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <span>
      <span className="font-semibold text-foreground">{formatNumber(value)}</span>{" "}
      {label}
    </span>
  )
}

function formatNumber(num: number) {
  if (num >= 1_000_000) {
    return `${(num / 1_000_000).toFixed(1)}M`
  }
  if (num >= 1_000) {
    return `${(num / 1_000).toFixed(1)}K`
  }
  return num.toString()
}

function formatRelativeTime(isoDate: string) {
  const ms = Date.now() - new Date(isoDate).getTime()
  const minutes = Math.floor(ms / 60000)
  if (minutes < 1) return "now"
  if (minutes < 60) return `${minutes}m`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days}d`
  const date = new Date(isoDate)
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" })
}
