import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ICON_STROKE } from './icons';

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
}

export function DemoModal({ open, onClose }: DemoModalProps) {
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f172a]/50 p-4 backdrop-blur-sm"
      onClick={handleResetAndClose}
    >
      <div
        className="relative w-full max-w-lg rounded-[12px] border border-[#e2e8f0] bg-white p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 rounded-full p-2 text-[#64748b] transition hover:bg-[#f1f5f9] hover:text-[#0f172a]"
        >
          <X className="h-5 w-5" strokeWidth={ICON_STROKE} />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-[#005eb8]" strokeWidth={ICON_STROKE} />
            <h3 className="font-display text-2xl font-bold text-[#0f172a]">
              Request received
            </h3>
            <p className="mt-2 text-[15px] text-[#475569]">
              Our clinical operations team will reach out within one business day to schedule your Carexa walkthrough.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-6 rounded-[8px] bg-[#005eb8] px-7 py-2.5 font-display text-[15px] font-semibold text-white transition hover:bg-[#004b93]"
            >
              Back to homepage
            </button>
          </div>
        ) : (
          <>
            <h3 className="font-display text-2xl font-bold text-[#0f172a]">
              See Carexa in action
            </h3>
            <p className="mt-1.5 text-[15px] text-[#475569]">
              Tell us about your organization and we will tailor a walkthrough for your care teams.
            </p>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[13px] font-medium text-[#0f172a]">
                    Full name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Dr. Jordan Patel"
                    className="w-full rounded-[4px] border border-[#cbd5e1] px-3.5 py-2.5 text-[15px] text-[#0f172a] outline-none transition focus:border-[#005eb8] focus:ring-2 focus:ring-[#005eb8]/15"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[13px] font-medium text-[#0f172a]">
                    Work email
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="jordan@healthsystem.org"
                    className="w-full rounded-[4px] border border-[#cbd5e1] px-3.5 py-2.5 text-[15px] text-[#0f172a] outline-none transition focus:border-[#005eb8] focus:ring-2 focus:ring-[#005eb8]/15"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-[13px] font-medium text-[#0f172a]">
                  Organization
                </label>
                <input
                  required
                  type="text"
                  placeholder="Harborview Health Network"
                  className="w-full rounded-[4px] border border-[#cbd5e1] px-3.5 py-2.5 text-[15px] text-[#0f172a] outline-none transition focus:border-[#005eb8] focus:ring-2 focus:ring-[#005eb8]/15"
                />
              </div>
              <div>
                <label className="mb-1 block text-[13px] font-medium text-[#0f172a]">
                  Primary focus
                </label>
                <select className="w-full rounded-[4px] border border-[#cbd5e1] bg-white px-3.5 py-2.5 text-[15px] text-[#0f172a] outline-none transition focus:border-[#005eb8] focus:ring-2 focus:ring-[#005eb8]/15">
                  <option>Remote Patient Monitoring (RPM)</option>
                  <option>Chronic Care Management (CCM)</option>
                  <option>Post-Discharge &amp; Transitional Care</option>
                  <option>Enterprise Health System Rollout</option>
                </select>
              </div>
              <button
                type="submit"
                className="mt-2 w-full rounded-[8px] bg-[#005eb8] px-6 py-3 font-display text-[15px] font-semibold text-white transition hover:bg-[#004b93]"
              >
                Request demo
              </button>
              <Link
                to="/book-demo"
                onClick={handleResetAndClose}
                className="inline-flex w-full items-center justify-center gap-1.5 pt-1 text-[13px] font-semibold text-[#005eb8] hover:underline"
              >
                <span>Open full scheduling page</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={ICON_STROKE} />
              </Link>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
