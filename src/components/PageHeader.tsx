import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  breadcrumbs: Breadcrumb[];
  title: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
}

export function PageHeader({ breadcrumbs, title, description, action }: PageHeaderProps) {
  return (
    <section className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="relative mx-auto max-w-[96rem] overflow-hidden rounded-[2rem] bg-ink text-white">
        {/* Atmosphere */}
        <div className="pointer-events-none absolute inset-0 bg-grid-light" />
        <div className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full bg-brand/35 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-40 left-1/4 h-[360px] w-[360px] rounded-full bg-graphite/70 blur-[110px]" />

        <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <nav
            aria-label="Breadcrumb"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-full bg-white/5 px-3.5 py-1.5 text-xs text-white/60 ring-1 ring-white/10 backdrop-blur"
          >
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <React.Fragment key={crumb.label}>
                  {index > 0 ? <ChevronRight className="h-3.5 w-3.5 text-white/30" /> : null}
                  {crumb.href && !isLast ? (
                    <Link href={crumb.href} className="transition-colors hover:text-white">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className={isLast ? "font-semibold text-white" : ""}>{crumb.label}</span>
                  )}
                </React.Fragment>
              );
            })}
          </nav>

          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl animate-fade-up">
              <h1 className="font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.03em] font-wide sm:text-5xl lg:text-6xl">
                {title}
              </h1>
              {description ? (
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
                  {description}
                </p>
              ) : null}
            </div>
            {action ? <div className="shrink-0">{action}</div> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
