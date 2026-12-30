import FormNotice from '../components/FormNotice';
import { useEffect, useState } from 'react';
import { Calendar, Mail, Building, User, MessageSquare, Send, ShieldCheck, Zap, Coffee } from 'lucide-react';
import { FIT_CALL_URL } from '../constants';
import SEO from '../components/SEO';

export default function BookCall() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // GA4 key event: best-effort capture of a confirmed Cal.com booking made in the embedded scheduler.
    // The Cal link is a bare iframe (no embed SDK), so we listen for Cal.com's postMessage booking signal.
    // Origin-gated and marker-gated so unrelated messages can never trigger it; fires at most once.
    let fired = false;
    const onMessage = (e: MessageEvent) => {
      if (fired || typeof e.origin !== 'string' || !e.origin.includes('cal.com')) return;
      let payload = '';
      try { payload = typeof e.data === 'string' ? e.data : JSON.stringify(e.data); } catch { return; }
      const p = payload.toLowerCase();
      if (p.includes('booking') && (p.includes('success') || p.includes('scheduled') || p.includes('confirmed'))) {
        fired = true;
        (window as any).gtag?.('event', 'close_convert_lead', { method: 'cal_booking' });
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setError('');
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, company, message }),
      });
      if (!res.ok) throw new Error('send_failed');
      setSubmitted(true);
      // GA4 key event: scoping-call inquiry submitted. Fired ONLY after the inquiry actually reached us.
      (window as any).gtag?.('event', 'close_convert_lead', { method: 'inquiry_form' });
    } catch (err) {
      setError('Something went wrong sending your inquiry. Please email contact@anjanipandey.com or use the calendar above.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <SEO
        title="Book a Scoping Call | Anjani Pandey"
        description="Book a 30-minute scoping call with Anjani Pandey for the Personal OS Build Sprint, Care, or MetMov consulting. We map your stack and find the highest-leverage installs. No sales pressure."
        canonical="https://www.anjanipandey.com/book"
      />
      <section className="pt-32 pb-20 md:pt-40 md:pb-32">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="mb-8">Book a Scoping Call</h1>
            <p className="text-xl md:text-2xl text-accent-light mb-12 leading-relaxed">
              A 30-minute scoping call. We'll map your current stack and what you're solving for, find the 2-3 highest-leverage installs, and confirm whether the Personal OS Build Sprint, Care, or MetMov consulting is the right fit. If nothing fits, I'll say so.
            </p>

            <p className="text-sm text-accent-light/70 mb-12 -mt-6">
              Starting from zero with AI? You don't need a call. The{' '}
              <a href="/services#ai-setup-sprint" className="text-primary font-semibold hover:underline">AI Setup Sprint</a>{' '}
              is the entry path; two lines on WhatsApp gets you started.
            </p>

            {/* Reassurance Block */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
              {[
                { icon: ShieldCheck, text: 'Strictly Confidential' },
                { icon: Coffee, text: 'No Sales Pressure' },
                { icon: Zap, text: 'Clear Next Steps' }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-center gap-3 py-4 px-6 bg-muted rounded-sm border border-border/50">
                  <item.icon size={20} className="text-accent/40" />
                  <span className="text-sm font-bold uppercase tracking-wider text-accent/70">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="mb-24 p-8 border border-border rounded-sm bg-muted/30 text-left">
              <h3 className="text-xl font-bold mb-4">Why book this call?</h3>
              <p className="text-accent-light mb-0">
                You'll be speaking directly with <strong>Anjani Pandey</strong>. 15+ years scaling operations at <strong>Udaan</strong>, <strong>Y-Not</strong>, and <strong>BHEL</strong>. Now running <strong>MetMov</strong> (B2B consulting) and building <strong>Personal OS</strong> installs for operators who want to stop doing their own ops manually. Come with a specific problem; you'll leave with a clear read on whether we're a fit.
              </p>
            </div>

            <div className="space-y-24">
              {/* Calendar Section */}
              <div className="max-w-4xl mx-auto">
                <div className="flex items-center justify-center gap-3 mb-8">
                  <Calendar className="text-accent" size={24} />
                  <h2 className="text-2xl font-bold mb-0">1. Schedule Your Time</h2>
                </div>
                <div className="bg-white rounded-sm border border-border overflow-hidden">
                  <iframe 
                    src={`${FIT_CALL_URL}?hide_landing_page_details=1`} 
                    width="100%" 
                    height="700" 
                    frameBorder="0"
                    title="Book a free 30-minute call"
                  ></iframe>
                </div>
              </div>

              {/* Separator */}
              <div className="flex items-center justify-center gap-4">
                <div className="h-px bg-border flex-grow max-w-[100px]" />
                <span className="text-xs font-bold uppercase tracking-widest text-accent/20">OR</span>
                <div className="h-px bg-border flex-grow max-w-[100px]" />
              </div>

              {/* Contact Form Section */}
              <div className="max-w-xl mx-auto">
                <div className="flex items-center justify-center gap-3 mb-8">
                  <Mail className="text-accent" size={24} />
                  <h2 className="text-2xl font-bold mb-0">2. Send an Inquiry</h2>
                </div>
                
                {submitted ? (
                  <div className="bg-muted p-12 rounded-sm border border-border text-center animate-in fade-in zoom-in-95">
                    <div className="w-16 h-16 bg-accent text-white rounded-full flex items-center justify-center mx-auto mb-6">
                      <Send size={24} />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">Message Sent</h3>
                    <p className="text-lg text-accent-light">We'll review your inquiry and get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6 text-left">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-accent/40 ml-1">Name</label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-accent/20" size={18} />
                          <input 
                            type="text" 
                            placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} 
                            required
                            className="w-full pl-12 pr-4 py-4 rounded-sm border border-border focus:border-accent bg-muted/30 outline-none transition-all text-base"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-accent/40 ml-1">Email</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-accent/20" size={18} />
                          <input 
                            type="email" 
                            placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} 
                            required
                            className="w-full pl-12 pr-4 py-4 rounded-sm border border-border focus:border-accent bg-muted/30 outline-none transition-all text-base"
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-accent/40 ml-1">Company</label>
                      <div className="relative">
                        <Building className="absolute left-4 top-1/2 -translate-y-1/2 text-accent/20" size={18} />
                        <input 
                          type="text" 
                          placeholder="Company Name" value={company} onChange={(e) => setCompany(e.target.value)} 
                          required
                          className="w-full pl-12 pr-4 py-4 rounded-sm border border-border focus:border-accent bg-muted/30 outline-none transition-all text-base"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-accent/40 ml-1">Message</label>
                      <div className="relative">
                        <MessageSquare className="absolute left-4 top-4 text-accent/20" size={18} />
                        <textarea 
                          placeholder="How can we help you scale?" value={message} onChange={(e) => setMessage(e.target.value)} 
                          rows={5}
                          required
                          className="w-full pl-12 pr-4 py-4 rounded-sm border border-border focus:border-accent bg-muted/30 outline-none transition-all text-base resize-none"
                        />
                      </div>
                    </div>

                    <FormNotice>I use these details to reply to your message.</FormNotice>
                    <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-5 text-lg shadow-primary/10 disabled:opacity-60 disabled:cursor-not-allowed">
                      {isSubmitting ? 'Sending…' : 'Send Inquiry'}
                    </button>
                    {error && (
                      <p className="text-sm text-red-600 text-center mt-2">{error}</p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Footer */}
      <section className="bg-muted border-t border-border/50 py-20">
        <div className="container-custom text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-accent/30 mb-0">
            Structured Systems • Scalable Execution • Personal OS
          </p>
        </div>
      </section>
    </div>
  );
}
