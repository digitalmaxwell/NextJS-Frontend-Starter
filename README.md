# Next.js Frontend Starter

A minimal, production-ready Next.js 15 starter focused on frontend development. Clean foundation for dynamic sites with the flexibility to plug in your database of choice when needed.

> **Want the full-stack version?** Check out [NextJS-Full-Stack-Starter](https://github.com/digitalmaxwell/NextJS-Full-Stack-Starter) with Supabase (PostgreSQL + Auth), tRPC v11, and complete authentication flows.

## ✨ Features

- **Next.js 15** - Latest App Router with Server Components
- **TypeScript** - Strict mode with no implicit `any` allowed
- **Tailwind CSS v4** - Blazing-fast styling with modern `@theme` directive
- **shadcn/ui** - Beautiful, accessible components (Button, Card, Dropdown)
- **Dark Mode** - Built-in theme switching with `next-themes`
- **Path Aliases** - Clean imports with `@/components`, `@/lib`
- **ESLint** - Strict TypeScript rules enforced

## 🚀 Quick Start

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app.

**Using npm or yarn?** `npm install && npm run dev` or `yarn && yarn dev`

## 📁 Project Structure

```
nextjs-frontend-starter/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with theme provider
│   │   ├── page.tsx             # Home page
│   │   ├── about/page.tsx      # About page
│   │   └── globals.css          # Tailwind CSS v4 + theme variables
│   │
│   ├── components/
│   │   ├── ui/                  # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   └── dropdown-menu.tsx
│   │   └── shared/
│   │       └── Navbar.tsx       # Navbar with theme toggle
│   │
│   └── lib/
│       ├── utils.ts             # cn() utility for Tailwind
│       └── theme-provider.tsx   # Dark mode provider
│
├── package.json
├── tsconfig.json
└── components.json              # shadcn/ui config
```

## 🛠️ Development

### Commands

```bash
pnpm dev      # Start development server
pnpm build    # Build for production
pnpm start    # Start production server
pnpm lint     # Run ESLint (errors on `any` types)
```

### Customize the Home Page

Edit `src/app/page.tsx`:

```tsx
export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <h1>My Awesome App</h1>
    </div>
  );
}
```

### Add a New Page

Create `src/app/blog/page.tsx`:

```tsx
export default function BlogPage() {
  return <h1>Blog</h1>;
}
```

Automatically available at `/blog`!

### Change Theme Colors

Edit `src/app/globals.css`:

```css
:root {
  --primary: 220 100% 50%;  /* Change to blue */
  --radius: 0.75rem;        /* Rounder corners */
}
```

## 🧩 Working with Components

### Using Built-in shadcn/ui Components

This starter includes Button, Card, and Dropdown Menu:

```tsx
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function MyPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Hello World</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Click Me</Button>
      </CardContent>
    </Card>
  );
}
```

### Add More shadcn/ui Components

```bash
npx shadcn@latest add dialog
npx shadcn@latest add input
npx shadcn@latest add form
```

[Browse all components →](https://ui.shadcn.com/docs/components)

### Create Your Own Components

```tsx
// src/components/shared/Hero.tsx
export default function Hero() {
  return (
    <section className="py-20 text-center">
      <h1 className="text-5xl font-bold">Welcome</h1>
    </section>
  );
}
```

Use it anywhere:

```tsx
import Hero from '@/components/shared/Hero';

export default function HomePage() {
  return <Hero />;
}
```

## 🎯 Common Tasks

### Adding Icons

Lucide React is already installed:

```tsx
import { Home, Settings, User } from 'lucide-react';

export default function IconExample() {
  return (
    <div className="flex gap-4">
      <Home className="size-6" />
      <Settings className="size-6" />
      <User className="size-6" />
    </div>
  );
}
```

[Browse all icons →](https://lucide.dev/icons)

### Adding Custom Fonts

Edit `src/app/layout.tsx`:

```tsx
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
```

### Working with Images

```tsx
import Image from 'next/image';

export default function ImageExample() {
  return (
    <Image
      src="/hero.jpg"
      alt="Hero"
      width={1200}
      height={600}
      className="rounded-lg"
    />
  );
}
```

Put images in the `public/` folder.

### Adding API Routes

Create `src/app/api/hello/route.ts`:

```tsx
export async function GET() {
  return Response.json({ message: 'Hello World' });
}
```

Available at `/api/hello`

### Environment Variables

Create `.env.local`:

```bash
NEXT_PUBLIC_API_KEY=your_key_here
```

Access in code:

```tsx
const apiKey = process.env.NEXT_PUBLIC_API_KEY;
```

> **Note**: `NEXT_PUBLIC_` prefix makes variables available in the browser

## 🎯 Perfect Starting Point

This starter is designed for maximum flexibility. Build your frontend first, then easily integrate:

- **Supabase** - PostgreSQL with built-in auth
- **Firebase** - Real-time database and auth
- **MongoDB** - Document database via Mongoose
- **Prisma** - ORM for any SQL database
- **tRPC** - Type-safe APIs
- **Any headless CMS** - Contentful, Sanity, Strapi

The clean architecture makes it simple to add your backend of choice when you're ready.

> **Prefer a pre-configured solution?** The [full-stack version](https://github.com/digitalmaxwell/NextJS-Full-Stack-Starter) comes with Supabase, tRPC, and complete authentication out of the box.

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy automatically!

No environment variables needed for this starter.

### Other Platforms

This is a standard Next.js app and works with:
- Netlify
- Cloudflare Pages
- AWS Amplify
- Railway
- Render

## 📖 Technology Choices

### Why Tailwind CSS v4?

- **2x faster** than v3 with new Rust engine
- **Modern CSS** - Uses `@theme` instead of config files
- **Better DX** - Simplified setup
- [Migration guide →](https://tailwindcss.com/docs/v4-beta)

### Why shadcn/ui?

- **Copy/paste** - You own the code, not an npm package
- **Customizable** - Modify components directly
- **Accessible** - Built on Radix UI primitives
- [Learn more →](https://ui.shadcn.com)

### Why pnpm?

- **2x faster** installs than npm/yarn
- **Disk efficient** - Shared package cache
- **Strict** - Prevents phantom dependencies

## 🔧 TypeScript Configuration

This starter uses **strict mode** - no `any` types allowed:

```typescript
// ❌ Bad
const data: any = fetchData();

// ✅ Good
const data: unknown = fetchData();
if (isValidData(data)) {
  // TypeScript knows the type here
}
```

ESLint is configured to enforce this. Run `pnpm lint` to check for errors.

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS v4 Docs](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com)

## 📝 License

MIT - Use this however you want!

---

**Built with** ❤️ **using Next.js 15, Tailwind CSS v4, and shadcn/ui**

**Need more features?** → [NextJS-Full-Stack-Starter](https://github.com/digitalmaxwell/NextJS-Full-Stack-Starter)
