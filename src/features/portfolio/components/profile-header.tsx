import Image from "next/image"

import { USER } from "@/features/portfolio/data/user"

import { FlipSentences } from "./flip-sentences"
import { VerifiedIcon } from "./verified-icon"

export function ProfileHeader() {
  return (
    <div className="screen-line-bottom flex overflow-y-clip border-x border-line">
      <div className="shrink-0 border-r border-line">
        <div className="mx-0.5 my-0.75 flex">
          <div className="relative size-30 rounded-full min-[24rem]:size-32 sm:size-40">
            <Image
              className="size-full rounded-full object-cover select-none"
              src={USER.avatar}
              alt={`${USER.displayName} avatar`}
              width={160}
              height={160}
              quality={100}
              priority
            />

            <div
              className="pointer-events-none absolute inset-0 rounded-full inset-ring-1 inset-ring-foreground/10"
              aria-hidden
            />
          </div>
        </div>
      </div>

      {/* Bottom-aligned so the tagline baseline lines up with the avatar. */}
      <div className="flex min-w-0 flex-1 flex-col justify-end">
        <div className="z-1 border-t border-line">
          <div className="flex items-center gap-2 py-1 pl-4">
            <h1 className="-translate-y-px text-xl/tight font-medium tracking-tight text-balance min-[24rem]:text-2xl/tight sm:text-[2rem]/none">
              {USER.displayName}
            </h1>

            <VerifiedIcon
              className="size-4.5 shrink-0 select-none"
              aria-hidden
            />
          </div>

          <FlipSentences className="h-12.5 border-t border-line py-1 pl-4 sm:h-9">
            {USER.flipSentences}
          </FlipSentences>
        </div>
      </div>
    </div>
  )
}
