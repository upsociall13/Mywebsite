import React, { useState } from 'react';
import PaymentModal from './PaymentModal';

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    phone: '',
    email: '',
    plan: 'Live Masterclass — ₹199',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [transactionId, setTransactionId] = useState('');
  const [isPaid, setIsPaid] = useState(false);

  const getPlanDetails = () => {
    if (formData.plan.includes('₹199') || formData.plan.includes('199')) {
      return { price: 199, isPaidPlan: true };
    }
    if (formData.plan.includes('₹2,999') || formData.plan.includes('2,999')) {
      return { price: 2999, isPaidPlan: true };
    }
    if (formData.plan.includes('₹4,999') || formData.plan.includes('4,999')) {
      return { price: 4999, isPaidPlan: true };
    }
    return { price: 0, isPaidPlan: false };
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'WhatsApp number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/[\s-+]/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit number';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const { isPaidPlan } = getPlanDetails();

    if (isPaidPlan) {
      // Open Payment Portal first
      setIsPaymentOpen(true);
    } else {
      // Process free reservation
      const msg = `Hi CodeInIndia! I want to reserve a seat.\n\nName: ${formData.name}\nCity: ${formData.city || '—'}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nPlan: ${formData.plan}`;
      const encodedMsg = encodeURIComponent(msg);
      const url = `https://wa.me/919999999999?text=${encodedMsg}`;
      
      setWhatsappUrl(url);
      setSubmitted(true);
      setTransactionId('');
      setIsPaid(false);

      try {
        window.open(url, '_blank');
      } catch (e) {
        console.warn("Popup blocked, fallback rendered in UI.", e);
      }
    }
  };

  const handlePaymentSuccess = (txId: string) => {
    setIsPaymentOpen(false);
    setTransactionId(txId);
    setIsPaid(true);

    const { price } = getPlanDetails();
    const msg = `Hi CodeInIndia! I have completed my payment and reserved my seat.\n\nName: ${formData.name}\nCity: ${formData.city || '—'}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nPlan: ${formData.plan}\nPayment Status: SUCCESS\nTransaction ID: ${txId}\nPaid Amount: ₹${price.toLocaleString('en-IN')}`;
    const encodedMsg = encodeURIComponent(msg);
    const url = `https://wa.me/919999999999?text=${encodedMsg}`;
    
    setWhatsappUrl(url);
    setSubmitted(true);

    try {
      window.open(url, '_blank');
    } catch (e) {
      console.warn("Popup blocked, fallback rendered in UI.", e);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      city: '',
      phone: '',
      email: '',
      plan: 'Live Masterclass — ₹199',
    });
    setSubmitted(false);
    setErrors({});
    setIsPaid(false);
    setTransactionId('');
  };

  if (submitted) {
    const { price } = getPlanDetails();
    return (
      <div className="bg-card border-2 border-peacock/30 rounded-2xl p-6 md:p-8 text-center flex flex-col items-center justify-center min-h-[350px] shadow-custom animate-[fadeIn_0.3s_ease-out_forwards]" id="reg-success-container">
        {isPaid ? (
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center text-3xl mb-4 border border-emerald-500/20">
            ✓
          </div>
        ) : (
          <span className="w-16 h-16 rounded-full bg-peacock/10 text-peacock flex items-center justify-center text-3xl mb-4">
            ✓
          </span>
        )}
        
        <h3 className="font-display text-2xl font-bold text-ink mb-2">
          {isPaid ? 'Seat Secured & Paid!' : 'Registration Initiated!'}
        </h3>
        
        <p className="text-muted text-[0.95rem] max-w-[380px] mb-6 leading-relaxed">
          {isPaid 
            ? `Your payment of ₹${price.toLocaleString('en-IN')} was verified successfully. Tap below to confirm reservation and receive workspace access details on WhatsApp.`
            : 'To complete your reservation, tap the button below to confirm your details on WhatsApp.'}
        </p>

        {isPaid && (
          <div className="mb-6 p-4.5 rounded-xl bg-paper border border-border-custom text-left w-full max-w-sm text-xs space-y-1.5 font-sans">
            <p className="font-display font-extrabold text-sm text-ink mb-2 border-b border-border-custom/40 pb-1.5">Official Receipt Summary</p>
            <div className="flex justify-between"><span className="text-muted">Student:</span><span className="font-semibold text-ink">{formData.name}</span></div>
            <div className="flex justify-between"><span className="text-muted">Plan Chosen:</span><span className="font-semibold text-ink text-right max-w-[200px] truncate">{formData.plan}</span></div>
            <div className="flex justify-between"><span className="text-muted">Payment Status:</span><span className="text-emerald-600 dark:text-emerald-400 font-bold">SUCCESS</span></div>
            <div className="flex justify-between"><span className="text-muted">Transaction ID:</span><span className="font-mono font-bold text-ink bg-card px-1 py-0.5 rounded border border-border-custom/50">{transactionId}</span></div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary w-full sm:flex-1 py-4 text-center justify-center flex items-center gap-2 text-white bg-peacock hover:bg-peacock/90 shadow-md cursor-pointer font-bold"
            id="wa-redirect-btn"
          >
            <span>{isPaid ? 'Claim Workspace Access on WhatsApp →' : 'Confirm on WhatsApp →'}</span>
          </a>
          <button 
            onClick={handleReset}
            className="btn btn-ghost w-full sm:w-auto px-5 py-4 border border-border-custom hover:border-ink/20 cursor-pointer"
            id="register-another-btn"
          >
            Register Another
          </button>
        </div>
        <p className="form-note mt-4 text-xs text-muted">
          {isPaid ? 'Verification ticket pre-filled. Tap send to initialize workspace setups.' : 'Opening WhatsApp with pre-filled text. Tap send to confirm.'}
        </p>
      </div>
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4" id="registration-form" noValidate>
        {/* Name and City */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="fName" className="block text-[0.84rem] font-semibold mb-1.5 text-ink-soft">
              Full name <span className="text-marigold-deep">*</span>
            </label>
            <input
              id="fName"
              type="text"
              required
              placeholder="e.g. Rahul Verma"
              className={`w-full px-4 py-3 border-1.5 rounded-xl text-[0.96rem] bg-paper text-ink transition-colors focus:outline-none ${
                errors.name ? 'border-red-500 focus:border-red-500' : 'border-border-custom focus:border-marigold'
              }`}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              autoComplete="name"
            />
            {errors.name && <span className="text-red-500 text-xs mt-1 block font-medium">{errors.name}</span>}
          </div>

          <div>
            <label htmlFor="fCity" className="block text-[0.84rem] font-semibold mb-1.5 text-ink-soft">
              City
            </label>
            <input
              id="fCity"
              type="text"
              placeholder="e.g. Indore"
              className="w-full px-4 py-3 border-1.5 border-border-custom rounded-xl text-[0.96rem] bg-paper text-ink transition-colors focus:outline-none focus:border-marigold"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              autoComplete="address-level2"
            />
          </div>
        </div>

        {/* WhatsApp number */}
        <div>
          <label htmlFor="fPhone" className="block text-[0.84rem] font-semibold mb-1.5 text-ink-soft">
            WhatsApp number <span className="text-marigold-deep">*</span>
          </label>
          <input
            id="fPhone"
            type="tel"
            required
            inputMode="numeric"
            placeholder="10-digit mobile number"
            className={`w-full px-4 py-3 border-1.5 rounded-xl text-[0.96rem] bg-paper text-ink transition-colors focus:outline-none ${
              errors.phone ? 'border-red-500 focus:border-red-500' : 'border-border-custom focus:border-marigold'
            }`}
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            autoComplete="tel"
          />
          {errors.phone && <span className="text-red-500 text-xs mt-1 block font-medium">{errors.phone}</span>}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="fEmail" className="block text-[0.84rem] font-semibold mb-1.5 text-ink-soft">
            Email <span className="text-marigold-deep">*</span>
          </label>
          <input
            id="fEmail"
            type="email"
            required
            placeholder="you@example.com"
            className={`w-full px-4 py-3 border-1.5 rounded-xl text-[0.96rem] bg-paper text-ink transition-colors focus:outline-none ${
              errors.email ? 'border-red-500 focus:border-red-500' : 'border-border-custom focus:border-marigold'
            }`}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            autoComplete="email"
          />
          {errors.email && <span className="text-red-500 text-xs mt-1 block font-medium">{errors.email}</span>}
        </div>

        {/* I want to join plan selector */}
        <div>
          <label htmlFor="fPlan" className="block text-[0.84rem] font-semibold mb-1.5 text-ink-soft">
            I want to join
          </label>
          <select
            id="fPlan"
            className="w-full px-4 py-3 border-1.5 border-border-custom rounded-xl text-[0.96rem] bg-paper text-ink transition-colors focus:outline-none focus:border-marigold cursor-pointer"
            value={formData.plan}
            onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
          >
            <option value="Live Masterclass — ₹199">Live Masterclass — ₹199</option>
            <option value="Full 2-Day Workshop — ₹2,999">Full 2-Day Workshop (18-19 July) — ₹2,999</option>
            <option value="2 Weekends Cohort — ₹4,999">2 Weekends Cohort — ₹4,999</option>
            <option value="Not sure yet — send me details">Not sure yet — send me details</option>
          </select>
        </div>

        {/* Submit Button */}
        <button 
          type="submit" 
          className="btn btn-primary w-full mt-3 py-4 flex items-center justify-center gap-2 font-bold"
          id="submit-register-btn"
        >
          <span>Reserve my seat →</span>
        </button>

        <p className="form-note text-xs text-muted text-center mt-2 leading-relaxed">
          Submitting opens WhatsApp with your details pre-filled — one tap to confirm. No spam, ever.
        </p>
      </form>

      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        planName={formData.plan}
        price={getPlanDetails().price}
        userName={formData.name}
        userEmail={formData.email}
        userPhone={formData.phone}
        userCity={formData.city}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </>
  );

}
