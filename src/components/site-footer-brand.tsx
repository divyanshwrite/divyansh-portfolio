"use client"

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"

const VIEWBOX_WIDTH = 1410

/**
 * "divyansh" set on a 32px pixel grid: 5 cells per letter (the dotted `i` is
 * two), a one-cell gap between them, ascenders from y=1 and x-height from y=65,
 * all sitting on a y=257 baseline.
 */
const LOGOTYPE_PATH =
  "M1 1H97V33H33V225H97V257H1V1ZM129 193V225H97V193H129ZM129 65H161V193H129V65ZM129 65V33H97V65H129ZM225 1H257V33H225V1ZM193 65V97H225V257H257V65H193ZM289 65H321V161H289V65ZM417 65H449V161H417V65ZM321 161H353V225H321V161ZM385 161H417V225H385V161ZM353 225H385V257H353V225ZM481 65H513V161H481V65ZM609 65H641V161H609V65ZM513 161H609V193H513V161ZM545 193H577V257H545V193ZM705 65H833V257H801V225H769V193H801V97H705V65ZM705 225H673V97H705V225ZM705 225V257H769V225H705ZM865 65H993V97H897V257H865V65ZM993 97H1025V257H993V97ZM1057 65H1217V97H1057V65ZM1057 97H1089V161H1057V97ZM1057 161H1217V193H1057V161ZM1185 193H1217V225H1185V193ZM1057 225H1217V257H1057V225ZM1249 1H1281V65H1377V97H1281V257H1249V1ZM1377 97H1409V257H1377V97Z"

export function SiteFooterInteractiveLogotype() {
  const shouldReduceMotion = useReducedMotion()

  const gradientX1Raw = useMotionValue(0.5)
  const gradientX1 = useSpring(
    useTransform(gradientX1Raw, [0, 1], [0, VIEWBOX_WIDTH]),
    {
      stiffness: 150,
      damping: 25,
    }
  )

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return

    const containerRect = event.currentTarget.getBoundingClientRect()
    gradientX1Raw.set(
      (event.clientX - containerRect.left) / containerRect.width
    )
  }

  const handleMouseLeave = () => {
    if (shouldReduceMotion) return
    gradientX1Raw.set(0.5)
  }

  return (
    <div className="screen-line-bottom after:z-1 after:bg-foreground/15">
      <div
        className="overflow-hidden"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="flex w-full translate-y-[37.5%] items-center justify-center">
          <svg
            className="container size-full"
            viewBox="0 0 1410 258"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d={LOGOTYPE_PATH}
              fill="url(#paint0_linear_1145_73)"
            />
            <path
              className="stroke-foreground/10"
              d={LOGOTYPE_PATH}
              strokeWidth="2"
            />
            <defs>
              <motion.linearGradient
                id="paint0_linear_1145_73"
                x1={gradientX1}
                y1="1"
                x2="705"
                y2="257"
                gradientUnits="userSpaceOnUse"
              >
                <stop
                  offset="0.625"
                  stopColor="var(--foreground)"
                  stopOpacity="0"
                />
                <stop offset="1" stopColor="var(--foreground)" />
              </motion.linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      <div
        className="pointer-events-none absolute bottom-0 left-1/2 hidden h-px w-[50%] max-w-full -translate-x-1/2 dark:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgba(255, 255, 255, 0) 0%, rgba(228, 228, 231, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
        }}
        aria-hidden
      />
    </div>
  )
}
