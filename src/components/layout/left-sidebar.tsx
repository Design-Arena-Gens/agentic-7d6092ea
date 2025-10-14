'use client'

import { useState } from "react"
import type { ComponentType, SVGProps } from "react"
import { Bell, Bookmark, Feather, List, MessageCircle, MoreHorizontal, Search, User2, Home } from "lucide-react"

import type { TweetDraft } from "@/data/posts"
import { ComposeTweet } from "@/components/feed/compose-tweet"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"

type LeftSidebarProps = {
  onCreate: (draft: TweetDraft) => void
  currentUser: {
    name: string
    handle: string
    avatar: string
  }
}

const NAV_ITEMS = [
  { label: "Home", icon: Home },
  { label: "Explore", icon: Search },
  { label: "Notifications", icon: Bell },
  { label: "Messages", icon: MessageCircle },
  { label: "Bookmarks", icon: Bookmark },
  { label: "Lists", icon: List },
  { label: "Profile", icon: User2 },
  { label: "More", icon: MoreHorizontal },
]

export function LeftSidebar({ onCreate, currentUser }: LeftSidebarProps) {
  const [open, setOpen] = useState(false)

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col justify-between border-r border-border px-3 py-6 lg:flex">
      <div className="space-y-6">
        <div className="px-3 text-2xl font-bold tracking-tight">Chirp</div>
        <nav className="space-y-1" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <NavItem key={item.label} label={item.label} icon={item.icon} active={item.label === "Home"} />
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button className="flex-1 gap-2 text-base">
                <Feather className="h-4 w-4" />
                Post
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-lg">
              <SheetHeader>
                <SheetTitle>Create a post</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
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
            </SheetContent>
          </Sheet>
          <ThemeToggle />
        </div>
      </div>
      <div className="flex items-center gap-3 rounded-full px-3 py-2 transition hover:bg-muted/60">
        <Avatar className="h-11 w-11">
          <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
          <AvatarFallback>{currentUser.name.slice(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <p className="truncate text-sm font-semibold leading-none">{currentUser.name}</p>
          <p className="truncate text-xs text-muted-foreground">{currentUser.handle}</p>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
          <MoreHorizontal className="h-4 w-4" />
          <span className="sr-only">Account options</span>
        </Button>
      </div>
    </aside>
  )
}

type NavItemProps = {
  label: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  active?: boolean
}

function NavItem({ label, icon: Icon, active }: NavItemProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      className={cn(
        "w-full justify-start gap-4 rounded-full px-4 py-3 text-lg font-semibold",
        active ? "bg-primary text-primary-foreground" : "text-foreground"
      )}
    >
      <Icon className="h-5 w-5" />
      <span>{label}</span>
    </Button>
  )
}
