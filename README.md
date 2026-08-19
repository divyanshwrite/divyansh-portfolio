# Divyansh Singh Parihar

Personal portfolio — SOC analyst and full-stack developer.

## Stack

- Next.js 16 (App Router)
- React 19, TypeScript
- Tailwind CSS v4, shadcn/ui
- MDX for blog content
- Deployed on Vercel

## Getting started

```bash
pnpm install
pnpm dev
```

The dev server runs on `http://localhost:3000` by default. To use a custom
local hostname, add it to `allowedDevOrigins` in `next.config.ts` and set
`NEXT_PUBLIC_APP_URL` in `.env.local`.

## Commands

```bash
pnpm dev            # Dev server
pnpm build          # Production build
pnpm test:run       # Tests (single run)
pnpm lint           # ESLint
pnpm check-types    # Type checking
pnpm format:write   # Prettier
```

This project uses **pnpm**. Do not run `npm install` — it produces a
conflicting dependency tree and breaks type checking.

## Where the content lives

All portfolio content is data, not markup. Edit these files:

| What                      | File                                            |
| ------------------------- | ----------------------------------------------- |
| Name, bio, contact, about | `src/features/portfolio/data/user.ts`           |
| Work history              | `src/features/portfolio/data/experiences.tsx`   |
| Projects                  | `src/features/portfolio/data/projects.tsx`      |
| Education                 | `src/features/portfolio/data/education.ts`      |
| Awards                    | `src/features/portfolio/data/awards.tsx`        |
| Tech stack                | `src/features/portfolio/data/tech-stack.tsx`    |
| Certifications            | `src/features/portfolio/data/certifications.ts` |
| Timeline                  | `src/features/portfolio/data/timeline.ts`       |
| Social links              | `src/features/portfolio/data/social-links.ts`   |
| Blog posts                | `src/features/doc/content/blog/*.mdx`           |

Homepage section order is set in `src/app/(app)/page.tsx`.

## Credits

Built on the [chanhdai.com](https://github.com/ncdai/chanhdai.com) template by
[Nguyen Chanh Dai](https://github.com/ncdai), used under the MIT License.
