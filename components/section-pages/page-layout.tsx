import type { ReactNode } from "react";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { SiteBackground } from "./site-background";

export function PageLayout({
  activePath,

  title,
  description,
  headerAction,
  children,
}: {
  activePath: string;
  eyebrow: string;
  title: string;
  description: string;
  headerAction?: ReactNode;
  children: ReactNode;
}) {
  return (
    <main id="top" className="relative min-h-screen overflow-hidden bg-[#080a0e] text-white">
      <SiteBackground />
      <SiteHeader activePath={activePath} />
      <div className="relative z-10 mx-auto min-h-[100svh] w-full max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pt-24 md:px-10 lg:px-12 xl:px-16">

        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
            <p className="mt-6 max-w-2xl leading-8 text-white/60">{description}</p>
          </div>
          {headerAction && <div className="shrink-0">{headerAction}</div>}
        </div>
        <div className="mt-12">{children}</div>

      </div>
      <SiteFooter />
    </main>
  );
}

export function InfoCards({ items }: { items: { title: string; subtitle: string; detail: string }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <article key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-cyan-300/30">
          <p className="text-sm text-cyan-300">{item.subtitle}</p>
          <h2 className="mt-5 text-xl font-semibold">{item.title}</h2>
          <p className="mt-3 leading-7 text-white/55">{item.detail}</p>
        </article>
      ))}
    </div>
  );
}
