import { useState } from 'react';
import type { CaseStudy } from '../data/studioContent';

function TaskScriptArtwork({ zoomOnGroupHover }: { zoomOnGroupHover: boolean }) {
  return (
    <div
      role="img"
      aria-label="TaskScript centralized AI prompt and SOP workflow repository interface preview"
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[var(--surface-subtle)] p-6 sm:p-8 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        zoomOnGroupHover ? 'group-hover:scale-[1.03]' : ''
      }`}
    >
      <div
        className="w-full max-w-[460px] rounded-[18px] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5"
        style={{ boxShadow: 'var(--shadow-card)' }}
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
          <div>
            <p className="font-['Plus_Jakarta_Sans'] text-[0.875rem] font-bold text-[var(--ink)]">
              TaskScript Prompt Library
            </p>
            <p className="text-[0.75rem] text-[var(--muted)]">
              Department SOPs · 1-Click Copy
            </p>
          </div>
          <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 text-[0.725rem] font-semibold text-[var(--accent)]">
            Standardized
          </span>
        </div>

        <div className="mt-3.5 space-y-2.5">
          {[
            { dept: 'Operations', title: 'Weekly Client KPI Digest SOP', tag: 'Copy Prompt' },
            { dept: 'Executive Admin', title: 'Inbox Triage & Priority Summary', tag: 'Copy Prompt' },
            { dept: 'Project Delivery', title: 'Sprint Handoff & QA Checklist', tag: 'Copy Prompt' },
          ].map((row, idx) => (
            <div
              key={row.title}
              className={`flex items-center justify-between gap-3 rounded-[12px] border px-3.5 py-2.5 ${
                idx === 0
                  ? 'border-[var(--accent)]/45 bg-[var(--accent-soft)]/50'
                  : 'border-[var(--border)] bg-[var(--bg)]'
              }`}
            >
              <div className="min-w-0">
                <p className="text-[0.6875rem] font-semibold text-[var(--accent)]">
                  {row.dept}
                </p>
                <p className="truncate text-[0.8125rem] font-semibold text-[var(--ink)]">
                  {row.title}
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[0.6875rem] font-semibold text-[var(--ink)]">
                {row.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TaskPulseArtwork({ zoomOnGroupHover }: { zoomOnGroupHover: boolean }) {
  return (
    <div
      role="img"
      aria-label="TaskPulse client health cadence monitor and Gmail draft automation preview"
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[var(--surface-subtle)] p-6 sm:p-8 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        zoomOnGroupHover ? 'group-hover:scale-[1.03]' : ''
      }`}
    >
      <div
        className="w-full max-w-[460px] rounded-[18px] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5"
        style={{ boxShadow: 'var(--shadow-card)' }}
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
          <div>
            <p className="font-['Plus_Jakarta_Sans'] text-[0.875rem] font-bold text-[var(--ink)]">
              Client Touchpoint Cadence
            </p>
            <p className="text-[0.75rem] text-[var(--muted)]">
              Sheets Sync · Gmail Draft Queue
            </p>
          </div>
          <span className="text-[0.75rem] font-semibold tabular-nums text-[var(--accent)]">
            3 Accounts
          </span>
        </div>

        <div className="mt-3.5 space-y-2.5">
          {[
            { account: 'Northstar Advisory', cadence: 'Every 7 days', state: 'On Track', ok: true },
            { account: 'Harbor Logistics', cadence: '9 days elapsed', state: 'Draft Ready', ok: false },
            { account: 'Bramble Studio', cadence: 'Every 14 days', state: 'On Track', ok: true },
          ].map((item) => (
            <div
              key={item.account}
              className="flex items-center justify-between gap-3 rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5"
            >
              <div className="min-w-0">
                <p className="truncate text-[0.8125rem] font-semibold text-[var(--ink)]">
                  {item.account}
                </p>
                <p className="text-[0.7rem] tabular-nums text-[var(--muted)]">{item.cadence}</p>
              </div>
              <span
                className={`shrink-0 rounded-md px-2.5 py-1 text-[0.6875rem] font-semibold ${
                  item.ok
                    ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                    : 'bg-[var(--accent-soft)] text-[var(--accent)]'
                }`}
              >
                {item.state}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectArtwork({
  study,
  zoomOnGroupHover = false,
  priority = false,
  className = '',
}: {
  study: CaseStudy;
  zoomOnGroupHover?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (study.artworkVariant === 'taskscript') {
    return <TaskScriptArtwork zoomOnGroupHover={zoomOnGroupHover} />;
  }

  if (study.artworkVariant === 'taskpulse') {
    return <TaskPulseArtwork zoomOnGroupHover={zoomOnGroupHover} />;
  }

  if (!study.imageSrc || failed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[var(--surface-subtle)] to-[var(--accent-soft)] p-8 text-center ${className}`}
      >
        <span className="font-['Plus_Jakarta_Sans'] text-xl font-bold text-[var(--ink)]">
          {study.title}
        </span>
        <span className="mt-1 text-sm text-[var(--muted)]">{study.category}</span>
      </div>
    );
  }

  return (
    <img
      src={study.imageSrc}
      alt={study.imageAlt}
      width={1200}
      height={896}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${
        zoomOnGroupHover
          ? 'transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]'
          : ''
      } ${className}`}
    />
  );
}
