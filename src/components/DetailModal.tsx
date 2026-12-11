import { useRef } from 'react';
import { MapPin, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { STUDIO_PROFILE } from '../data/studioContent';
import { RollButton } from './RollButton';
import { useDialogAccessibility } from './ui/dialog';

interface DetailModalProps {
  studioOpen: boolean;
  onClose: () => void;
  onStartSimilarProject: (serviceValue: string) => void;
}

export function DetailModal({
  studioOpen,
  onClose,
  onStartSimilarProject,
}: DetailModalProps) {
  const modalRef = useRef<HTMLDivElement | null>(null);

  useDialogAccessibility({
    open: studioOpen,
    containerRef: modalRef,
    onClose,
    backgroundSelectors: ['#top-header-bar', '#main-content', 'footer'],
  });

  return (
    <AnimatePresence>
      {studioOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="studio-modal-heading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080D20]/65 p-4 sm:p-6 backdrop-blur-sm"
        >
          <motion.div
            ref={modalRef}
            tabIndex={-1}
            initial={{ opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.99 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[90vh] w-full max-w-[820px] overflow-y-auto rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-9 focus:outline-none"
            style={{ boxShadow: 'var(--shadow-card)' }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close studio details modal"
              className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div>
              <div className="flex items-center gap-2 text-[0.8125rem] font-medium text-[var(--muted)] pr-12">
                <span className="font-semibold text-[var(--accent-text)]">WebVibe Creative PH</span>
                <span aria-hidden="true">·</span>
                <span>{STUDIO_PROFILE.founded}</span>
              </div>

              <h3
                id="studio-modal-heading"
                className="mt-3 text-[1.85rem] sm:text-[2.25rem] font-bold tracking-[-0.035em] text-[var(--ink)]"
              >
                Senior craft without agency overhead.
              </h3>

              <p className="mt-3 max-w-[62ch] text-[1rem] leading-[1.68] text-[var(--muted)]">
                {STUDIO_PROFILE.philosophy}
              </p>

              <div className="mt-5 inline-flex items-center gap-2 text-[0.875rem] font-medium text-[var(--ink)]">
                <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>{STUDIO_PROFILE.location}</span>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {STUDIO_PROFILE.principles.map((principle) => (
                  <div
                    key={principle.title}
                    className="rounded-[18px] border border-[var(--border)] bg-[var(--bg)] p-5"
                  >
                    <h4 className="text-[1rem] font-bold text-[var(--ink)]">
                      {principle.title}
                    </h4>
                    <p className="mt-1.5 text-[0.875rem] leading-[1.6] text-[var(--muted)]">
                      {principle.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6">
                <span className="text-[0.875rem] text-[var(--muted)]">
                  Direct 1-on-1 discovery calls · Worldwide remote
                </span>
                <RollButton
                  label="Book a discovery chat"
                  variant="primary"
                  size="md"
                  onClick={() => onStartSimilarProject('Website Design & Build')}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
