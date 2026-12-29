import { useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { ICON_STROKE } from '../components/icons';

type Step = 1 | 2 | 3 | 4;

const meetingTypes = [
  {
    id: 'intro-call',
    title: 'Intro Call',
    duration: '20 min',
    description: 'Quick alignment on goals, care setting, and fit.',
  },
  {
    id: 'walkthrough',
    title: 'Platform Walkthrough',
    duration: '30 min',
    description: 'Live demo tailored to your clinical workflows.',
  },
  {
    id: 'clinical-ehr',
    title: 'Clinical & EHR Review',
    duration: '45 min',
    description: 'Deep dive on RPM/CCM/PCM, security, and integrations.',
  },
];

const timeSlots = [
  '9:30 AM',
  '10:30 AM',
  '11:30 AM',
  '1:30 PM',
  '2:30 PM',
  '3:30 PM',
  '4:30 PM',
];

const timezones = [
  'ET (Eastern)',
  'CT (Central)',
  'MT (Mountain)',
  'PT (Pacific)',
  'IST (India)',
  'UTC',
];

const stepLabels = [
  { num: 1 as const, label: 'Session' },
  { num: 2 as const, label: 'Date & time' },
  { num: 3 as const, label: 'Details' },
];

function getNextWeekdays(count: number) {
  const days: { key: string; weekday: string; dateNum: string; month: string; full: string }[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);

  while (days.length < count) {
    const day = cursor.getDay();
    if (day !== 0 && day !== 6) {
      days.push({
        key: cursor.toISOString().slice(0, 10),
        weekday: cursor.toLocaleDateString('en-US', { weekday: 'short' }),
        dateNum: cursor.toLocaleDateString('en-US', { day: 'numeric' }),
        month: cursor.toLocaleDateString('en-US', { month: 'short' }),
        full: cursor.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
        }),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export function BookDemoPage() {
  const dates = useMemo(() => getNextWeekdays(6), []);
  const [step, setStep] = useState<Step>(1);
  const [meetingId, setMeetingId] = useState(meetingTypes[1].id);
  const [selectedDateKey, setSelectedDateKey] = useState(dates[0].key);
  const [selectedTime, setSelectedTime] = useState(timeSlots[1]);
  const [timezone, setTimezone] = useState(timezones[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [careSetting, setCareSetting] = useState('Clinics & Outpatient Practices');
  const [notes, setNotes] = useState('');

  const selectedMeeting = meetingTypes.find((m) => m.id === meetingId) ?? meetingTypes[1];
  const selectedDate = dates.find((d) => d.key === selectedDateKey) ?? dates[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStep(4);
  };

  return (
    <div className="min-h-[85svh] bg-[#f8fafc] px-5 pb-20 pt-28 text-[#0f172a] sm:px-8 sm:pb-24 sm:pt-32">
      <div className="mx-auto max-w-[660px]">
        {/* Minimal Centered Header */}
        <div className="text-center">
          <h1 className="font-display text-[36px] font-light leading-[1.08] tracking-[-0.035em] text-[#051d54] sm:text-[46px]">
            Book a <span className="text-[#005eb8]">demo</span>
          </h1>
          <p className="mt-2.5 text-[15px] text-[#64748b]">
            Schedule a call with our team in three quick steps.
          </p>
        </div>

        {/* Clean 3-Step Progress Bar */}
        {step < 4 && (
          <nav
            aria-label="Booking progress"
            className="mx-auto mt-9 flex max-w-[460px] items-center justify-between gap-2"
          >
            {stepLabels.map((item, idx) => {
              const completed = step > item.num;
              const current = step === item.num;
              const canJump = item.num <= step;
              return (
                <div key={item.num} className="flex flex-1 items-center gap-2">
                  <button
                    type="button"
                    disabled={!canJump}
                    onClick={() => canJump && setStep(item.num)}
                    className={`flex items-center gap-2 text-left transition ${
                      canJump ? 'cursor-pointer' : 'cursor-default'
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold transition-colors ${
                        completed
                          ? 'bg-[#005eb8] text-white'
                          : current
                            ? 'bg-[#051d54] text-white'
                            : 'border border-[#cbd5e1] bg-white text-[#94a3b8]'
                      }`}
                    >
                      {completed ? <Check className="h-3.5 w-3.5" strokeWidth={2.5} /> : item.num}
                    </span>
                    <span
                      className={`whitespace-nowrap text-[13px] font-medium ${
                        current
                          ? 'text-[#051d54]'
                          : completed
                            ? 'text-[#005eb8]'
                            : 'text-[#94a3b8]'
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                  {idx < stepLabels.length - 1 && (
                    <span
                      className={`h-px flex-1 transition-colors ${
                        step > item.num ? 'bg-[#005eb8]' : 'bg-[#e2e8f0]'
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </nav>
        )}

        {/* Focused Single-Step Card */}
        <div
          key={step}
          className="animate-panel-enter mt-7 rounded-[12px] border border-[#e2e8f0] bg-white p-6 sm:p-9"
        >
          {/* STEP 1 · Session Type */}
          {step === 1 && (
            <div>
              <h2 className="font-display text-[20px] font-semibold tracking-[-0.015em] text-[#051d54]">
                Choose a session
              </h2>
              <p className="mt-1 text-[14px] text-[#64748b]">
                Select the format that best fits what you&apos;d like to cover.
              </p>

              <div className="mt-6 space-y-3">
                {meetingTypes.map((type) => {
                  const active = type.id === meetingId;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setMeetingId(type.id)}
                      className={`flex w-full items-center justify-between gap-4 rounded-[8px] border p-4 text-left transition-colors sm:p-5 ${
                        active
                          ? 'border-[#005eb8] bg-[#f4f8ff]'
                          : 'border-[#e2e8f0] bg-white hover:border-[#94a3b8]'
                      }`}
                    >
                      <div>
                        <p className="font-display text-[16px] font-semibold text-[#051d54]">
                          {type.title}
                        </p>
                        <p className="mt-1 text-[13.5px] text-[#64748b]">
                          {type.description}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-[4px] px-2.5 py-1 font-mono text-[11px] font-semibold ${
                          active
                            ? 'bg-[#005eb8] text-white'
                            : 'bg-[#f1f5f9] text-[#475569]'
                        }`}
                      >
                        {type.duration}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="group inline-flex h-[44px] items-center justify-center gap-2 rounded-[8px] bg-[#005eb8] px-7 font-display text-[14px] font-semibold text-white transition hover:bg-[#004b93]"
                >
                  <span>Continue</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={ICON_STROKE} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2 · Date & Time */}
          {step === 2 && (
            <div>
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-display text-[20px] font-semibold tracking-[-0.015em] text-[#051d54]">
                    Pick a date &amp; time
                  </h2>
                  <p className="mt-1 text-[14px] text-[#64748b]">
                    {selectedMeeting.title} · {selectedMeeting.duration}
                  </p>
                </div>
                <select
                  aria-label="Timezone"
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-fit rounded-[4px] border border-[#cbd5e1] bg-white px-3 py-1.5 text-[13px] text-[#334155] outline-none focus:border-[#005eb8]"
                >
                  {timezones.map((tz) => (
                    <option key={tz}>{tz}</option>
                  ))}
                </select>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                {dates.map((d) => {
                  const active = d.key === selectedDateKey;
                  return (
                    <button
                      key={d.key}
                      type="button"
                      onClick={() => setSelectedDateKey(d.key)}
                      className={`flex flex-col items-center rounded-[8px] border px-2.5 py-3 transition-colors ${
                        active
                          ? 'border-[#005eb8] bg-[#005eb8] text-white'
                          : 'border-[#e2e8f0] bg-[#f8fafc] text-[#051d54] hover:border-[#005eb8]'
                      }`}
                    >
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.08em] ${
                          active ? 'text-white/80' : 'text-[#64748b]'
                        }`}
                      >
                        {d.weekday}
                      </span>
                      <span className="mt-1 font-display text-[18px] font-semibold leading-none">
                        {d.dateNum}
                      </span>
                      <span
                        className={`mt-1 text-[11px] ${
                          active ? 'text-white/85' : 'text-[#64748b]'
                        }`}
                      >
                        {d.month}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {timeSlots.map((slot) => {
                  const active = slot === selectedTime;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`rounded-[8px] border px-3 py-2.5 font-mono text-[12.5px] font-medium transition-colors ${
                        active
                          ? 'border-[#005eb8] bg-[#eff6ff] text-[#005eb8]'
                          : 'border-[#e2e8f0] bg-white text-[#334155] hover:border-[#005eb8] hover:text-[#005eb8]'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#f1f5f9] pt-6">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex h-[44px] items-center gap-1.5 rounded-[8px] border border-[#e2e8f0] px-5 font-display text-[14px] font-semibold text-[#475569] transition hover:border-[#cbd5e1] hover:text-[#051d54]"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={ICON_STROKE} />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="group inline-flex h-[44px] items-center justify-center gap-2 rounded-[8px] bg-[#005eb8] px-7 font-display text-[14px] font-semibold text-white transition hover:bg-[#004b93]"
                >
                  <span>Continue</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={ICON_STROKE} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 · Details */}
          {step === 3 && (
            <form onSubmit={handleSubmit}>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[8px] border border-[#dbeafe] bg-[#f4f8ff] px-4 py-3 text-[13px] text-[#051d54]">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Clock className="h-3.5 w-3.5 text-[#005eb8]" strokeWidth={ICON_STROKE} />
                    {selectedMeeting.title} ({selectedMeeting.duration})
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#334155]">
                    <Calendar className="h-3.5 w-3.5 text-[#005eb8]" strokeWidth={ICON_STROKE} />
                    {selectedDate.weekday}, {selectedDate.month} {selectedDate.dateNum} · {selectedTime}{' '}
                    {timezone}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="font-semibold text-[#005eb8] hover:underline"
                >
                  Edit
                </button>
              </div>

              <div className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-[#051d54]">
                      Full name *
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Dr. Jordan Patel"
                      className="w-full rounded-[4px] border border-[#cbd5e1] px-3.5 py-2.5 text-[14.5px] text-[#0f172a] outline-none transition focus:border-[#005eb8]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-[#051d54]">
                      Work email *
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jordan@healthsystem.org"
                      className="w-full rounded-[4px] border border-[#cbd5e1] px-3.5 py-2.5 text-[14.5px] text-[#0f172a] outline-none transition focus:border-[#005eb8]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-[#051d54]">
                      Organization *
                    </label>
                    <input
                      required
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Harborview Health Network"
                      className="w-full rounded-[4px] border border-[#cbd5e1] px-3.5 py-2.5 text-[14.5px] text-[#0f172a] outline-none transition focus:border-[#005eb8]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-[#051d54]">
                      Care setting
                    </label>
                    <select
                      value={careSetting}
                      onChange={(e) => setCareSetting(e.target.value)}
                      className="w-full rounded-[4px] border border-[#cbd5e1] bg-white px-3.5 py-2.5 text-[14.5px] text-[#0f172a] outline-none transition focus:border-[#005eb8]"
                    >
                      <option>Clinics &amp; Outpatient Practices</option>
                      <option>Enterprise Health System</option>
                      <option>Post-Acute &amp; Residential Facility</option>
                      <option>Population Health / ACO</option>
                      <option>Distributed / Virtual Clinic</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-[13px] font-semibold text-[#051d54]">
                    Notes <span className="font-normal text-[#94a3b8]">(optional)</span>
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Current EHR or key topics..."
                    className="w-full rounded-[4px] border border-[#cbd5e1] px-3.5 py-2.5 text-[14.5px] text-[#0f172a] outline-none transition focus:border-[#005eb8]"
                  />
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#f1f5f9] pt-6">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex h-[44px] items-center gap-1.5 rounded-[8px] border border-[#e2e8f0] px-5 font-display text-[14px] font-semibold text-[#475569] transition hover:border-[#cbd5e1] hover:text-[#051d54]"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={ICON_STROKE} />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  className="group inline-flex h-[44px] items-center justify-center gap-2 rounded-[8px] bg-[#005eb8] px-7 font-display text-[14px] font-semibold text-white transition hover:bg-[#004b93]"
                >
                  <span>Confirm booking</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={ICON_STROKE} />
                </button>
              </div>
            </form>
          )}

          {/* STEP 4 · Confirmation */}
          {step === 4 && (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-11 w-11 text-[#005eb8]" strokeWidth={ICON_STROKE} />
              <h2 className="mt-4 font-display text-[26px] font-light tracking-[-0.025em] text-[#051d54]">
                You&apos;re booked{name ? `, ${name}` : ''}
              </h2>
              <p className="mx-auto mt-2.5 max-w-[420px] text-[15px] leading-[1.6] text-[#475569]">
                <strong className="font-semibold text-[#051d54]">
                  {selectedMeeting.title} ({selectedMeeting.duration})
                </strong>{' '}
                on {selectedDate.full} at {selectedTime} ({timezone}). Confirmation will be sent to{' '}
                <span className="font-medium text-[#005eb8]">{email}</span>.
              </p>

              <p className="mx-auto mt-5 max-w-[400px] rounded-[4px] border border-[#e2e8f0] bg-[#f8fafc] px-4 py-2 text-[12px] text-[#64748b]">
                Front-end preview — connect Calendly, Cal.com, or HubSpot for live invites.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex h-[44px] items-center justify-center rounded-[8px] border border-[#cbd5e1] px-6 font-display text-[14px] font-semibold text-[#051d54] transition hover:border-[#005eb8] hover:text-[#005eb8]"
                >
                  Change time
                </button>
                <Link
                  to="/"
                  className="inline-flex h-[44px] items-center justify-center rounded-[8px] bg-[#005eb8] px-7 font-display text-[14px] font-semibold text-white transition hover:bg-[#004b93]"
                >
                  Back to home
                </Link>
              </div>
            </div>
          )}
        </div>

        <p className="mt-5 text-center text-[12.5px] text-[#64748b]">
          No commitment · Security &amp; BAA details available on request.
        </p>
      </div>
    </div>
  );
}
