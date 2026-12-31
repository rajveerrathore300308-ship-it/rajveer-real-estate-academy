import { FormEvent, useState } from 'react';
import { CheckCircle2, Download, FileSpreadsheet, X } from 'lucide-react';
import { OWNER_NAME } from '../data/academyContent';
import { escapeCsvCell, validateLeadForm } from '../utils/propertyMath';
import { LeadInquiry } from '../utils/storage';

interface ConsultationFooterProps {
  leads: LeadInquiry[];
  onAddLead: (lead: LeadInquiry) => void;
}

export function ConsultationFooter({
  leads,
  onAddLead,
}: ConsultationFooterProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('');
  const [budgetRange, setBudgetRange] = useState('Not specified yet');
  const [goal, setGoal] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedLead, setSubmittedLead] = useState<LeadInquiry | null>(null);
  const [showVault, setShowVault] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateLeadForm({ fullName, email, phone, role });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const entry: LeadInquiry = {
      id: `lead-${Date.now()}`,
      submittedAt: new Date().toLocaleString(),
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      role,
      budgetRange,
      goal: goal.trim() || 'General advisory & property guidance',
    };
    onAddLead(entry);
    setSubmittedLead(entry);
    setFullName('');
    setEmail('');
    setPhone('');
    setRole('');
    setGoal('');
  };

  const handleExportCsv = () => {
    const header = [
      'Date',
      'Full Name',
      'Email',
      'Phone',
      'Profile',
      'Budget Range',
      'Goals',
    ];
    const rows = leads.map((l) => [
      l.submittedAt,
      l.fullName,
      l.email,
      l.phone,
      l.role,
      l.budgetRange,
      l.goal,
    ]);
    const csvContent = [header, ...rows]
      .map((row) => row.map((cell) => escapeCsvCell(cell)).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `rajveer-rathore-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <section
        id="consultation"
        className="relative z-30 border-b border-slate-200 bg-slate-900 py-16 text-white lg:py-24 rr-watermark-dark"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-emerald-300">
                05. Client Acquisition &amp; Advisory
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Request a property strategy consultation
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Evaluating a residential purchase, commercial yield asset, or land
                development site? Share your requirements to schedule a structured deal
                review and receive our private due diligence brief.
              </p>

              <div className="mt-8 space-y-4 border-t border-white/15 pt-6 text-sm text-slate-300">
                <p>
                  <strong className="font-semibold text-white">Direct Ownership:</strong>{' '}
                  All guides, market calculators, and quiz frameworks on this site belong
                  exclusively to <strong className="text-white">{OWNER_NAME}</strong>.
                </p>
                <p>
                  <strong className="font-semibold text-white">What you receive:</strong>{' '}
                  Deal risk screening, micro-market comparison notes, and conservative
                  cash-flow feedback before you sign any agreement.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowVault(true)}
                className="mt-8 inline-flex items-center gap-2 rounded-md border border-white/25 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
              >
                <FileSpreadsheet className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                View Saved Inquiries ({leads.length})
              </button>
            </div>

            <div className="rounded-lg border border-white/15 bg-white p-6 text-slate-900 lg:col-span-7 lg:p-8">
              {submittedLead ? (
                <div data-testid="lead-confirmation" className="py-6 text-center">
                  <CheckCircle2
                    className="mx-auto h-11 w-11 text-emerald-800"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 font-display text-2xl font-semibold text-slate-900">
                    Inquiry received
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                    Thank you, <strong>{submittedLead.fullName}</strong>. Your request has
                    been recorded for <strong>{OWNER_NAME}</strong>. You can export all
                    saved leads from the inquiries panel at any time.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedLead(null)}
                    className="mt-6 rounded-md bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="lead-name"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Full Name *
                      </label>
                      <input
                        id="lead-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g., Arjun Mehta"
                        className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs font-medium text-red-700">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lead-email"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Email Address *
                      </label>
                      <input
                        id="lead-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="lead-phone"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="lead-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lead-role"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Primary Goal *
                      </label>
                      <select
                        id="lead-role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                      >
                        <option value="">Select your profile...</option>
                        <option value="First-time buyer">First-time buyer</option>
                        <option value="Rental income investor">
                          Rental income investor
                        </option>
                        <option value="Property developer">Property developer</option>
                        <option value="Land / plot acquisition">
                          Land / plot acquisition
                        </option>
                      </select>
                      {errors.role && (
                        <p className="mt-1 text-xs font-medium text-red-700">
                          {errors.role}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="lead-budget"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Estimated Capital Range
                    </label>
                    <select
                      id="lead-budget"
                      value={budgetRange}
                      onChange={(e) => setBudgetRange(e.target.value)}
                      className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                    >
                      <option value="Not specified yet">Not specified yet</option>
                      <option value="Under ₹50L / $100K">Under ₹50L / $100K</option>
                      <option value="₹50L – ₹2Cr / $100K – $400K">
                        ₹50L – ₹2Cr / $100K – $400K
                      </option>
                      <option value="₹2Cr – ₹5Cr / $400K – $1M">
                        ₹2Cr – ₹5Cr / $400K – $1M
                      </option>
                      <option value="Above ₹5Cr / $1M+">Above ₹5Cr / $1M+</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="lead-goal"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Property Question or Deal Notes (Optional)
                    </label>
                    <textarea
                      id="lead-goal"
                      rows={3}
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      placeholder="City/micro-market, property type, or key risk questions..."
                      className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-md bg-emerald-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
                  >
                    Submit Consultation Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-30 bg-white py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="max-w-2xl">
            <p className="font-display text-lg font-semibold text-slate-900">
              {OWNER_NAME}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              © {new Date().getFullYear()} {OWNER_NAME}. All educational content,
              calculators, quiz assessments, and assets are reserved for client acquisition
              and advisory. Educational estimates only; consult licensed legal and tax
              professionals before signing deeds.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600 shrink-0 md:flex-nowrap">
            <a href="#foundations" className="whitespace-nowrap hover:text-emerald-900">
              Foundations
            </a>
            <a href="#guides" className="whitespace-nowrap hover:text-emerald-900">
              Guides
            </a>
            <a href="#market-tools" className="whitespace-nowrap hover:text-emerald-900">
              Market Tools
            </a>
            <a href="#quizzes" className="whitespace-nowrap hover:text-emerald-900">
              Quizzes
            </a>
          </div>
        </div>
      </footer>

      {/* Owner Leads Vault Modal */}
      {showVault && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="vault-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
        >
          <div className="max-h-[85vh] w-full max-w-3xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <h3 id="vault-title" className="font-display text-xl font-semibold text-slate-900">
                  Saved Inquiries — {OWNER_NAME}
                </h3>
                <p className="text-xs text-slate-500">
                  Stored locally in this browser. Export to CSV for CRM follow-up.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close inquiries panel"
                onClick={() => setShowVault(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-6">
              {leads.length === 0 ? (
                <p className="py-10 text-center text-sm text-slate-500">
                  No consultation requests submitted yet. Submit the form to test lead
                  capture.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="pb-2 font-medium">Name</th>
                        <th className="pb-2 font-medium">Contact</th>
                        <th className="pb-2 font-medium">Profile</th>
                        <th className="pb-2 font-medium">Budget</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {leads.map((lead) => (
                        <tr key={lead.id}>
                          <td className="py-3 font-medium text-slate-900">
                            {lead.fullName}
                            <span className="block text-[11px] text-slate-400">
                              {lead.submittedAt}
                            </span>
                          </td>
                          <td className="py-3 text-slate-700">
                            {lead.email}
                            <span className="block font-mono text-[11px] text-slate-500">
                              {lead.phone}
                            </span>
                          </td>
                          <td className="py-3 text-slate-700">{lead.role}</td>
                          <td className="py-3 text-slate-700">{lead.budgetRange}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
              <button
                type="button"
                onClick={handleExportCsv}
                disabled={leads.length === 0}
                className="inline-flex items-center gap-1.5 rounded-md bg-emerald-900 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download CSV
              </button>
              <button
                type="button"
                onClick={() => setShowVault(false)}
                className="rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
