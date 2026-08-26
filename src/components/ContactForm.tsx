import { useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle, Send, Loader2 } from 'lucide-react';
import { services } from '@/data/services';

interface ContactFormState {
  name: string;
  businessName: string;
  phone: string;
  email: string;
  service: string;
  details: string;
  budget: string;
  preferredContact: string;
}

const initialState: ContactFormState = {
  name: '',
  businessName: '',
  phone: '',
  email: '',
  service: '',
  details: '',
  budget: '',
  preferredContact: '',
};

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm() {
  const [form, setForm] = useState<ContactFormState>(initialState);
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Partial<ContactFormState>>({});

  const validate = (): boolean => {
    const newErrors: Partial<ContactFormState> = {};
    if (!form.name.trim()) newErrors.name = 'Please enter your name';
    if (!form.phone.trim()) {
      newErrors.phone = 'Please enter your phone number';
    } else if (!/^[0-9+\-\s]{10,15}$/.test(form.phone.trim())) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!form.service) newErrors.service = 'Please select a service';
    if (!form.details.trim()) newErrors.details = 'Please describe your project';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');

    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));

      const whatsappMessage = `Hello Uttam Digital, I would like to enquire about your services.%0A%0AName: ${form.name}%0ABusiness: ${form.businessName}%0APhone: ${form.phone}%0AEmail: ${form.email}%0AService: ${form.service}%0ABudget: ${form.budget}%0APreferred Contact: ${form.preferredContact}%0A%0ADetails: ${form.details}`;
      window.open(`https://wa.me/918340704529?text=${whatsappMessage}`, '_blank');

      setStatus('success');
      setForm(initialState);
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="card-premium flex flex-col items-center p-10 text-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 className="h-8 w-8 text-green-600" />
        </div>
        <h3 className="mb-2 text-2xl font-bold text-navy-900">Enquiry Sent!</h3>
        <p className="mb-6 max-w-md text-navy-600">
          Thank you for reaching out. We have opened WhatsApp with your enquiry details.
          If it did not open automatically, please call us or send a WhatsApp message directly.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="btn-secondary"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-premium p-6 sm:p-8" noValidate>
      {status === 'error' && (
        <div className="mb-6 flex items-center gap-3 rounded-xl bg-red-50 p-4 text-red-700">
          <AlertCircle className="h-5 w-5 flex-shrink-0" />
          <p className="text-sm font-medium">
            Something went wrong. Please try calling us directly at 8340704529.
          </p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          label="Name *"
          name="name"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
          placeholder="Your full name"
        />
        <FormField
          label="Business Name"
          name="businessName"
          value={form.businessName}
          onChange={handleChange}
          placeholder="Your business name (optional)"
        />
        <FormField
          label="Phone *"
          name="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          error={errors.phone}
          placeholder="10-digit mobile number"
        />
        <FormField
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="your@email.com (optional)"
        />
        <div className="sm:col-span-2">
          <FormField
            label="Service Required *"
            name="service"
            as="select"
            value={form.service}
            onChange={handleChange}
            error={errors.service}
            placeholder="Select a service"
            options={services.map((s) => ({ value: s.title, label: s.title }))}
          />
        </div>
        <div className="sm:col-span-2">
          <FormField
            label="Project Details *"
            name="details"
            as="textarea"
            value={form.details}
            onChange={handleChange}
            error={errors.details}
            placeholder="Tell us about your project, goals and what you need..."
          />
        </div>
        <FormField
          label="Budget Range (optional)"
          name="budget"
          as="select"
          value={form.budget}
          onChange={handleChange}
          placeholder="Select budget range"
          options={[
            { value: 'Under ₹10,000', label: 'Under ₹10,000' },
            { value: '₹10,000 - ₹25,000', label: '₹10,000 - ₹25,000' },
            { value: '₹25,000 - ₹50,000', label: '₹25,000 - ₹50,000' },
            { value: '₹50,000 - ₹1,00,000', label: '₹50,000 - ₹1,00,000' },
            { value: 'Above ₹1,00,000', label: 'Above ₹1,00,000' },
            { value: 'Not sure yet', label: 'Not sure yet' },
          ]}
        />
        <FormField
          label="Preferred Contact Method"
          name="preferredContact"
          as="select"
          value={form.preferredContact}
          onChange={handleChange}
          placeholder="Select preferred method"
          options={[
            { value: 'Phone Call', label: 'Phone Call' },
            { value: 'WhatsApp', label: 'WhatsApp' },
            { value: 'Email', label: 'Email' },
          ]}
        />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="btn-primary mt-6 w-full disabled:opacity-60"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="h-5 w-5" />
            Send Enquiry
          </>
        )}
      </button>

      <p className="mt-4 text-center text-xs text-navy-500">
        By submitting this form, you agree to be contacted by Uttam Digital regarding your enquiry.
      </p>
    </form>
  );
}

interface FormFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  error?: string;
  placeholder?: string;
  type?: string;
  as?: 'input' | 'textarea' | 'select';
  options?: { value: string; label: string }[];
}

function FormField({
  label,
  name,
  value,
  onChange,
  error,
  placeholder,
  type = 'text',
  as = 'input',
  options = [],
}: FormFieldProps) {
  const baseClass = `w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-navy-900 placeholder:text-navy-400 transition-colors focus:outline-none focus:ring-4 focus:ring-electric-500/20 ${
    error ? 'border-red-300 focus:border-red-400' : 'border-navy-200 focus:border-electric-500'
  }`;

  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-semibold text-navy-800">
        {label}
      </label>
      {as === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={4}
          className={`${baseClass} resize-none`}
        />
      ) : as === 'select' ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          className={baseClass}
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={baseClass}
        />
      )}
      {error && <p className="mt-1 text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}
