import { siteConfig } from '../config/siteConfig';

export interface FormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
  preferredDate?: string;
  propertyTitle?: string;
  propertyLocation?: string;
  propertyType?: string;
  expectedPrice?: string;
  botcheck?: string; // Honeypot field
}

export type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGITS_RE = /\d/g;

export function validateLeadForm(
  values: FormValues,
  options: { requireMessage?: boolean; requireLocation?: boolean } = {},
): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  if (!values.email.trim() || !EMAIL_RE.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const phoneDigits = (values.phone.match(PHONE_DIGITS_RE) ?? []).length;
  if (!values.phone.trim() || phoneDigits < 8 || phoneDigits > 15) {
    errors.phone = 'Please enter a valid phone number (8–15 digits).';
  }

  if (options.requireLocation && !(values.propertyLocation ?? '').trim()) {
    errors.propertyLocation = 'Please enter the property locality or address.';
  }

  if (options.requireMessage && values.message.trim().length < 10) {
    errors.message = 'Please share a brief note (at least 10 characters).';
  }

  return errors;
}

export interface SubmitResult {
  ok: boolean;
  message: string;
}

export async function submitToWeb3Forms(
  subject: string,
  values: FormValues,
  extraFields: Record<string, string> = {},
): Promise<SubmitResult> {
  // Honeypot triggered: reject silently as bot spam without reporting confirmed success
  if (values.botcheck && values.botcheck.trim().length > 0) {
    return {
      ok: false,
      message: 'Submission could not be processed. Please try again.',
    };
  }

  const payload: Record<string, string> = {
    access_key: siteConfig.web3forms.accessKey,
    subject,
    from_name: siteConfig.brandName,
    name: values.name.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    message: values.message.trim() || 'No additional message provided.',
    ...extraFields,
  };

  if (values.preferredDate) payload.preferred_date = values.preferredDate;
  if (values.propertyTitle) payload.property = values.propertyTitle;
  if (values.propertyLocation) payload.property_location = values.propertyLocation;
  if (values.propertyType) payload.property_type = values.propertyType;
  if (values.expectedPrice) payload.expected_price = values.expectedPrice;

  try {
    const response = await fetch(siteConfig.web3forms.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    let data: { success?: boolean; message?: string } | null = null;
    try {
      data = await response.json();
    } catch {
      data = null;
    }

    if (response.ok && data?.success === true) {
      return {
        ok: true,
        message: 'Thank you. Your request has been received and our team will reach out shortly.',
      };
    }

    return {
      ok: false,
      message:
        data?.message ||
        'We could not confirm your submission. Please call us or chat with us directly.',
    };
  } catch {
    return {
      ok: false,
      message:
        'Network error while sending your request. Please check your connection or call us directly.',
    };
  }
}
