import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { PROPERTY_TYPES } from '../data/properties';
import {
  submitToWeb3Forms,
  validateLeadForm,
  type FormErrors,
  type FormValues,
} from '../utils/validation';

export type Web3FormVariant = 'visit' | 'enquiry' | 'valuation' | 'contact';

interface Web3FormProps {
  variant: Web3FormVariant;
  subject: string;
  submitLabel: string;
  propertyTitle?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  phone: '',
  message: '',
  preferredDate: '',
  propertyLocation: '',
  propertyType: 'Apartment',
  expectedPrice: '',
  botcheck: '',
};

export function Web3Form({
  variant,
  subject,
  submitLabel,
  propertyTitle,
  compact = false,
  onSuccess,
}: Web3FormProps) {
  const [values, setValues] = useState<FormValues>({
    ...INITIAL_VALUES,
    propertyTitle,
    message:
      variant === 'enquiry' && propertyTitle
        ? `I would like to arrange a viewing and learn more about ${propertyTitle}.`
        : '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const updateField = (key: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (status === 'error') {
      setStatus('idle');
      setServerMessage('');
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    const nextErrors = validateLeadForm(values, {
      requireMessage: variant === 'contact',
      requireLocation: variant === 'valuation',
    });

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setStatus('submitting');
    setServerMessage('');

    const result = await submitToWeb3Forms(subject, values, {
      form_type: variant,
      ...(propertyTitle ? { property_title: propertyTitle } : {}),
    });

    if (result.ok) {
      setStatus('success');
      setServerMessage(result.message);
      setValues({ ...INITIAL_VALUES, propertyTitle });
      onSuccess?.();
    } else {
      setStatus('error');
      setServerMessage(result.message);
    }
  };

  const idPrefix = `${variant}-${propertyTitle ? propertyTitle.slice(0, 8).replace(/\s+/g, '') : 'form'}`;

  if (status === 'success') {
    return (
      <div
        role="status"
        className="rounded-[16px] bg-[#EEF4F9] p-6 text-center space-y-3"
      >
        <CheckCircle2 className="mx-auto h-9 w-9 text-[#1F5A96]" aria-hidden="true" />
        <h3 className="text-[19px] font-semibold text-[#12233D]">
          Request confirmed
        </h3>
        <p className="text-[15px] leading-relaxed text-[#465A75]">{serverMessage}</p>
        <button
          type="button"
          onClick={() => {
            setStatus('idle');
            setServerMessage('');
          }}
          className="mt-2 inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-[14px] font-medium text-[#1F5A96] shadow-soft transition-colors hover:bg-[#DCE7F2]"
        >
          Send another request
        </button>
      </div>
    );
  }

  const inputClass =
    'w-full rounded-[12px] border border-[#DCE7F2] bg-[#EEF4F9]/40 px-4 py-3 text-[15px] text-[#12233D] placeholder:text-[#6B7E97] transition-colors focus:border-[#1F5A96] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5A96]/25';

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? 'space-y-4' : 'space-y-5'}>
      {/* Honeypot field for bot filtering */}
      <input
        type="text"
        name="botcheck"
        value={values.botcheck ?? ''}
        onChange={(e) => updateField('botcheck', e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {status === 'error' && serverMessage && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-[12px] bg-[#FEF2F2] px-4 py-3 text-[14px] text-[#991B1B]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverMessage}</span>
        </div>
      )}

      <div className={compact ? 'space-y-4' : 'grid grid-cols-1 gap-4 sm:grid-cols-2'}>
        <div className="space-y-1.5">
          <label htmlFor={`${idPrefix}-name`} className="block text-[13px] font-medium text-[#3B4E68]">
            Full name *
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={values.name}
            onChange={(e) => updateField('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${idPrefix}-name-err` : undefined}
            className={inputClass}
          />
          {errors.name && (
            <p id={`${idPrefix}-name-err`} className="text-[13px] text-[#B91C1C]">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${idPrefix}-phone`} className="block text-[13px] font-medium text-[#3B4E68]">
            Phone number *
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            value={values.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${idPrefix}-phone-err` : undefined}
            className={inputClass}
          />
          {errors.phone && (
            <p id={`${idPrefix}-phone-err`} className="text-[13px] text-[#B91C1C]">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className={compact || variant === 'contact' ? 'space-y-1.5' : 'grid grid-cols-1 gap-4 sm:grid-cols-2'}>
        <div className="space-y-1.5">
          <label htmlFor={`${idPrefix}-email`} className="block text-[13px] font-medium text-[#3B4E68]">
            Email address *
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={(e) => updateField('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${idPrefix}-email-err` : undefined}
            className={inputClass}
          />
          {errors.email && (
            <p id={`${idPrefix}-email-err`} className="text-[13px] text-[#B91C1C]">
              {errors.email}
            </p>
          )}
        </div>

        {(variant === 'visit' || variant === 'enquiry') && (
          <div className="space-y-1.5">
            <label htmlFor={`${idPrefix}-date`} className="block text-[13px] font-medium text-[#3B4E68]">
              Preferred visit date
            </label>
            <input
              id={`${idPrefix}-date`}
              type="date"
              value={values.preferredDate ?? ''}
              onChange={(e) => updateField('preferredDate', e.target.value)}
              className={inputClass}
            />
          </div>
        )}

        {variant === 'valuation' && (
          <div className="space-y-1.5">
            <label htmlFor={`${idPrefix}-ptype`} className="block text-[13px] font-medium text-[#3B4E68]">
              Property type
            </label>
            <select
              id={`${idPrefix}-ptype`}
              value={values.propertyType ?? 'Apartment'}
              onChange={(e) => updateField('propertyType', e.target.value)}
              className={inputClass}
            >
              {PROPERTY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {variant === 'valuation' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor={`${idPrefix}-location`} className="block text-[13px] font-medium text-[#3B4E68]">
              Property locality / address *
            </label>
            <input
              id={`${idPrefix}-location`}
              type="text"
              placeholder="e.g. 12th Main, Indiranagar"
              value={values.propertyLocation ?? ''}
              onChange={(e) => updateField('propertyLocation', e.target.value)}
              aria-invalid={Boolean(errors.propertyLocation)}
              aria-describedby={errors.propertyLocation ? `${idPrefix}-loc-err` : undefined}
              className={inputClass}
            />
            {errors.propertyLocation && (
              <p id={`${idPrefix}-loc-err`} className="text-[13px] text-[#B91C1C]">
                {errors.propertyLocation}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor={`${idPrefix}-price`} className="block text-[13px] font-medium text-[#3B4E68]">
              Expected range (optional)
            </label>
            <input
              id={`${idPrefix}-price`}
              type="text"
              placeholder="e.g. ₹2.8 Cr – ₹3.2 Cr"
              value={values.expectedPrice ?? ''}
              onChange={(e) => updateField('expectedPrice', e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      )}

      <div className="space-y-1.5">
        <label htmlFor={`${idPrefix}-message`} className="block text-[13px] font-medium text-[#3B4E68]">
          {variant === 'contact' ? 'Message *' : 'Notes (optional)'}
        </label>
        <textarea
          id={`${idPrefix}-message`}
          rows={compact ? 3 : 4}
          placeholder={
            variant === 'valuation'
              ? 'Floor area, bedrooms, parking, age of building, or renovation details.'
              : 'Tell us what matters most—preferred timing, bedrooms, or questions.'
          }
          value={values.message}
          onChange={(e) => updateField('message', e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${idPrefix}-msg-err` : undefined}
          className={`${inputClass} resize-y`}
        />
        {errors.message && (
          <p id={`${idPrefix}-msg-err`} className="text-[13px] text-[#B91C1C]">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1F5A96] px-6 text-[15px] font-medium text-white transition-colors hover:bg-[#18497B] disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5A96]"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending…</span>
          </>
        ) : (
          <span>{submitLabel}</span>
        )}
      </button>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
        <a
          href={siteConfig.contact.phoneHref}
          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#12233D] transition-colors hover:text-[#1F5A96]"
        >
          <Phone className="h-4 w-4 text-[#1F5A96]" aria-hidden="true" />
          <span>Call us</span>
        </a>
        <span aria-hidden="true" className="text-[#CBD9EA]">
          ·
        </span>
        <a
          href={siteConfig.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#12233D] transition-colors hover:text-[#1F5A96]"
        >
          <MessageCircle className="h-4 w-4 text-[#1F5A96]" aria-hidden="true" />
          <span>Chat with us</span>
        </a>
      </div>
    </form>
  );
}
