import { useRef } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { useDialogFocus } from '../hooks.ts';
import { SITE } from '../site.ts';

interface CvModalProps {
  onClose: () => void;
}

/** Modal previewing the CV PDF with download and new-tab fallback actions. */
function CvModal({ onClose }: CvModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useDialogFocus(dialogRef, closeRef, onClose);

  return (
    <div
      ref={dialogRef}
      className="enter fixed inset-0 z-60 flex items-center justify-center bg-black/80 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="CV preview"
      onClick={onClose}
    >
      <div
        className="flex h-[90dvh] w-full max-w-4xl flex-col border border-line-strong bg-surface"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-2.5 sm:px-4 sm:py-3">
          <span className="truncate font-mono text-xs text-mute">
            {SITE.cvFileName}
          </span>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={SITE.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost min-h-11 px-3! py-2! text-xs! sm:min-h-9"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sm:hidden">Open</span>
              <span className="hidden sm:inline">Open PDF in new tab</span>
            </a>
            <a
              href={SITE.cv}
              download={SITE.cvFileName}
              className="btn btn-primary min-h-11 px-3! py-2! text-xs! sm:min-h-9"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Download</span>
            </a>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="grid h-11 w-11 place-items-center border border-line-strong text-mute transition-colors hover:text-ink sm:h-9 sm:w-9"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <object
          data={SITE.cv}
          type="application/pdf"
          className="w-full flex-1 bg-raised"
        >
          <div className="grid h-full place-items-center p-6 text-center">
            <div>
              <p className="text-sm text-mute">
                Your browser can&apos;t preview PDFs inline.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <a
                  href={SITE.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Open PDF in new tab
                </a>
                <a
                  href={SITE.cv}
                  download={SITE.cvFileName}
                  className="btn btn-ghost"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download PDF
                </a>
              </div>
            </div>
          </div>
        </object>
      </div>
    </div>
  );
}

export default CvModal;
