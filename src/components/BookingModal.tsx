import { useEffect } from 'react';
import { X } from 'lucide-react';
import { Web3Form } from './Web3Form';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

export function BookingModal({ open, onClose }: BookingModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="absolute inset-0 bg-[#12233D]/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[16px] bg-white p-6 sm:p-8 shadow-soft-lg">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h2
              id="booking-modal-title"
              className="text-[24px] font-semibold tracking-tight text-[#12233D]"
            >
              Book a private visit
            </h2>
            <p className="text-[14px] text-[#465A75]">
              Pick a convenient day and our advisor will confirm the viewing schedule.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close booking dialog"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF4F9] text-[#12233D] transition-colors hover:bg-[#DCE7F2]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <Web3Form
          variant="visit"
          subject="New private visit request — Northlane Realty"
          submitLabel="Request visit"
          compact
        />
      </div>
    </div>
  );
}
