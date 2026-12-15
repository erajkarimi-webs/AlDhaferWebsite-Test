import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { PageRoute } from '../data/companyData';
import {
  buildProposalPlainText,
  CORPORATE_INQUIRY_EMAIL,
  createProposalReference,
  ProposalRequestInput,
  ServiceDivision,
  SubmittedProposal,
  submitProposalToWeb3Forms,
  validateProposalRequest,
} from '../utils/inquiryLogic';

interface ContactPageProps {
  onBackHome: () => void;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onBackHome, onNavigate }) => {
  const [form, setForm] = useState<ProposalRequestInput>({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    division: 'tank-calibration',
    location: 'Muscat, Oman',
    scopeSummary: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ProposalRequestInput, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    proposal: SubmittedProposal;
    serverMessage: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const resetForm = () => {
    setForm({
      fullName: '',
      organization: '',
      email: '',
      phone: '',
      division: 'tank-calibration',
      location: 'Muscat, Oman',
      scopeSummary: '',
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateProposalRequest(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmitError(null);
      return;
    }

    const referenceId = createProposalReference(form.division);
    const snapshot: SubmittedProposal = {
      referenceId,
      submittedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      input: { ...form },
    };

    setErrors({});
    setSubmitError(null);
    setCopied(false);
    setIsSubmitting(true);

    try {
      const result = await submitProposalToWeb3Forms(form, referenceId);
      if (!result.success) {
        setSubmitError(result.message);
        return;
      }

      resetForm();
      setSubmitted({
        proposal: snapshot,
        serverMessage: result.message,
      });
    } catch {
      setSubmitError(
        `Network error while sending your proposal request. Please email ${CORPORATE_INQUIRY_EMAIL} or call +968-91175743.`,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyDetails = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard?.writeText(buildProposalPlainText(submitted.proposal));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#F1F5F9]/55 border-b border-[#E2E8F0] py-14 lg:py-20 relative overflow-hidden">
        <div className="relative max-w-[1340px] mx-auto px-6 lg:px-10">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1E5A96] hover:text-[#154372] mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Overview
          </button>

          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
              <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#B8292F]" />
              Muscat Headquarters · Technical Proposal &amp; Direct Inquiry
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#1F2933] text-balance">
              Contact Al-Dhafer International
            </h1>
            <p className="mt-4 text-base text-[#4B5563] leading-relaxed">
              Reach our Muscat engineering desk for 3D laser tank calibration, ATG audits, water
              resources studies, technical training, or industrial and petrochemical supply across
              Oman and the GCC.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Form & Muscat HQ Details */}
      <section className="py-14 lg:py-20 bg-transparent">
        <div className="max-w-[1340px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Full Technical Inquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8 lg:p-10">
            <div className="pb-5 border-b border-[#E2E8F0]">
              <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#1E5A96] font-semibold">
                Direct Engineering Submission
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#1F2933]">
                Submit Technical Proposal or General Inquiry
              </h2>
            </div>

            {submitted ? (
              <div className="pt-6 space-y-5" role="status" aria-live="polite">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#1E5A96] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#1F2933]">
                      Proposal Request Sent
                    </h3>
                    <p className="mt-1 text-sm text-[#4B5563] leading-relaxed">
                      {submitted.serverMessage} Our Muscat team will respond to{' '}
                      <strong className="text-[#1F2933]">{submitted.proposal.input.email}</strong>{' '}
                      within one business day.
                    </p>
                  </div>
                </div>

                <dl className="p-4 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-xs text-[#4B5563]">Reference ID</dt>
                    <dd className="font-[family-name:var(--font-mono)] font-semibold text-[#1F2933] tabular-nums">
                      {submitted.proposal.referenceId}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4B5563]">Delivered To</dt>
                    <dd className="font-semibold text-[#1F2933]">{CORPORATE_INQUIRY_EMAIL}</dd>
                  </div>
                </dl>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyDetails}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#1F2933] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-md transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#1E5A96]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        Copy Details
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1E5A96] hover:bg-[#154372] rounded-md transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="pt-6 space-y-5">
                <input type="hidden" name="formType" value="proposal" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-fullname"
                      className="block text-xs font-semibold text-[#1F2933] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-fullname"
                      name="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Eng. Tariq Al-Balushi"
                      className="w-full px-3.5 py-2.5 text-sm text-[#1F2933] border border-[#E2E8F0] rounded-md focus:outline-none focus:border-[#1E5A96]"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-[#B8292F]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-xs font-semibold text-[#1F2933] mb-1.5"
                    >
                      Company / Authority *
                    </label>
                    <input
                      id="contact-org"
                      name="organization"
                      type="text"
                      value={form.organization}
                      onChange={(e) => setForm({ ...form, organization: e.target.value })}
                      placeholder="Oman Oil / Al Maha / Shell Oman / Ministry"
                      className="w-full px-3.5 py-2.5 text-sm text-[#1F2933] border border-[#E2E8F0] rounded-md focus:outline-none focus:border-[#1E5A96]"
                    />
                    {errors.organization && (
                      <p className="mt-1 text-xs text-[#B8292F]">{errors.organization}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#1F2933] mb-1.5"
                    >
                      Corporate Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@company.om"
                      className="w-full px-3.5 py-2.5 text-sm text-[#1F2933] border border-[#E2E8F0] rounded-md focus:outline-none focus:border-[#1E5A96]"
                    />
                    {errors.email && <p className="mt-1 text-xs text-[#B8292F]">{errors.email}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#1F2933] mb-1.5"
                    >
                      Direct Phone (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+968 9XXX XXXX"
                      className="w-full px-3.5 py-2.5 text-sm text-[#1F2933] border border-[#E2E8F0] rounded-md focus:outline-none focus:border-[#1E5A96]"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-[#B8292F]">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-division"
                      className="block text-xs font-semibold text-[#1F2933] mb-1.5"
                    >
                      Service Division *
                    </label>
                    <select
                      id="contact-division"
                      name="division"
                      value={form.division}
                      onChange={(e) =>
                        setForm({ ...form, division: e.target.value as ServiceDivision })
                      }
                      className="w-full px-3.5 py-2.5 text-sm text-[#1F2933] border border-[#E2E8F0] rounded-md bg-white focus:outline-none focus:border-[#1E5A96]"
                    >
                      <option value="tank-calibration">Tank Calibration &amp; ATG</option>
                      <option value="civil-water">Civil &amp; Water Engineering</option>
                      <option value="advisory-training">Feasibility &amp; Training</option>
                      <option value="industrial-trading">Industrial Trading</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-location"
                      className="block text-xs font-semibold text-[#1F2933] mb-1.5"
                    >
                      Project Location
                    </label>
                    <input
                      id="contact-location"
                      name="location"
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="Muscat / Sohar / Nizwa / GCC"
                      className="w-full px-3.5 py-2.5 text-sm text-[#1F2933] border border-[#E2E8F0] rounded-md focus:outline-none focus:border-[#1E5A96]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-scope"
                    className="block text-xs font-semibold text-[#1F2933] mb-1.5"
                  >
                    Technical Scope &amp; Tank / Site Details *
                  </label>
                  <textarea
                    id="contact-scope"
                    name="scopeSummary"
                    rows={4}
                    value={form.scopeSummary}
                    onChange={(e) => setForm({ ...form, scopeSummary: e.target.value })}
                    placeholder="Example: 3D laser calibration for 4x 50,000L underground fuel tanks and ATG reconciliation audit."
                    className="w-full px-3.5 py-2.5 text-sm text-[#1F2933] border border-[#E2E8F0] rounded-md focus:outline-none focus:border-[#1E5A96]"
                  />
                  {errors.scopeSummary && (
                    <p className="mt-1 text-xs text-[#B8292F]">{errors.scopeSummary}</p>
                  )}
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3 rounded-md bg-[#F8FAFC] border border-[#B8292F]/30 text-xs text-[#B8292F]"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0]">
                  <span className="text-xs text-[#4B5563]">
                    Delivered directly to {CORPORATE_INQUIRY_EMAIL}
                  </span>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1E5A96] hover:bg-[#154372] disabled:opacity-60 disabled:cursor-not-allowed rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        Sending Request...
                      </>
                    ) : (
                      <>
                        Submit Proposal Request
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Muscat Office Details & Helpful Navigation */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#1E5A96] font-semibold">
                    Office Information
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-[#1F2933]">
                    Muscat Headquarters
                  </h3>
                </div>
                <ShieldCheck className="w-5 h-5 text-[#1E5A96]" aria-hidden="true" />
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#B8292F] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1F2933]">Headquarters Address</p>
                    <p className="text-[#4B5563] leading-relaxed">
                      Al Hail North St., Seeb, Muscat, Sultanate of Oman (Postal Code 121)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#1E5A96] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1F2933]">Corporate Email</p>
                    <a
                      href={`mailto:${CORPORATE_INQUIRY_EMAIL}`}
                      className="text-[#1E5A96] hover:text-[#154372] hover:underline font-medium"
                    >
                      {CORPORATE_INQUIRY_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#1E5A96] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1F2933]">Direct Desk Phone</p>
                    <a
                      href="tel:+96891175743"
                      className="text-[#1F2933] hover:text-[#1E5A96] hover:underline font-medium tabular-nums"
                    >
                      +968-91175743
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#1E5A96] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1F2933]">Operating Hours</p>
                    <p className="text-[#4B5563]">Sunday – Thursday, 9:00 AM – 5:00 PM GST</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-7 space-y-4">
              <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#1F2933]">
                Technical Reference Pages
              </h3>
              <div className="space-y-2.5 text-sm">
                <button
                  type="button"
                  onClick={() => onNavigate('tank-calibration', '3d-laser-scanning')}
                  className="w-full flex items-center justify-between px-4 py-2.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#1E5A96] text-[#1F2933] hover:text-[#1E5A96] transition-colors cursor-pointer"
                >
                  <span>DOVER FS 3DLS Tank Calibration &amp; Interactive Demo</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('digital-tools')}
                  className="w-full flex items-center justify-between px-4 py-2.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#1E5A96] text-[#1F2933] hover:text-[#1E5A96] transition-colors cursor-pointer"
                >
                  <span>AI Digital Twins &amp; Engineering Software</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about', 'technical-faq')}
                  className="w-full flex items-center justify-between px-4 py-2.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#1E5A96] text-[#1F2933] hover:text-[#1E5A96] transition-colors cursor-pointer"
                >
                  <span>Compliance Standards &amp; Technical FAQs</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
