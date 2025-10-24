import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/shared/Navbar';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-12 max-w-3xl">
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-4">About This Starter</h1>
            <p className="text-lg text-muted-foreground">
              A streamlined Next.js boilerplate for frontend-focused projects
            </p>
          </div>

          <div className="space-y-6">
            <section>
              <h2 className="text-2xl font-semibold mb-3">What&apos;s Included</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li>✅ Next.js 15 with App Router</li>
                <li>✅ TypeScript with strict mode</li>
                <li>✅ Tailwind CSS v4 (latest version)</li>
                <li>✅ shadcn/ui components (Button, Card, Dropdown)</li>
                <li>✅ Dark mode with next-themes</li>
                <li>✅ ESLint with strict TypeScript rules</li>
                <li>✅ Path aliases (@/components, @/lib)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-3">Ready for Backend Integration</h2>
              <p className="text-muted-foreground mb-4">
                This starter is intentionally minimal, designed as a clean foundation you can build upon.
                When you&apos;re ready to add a database, authentication, or API layer, check out the full-stack version:
              </p>
              <Button asChild variant="outline">
                <Link href="https://github.com/digitalmaxwell/NextJS-Full-Stack-Starter" target="_blank" rel="noopener noreferrer">
                  NextJS Full-Stack Starter
                </Link>
              </Button>
              <p className="text-sm text-muted-foreground mt-4">
                The full-stack version includes Supabase (PostgreSQL + Auth), tRPC for type-safe APIs, and complete authentication flows.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-3">Getting Started</h2>
              <div className="bg-muted p-4 rounded-lg space-y-2 font-mono text-sm">
                <div>pnpm install</div>
                <div>pnpm dev</div>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Open http://localhost:3000 to see your app
              </p>
            </section>
          </div>

          <div className="pt-6 border-t">
            <Button asChild variant="ghost">
              <Link href="/">← Back to Home</Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}

