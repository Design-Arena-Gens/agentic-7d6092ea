'use client'

import { useMemo, useState } from "react"
import { ImagePlus, MapPin, Smile, CalendarClock } from "lucide-react"

import { TweetDraft } from "@/data/posts"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

type ComposeTweetProps = {
  onSubmit: (draft: TweetDraft) => void
  avatar: string
  displayName: string
  autoFocus?: boolean
  variant?: "inline" | "sheet"
}

export function ComposeTweet({
  onSubmit,
  avatar,
  displayName,
  autoFocus,
  variant = "inline",
}: ComposeTweetProps) {
  const [content, setContent] = useState("")
  const [mediaUrl, setMediaUrl] = useState("")
  const [showMediaInput, setShowMediaInput] = useState(false)

  const remainingCharacters = 280 - content.length
  const disabled = content.trim().length === 0 || content.length > 280

  const initials = useMemo(() => {
    return displayName
      .split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase()
  }, [displayName])

  function handleSubmit() {
    if (disabled) return
    onSubmit({
      content: content.trim(),
      mediaUrl: mediaUrl.trim() ? mediaUrl.trim() : undefined,
    })
    setContent("")
    setMediaUrl("")
    setShowMediaInput(false)
  }

  return (
    <div
      className={cn(
        "flex w-full gap-4",
        variant === "inline" ? "border-b border-border px-4 pb-4" : "px-0"
      )}
      id={variant === "inline" ? "compose" : undefined}
    >
      <Avatar className="h-12 w-12 shrink-0">
        <AvatarImage src={avatar} alt={`${displayName} avatar`} />
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1 space-y-4">
        <Textarea
          autoFocus={autoFocus}
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="What is happening?!"
          className="border-none bg-transparent px-0 text-lg shadow-none focus-visible:ring-0"
          rows={variant === "sheet" ? 6 : 4}
        />
        {showMediaInput ? (
          <Input
            value={mediaUrl}
            onChange={(event) => setMediaUrl(event.target.value)}
            placeholder="Paste an image URL"
            className="bg-muted/40"
          />
        ) : null}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-9 w-9"
              onClick={() => setShowMediaInput((prev) => !prev)}
            >
              <ImagePlus className="h-4 w-4" />
              <span className="sr-only">Add image</span>
            </Button>
            <Button type="button" variant="ghost" size="icon" className="h-9 w-9">
              <Smile className="h-4 w-4" />
              <span className="sr-only">Add emoji</span>
            </Button>
            <Button type="button" variant="ghost" size="icon" className="h-9 w-9">
              <CalendarClock className="h-4 w-4" />
              <span className="sr-only">Schedule post</span>
            </Button>
            <Button type="button" variant="ghost" size="icon" className="h-9 w-9">
              <MapPin className="h-4 w-4" />
              <span className="sr-only">Add location</span>
            </Button>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={cn(
                "text-sm font-medium",
                remainingCharacters < 0 ? "text-destructive" : "text-muted-foreground"
              )}
            >
              {remainingCharacters}
            </span>
            {variant === "sheet" && <Separator orientation="vertical" className="hidden h-6 sm:block" />}
            <Button type="button" onClick={handleSubmit} disabled={disabled}>
              Post
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
