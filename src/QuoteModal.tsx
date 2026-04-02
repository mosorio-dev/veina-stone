import { useState, useEffect, FormEvent } from 'react';
import { t, Lang } from './translations';

interface Props {
  onClose: () => void;
  lang: Lang;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  material: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMPTY_FORM: FormData = {
  name: '',
  email: '',
  phone: '',
  projectType: '',
  material: '',
  message: '',
};

export default function QuoteModal({ onClose, lang }: Props) {
  const tr = t[lang].quote;
  const [form, setForm] = useState<FormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = tr.required;
    if (!form.email.trim()) {
      newErrors.email = tr.required;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = tr.invalidEmail;
    }
    if (!form.message.trim()) newErrors.message = tr.required;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSending(true);
    // Simulate async submission
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 1500);
  };

  return (
    <div className="modal-overlay quote-overlay" onClick={onClose}>
      <div className="modal-container quote-container" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div>
            <span>{tr.label}</span>
            <h3>{tr.title}</h3>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        {/* Success state */}
        {sent ? (
          <div className="quote-success">
            <div className="quote-success-icon">✓</div>
            <h3>{tr.successTitle}</h3>
            <p>{tr.successMsg}</p>
            <button className="btn-primary" onClick={onClose}>
              {tr.close}
            </button>
          </div>
        ) : (
          <div className="quote-body">
            <p className="quote-subtitle">{tr.subtitle}</p>
            <form className="quote-form" onSubmit={handleSubmit} noValidate>
              {/* Row 1: Name + Email */}
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">{tr.name} <span className="required-star">*</span></label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder={tr.namePlaceholder}
                    value={form.name}
                    onChange={handleChange}
                    className={errors.name ? 'input-error' : ''}
                    autoComplete="name"
                  />
                  {errors.name && <span className="error-msg">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="email">{tr.email} <span className="required-star">*</span></label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder={tr.emailPlaceholder}
                    value={form.email}
                    onChange={handleChange}
                    className={errors.email ? 'input-error' : ''}
                    autoComplete="email"
                  />
                  {errors.email && <span className="error-msg">{errors.email}</span>}
                </div>
              </div>

              {/* Row 2: Phone + Project Type */}
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">{tr.phone}</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder={tr.phonePlaceholder}
                    value={form.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="projectType">{tr.projectType}</label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={form.projectType}
                    onChange={handleChange}
                  >
                    <option value="">—</option>
                    {tr.projectTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Material */}
              <div className="form-group">
                <label htmlFor="material">{tr.material}</label>
                <input
                  id="material"
                  name="material"
                  type="text"
                  placeholder={tr.materialPlaceholder}
                  value={form.material}
                  onChange={handleChange}
                />
              </div>

              {/* Message */}
              <div className="form-group">
                <label htmlFor="message">{tr.message} <span className="required-star">*</span></label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder={tr.messagePlaceholder}
                  value={form.message}
                  onChange={handleChange}
                  className={errors.message ? 'input-error' : ''}
                />
                {errors.message && <span className="error-msg">{errors.message}</span>}
              </div>

              <button
                type="submit"
                className="btn-primary quote-submit"
                disabled={sending}
              >
                {sending ? (
                  <span className="btn-spinner">
                    <span className="spinner" /> {tr.sending}
                  </span>
                ) : (
                  tr.submit
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
