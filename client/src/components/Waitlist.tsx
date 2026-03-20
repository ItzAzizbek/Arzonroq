import React, { useState, type ChangeEvent, type FormEvent } from 'react';
import './Waitlist.css';

const TELEGRAM_BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID;

const normalizePhoneNumber = (value: string) => {
  let digits = value.replace(/\D/g, '');

  if (digits.startsWith('998')) {
    digits = digits.substring(3);
  }

  if (digits.length !== 9) {
    throw new Error('Telefon raqamini to\'liq kiriting.');
  }

  return `+998${digits}`;
};

const sendToTelegram = async (phoneNumber: string) => {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    throw new Error('Telegram sozlamalari topilmadi. Admin bilan bog\'laning.');
  }

  const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text: `New waitlist signup\nPhone: ${phoneNumber}\nTime: ${new Date().toISOString()}`,
    }),
  });

  const data = (await response.json()) as { ok?: boolean; description?: string };
  if (!response.ok || !data.ok) {
    throw new Error(data.description ?? 'Telegramga yuborishda xatolik yuz berdi.');
  }
};

const Waitlist: React.FC = () => {
  const [showSuccess, setShowSuccess] = useState(false);
  const [phone, setPhone] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formatPhoneNumber = (input: string) => {
    // Remove all non-digits
    let digits = input.replace(/\D/g, '');
    
    // If it starts with 998 and is longer than 3 digits, treat first 3 as country code
    // If it starts with 998 and is just 3 digits, we might be starting to type the subscriber number OR just finished country code
    // To be safe, if it starts with 998, we'll strip it, but only if the total length is > 3
    if (digits.startsWith('998') && digits.length > 3) {
      digits = digits.substring(3);
    } else if (digits === '998') {
      // If user typed exactly 998, they probably just typed the country code, we wait for more
      digits = '';
    }
    
    if (digits.length === 0) return '+998 ';

    let formatted = '+998';
    if (digits.length > 0) formatted += ' (' + digits.substring(0, 2);
    if (digits.length >= 2) formatted += ') ' + digits.substring(2, 5);
    if (digits.length >= 5) formatted += '-' + digits.substring(5, 7);
    if (digits.length >= 7) formatted += '-' + digits.substring(7, 9);
    
    return formatted;
  };

  const handlePhoneChange = (e: ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setPhone(formatted);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setSubmitError('');
    setIsSubmitting(true);

    try {
      const normalizedPhoneNumber = normalizePhoneNumber(phone);
      await sendToTelegram(normalizedPhoneNumber);
      setShowSuccess(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Xatolik yuz berdi, qaytadan urinib ko\'ring.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setPhone('');
    setShowSuccess(false);
  };

  return (
    <div className="container">
      {/* Logo/Brand */}
      <div className="header">
        <div className="logo-container">
          <img src="/logo.png" style={{ width: '100%', height: '250px' }} alt="Arzonroq" className="header-logo" />
        </div>
        <div className="divider"></div>
      </div>

      {/* Main Content */}
      <div className="card">
        {!showSuccess ? (
          <div id="formView">
            <div className="card-header">
              <h2 className="card-title">Tez kunda ishga tushadi</h2>
              <p className="card-description">
                Birinchilardan bo'lib xabardor bo'ling! Telefon raqamingizni qoldiring.
              </p>
            </div>

            <form id="waitlistForm" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="phone">Telefon raqami</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="+998 (__) ___-__-__"
                  value={phone}
                  onChange={handlePhoneChange}
                  required
                />
              </div>

              {submitError && <p className="form-error">{submitError}</p>}

              <button type="submit" className="button" disabled={isSubmitting}>
                {isSubmitting ? 'Yuborilmoqda...' : 'Ro\'yxatga qo\'shilish'}
              </button>
            </form>

            <div className="footer-note">
              <p>Tez orada siz bilan bog'lanamiz va platformamiz haqida ma'lumot beramiz.</p>
            </div>
          </div>
        ) : (
          <div id="successView">
            <div className="success-container">
              <div className="success-icon">
                <svg className="checkmark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="success-title">Rahmat!</h2>
              <p className="success-description">
                Sizning ma'lumotlaringiz qabul qilindi. Tez orada siz bilan bog'lanamiz!
              </p>
              <button onClick={handleReset} className="button button-outline">
                Yana yuborish
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="copyright">
        <p>© {new Date().getFullYear()} Arzonroq. Barcha huquqlar himoyalangan.</p>
      </div>
    </div>
  );
};

export default Waitlist;
