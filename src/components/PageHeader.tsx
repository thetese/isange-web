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
    <section className="border-b border-line bg-ink text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-white/60"
        >
          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;
            return (
              <React.Fragment key={crumb.label}>
                {index > 0 ? <ChevronRight className="h-3.5 w-3.5 text-white/35" /> : null}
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

        <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl font-bold leading-[1.05] tracking-[-0.025em] text-white sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            {description ? (
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                {description}
              </p>
            ) : null}
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
      </div>
    </section>
  );
}
