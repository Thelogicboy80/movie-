import { NextSeo } from 'next-seo';
import { useState } from 'react';
import { FiMail, FiMessageSquare, FiSend } from 'react-icons/fi';
import { FaTelegram } from 'react-icons/fa';
import toast from 'react-hot-toast';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (res.ok) { toast.success('Message sent! We\'ll reply soon.'); setForm({ name: '', email: '', subject: '', message: '' }); }
      else throw new Error('Failed');
    } catch { toast.error('Failed to send. Try via Telegram.'); }
    setLoading(false);
  };

  return (
    <>
      <NextSeo title="Contact Us" />
      <div className="container" style={{ paddingTop: 48, paddingBottom: 80, maxWidth: 900 }}>
        <h1 className="section-title" style={{ marginBottom: 8 }}>Contact <span>Us</span></h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 48 }}>Have a question or found a broken link? Get in touch!</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, flexWrap: 'wrap' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Your Name</label>
              <input className="form-input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
            </div>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Email</label>
              <input className="form-input" type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
            </div>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Subject</label>
              <input className="form-input" value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} required />
            </div>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Message</label>
              <textarea className="form-input" rows={5} value={form.message} onChange={e => setForm({...form, message: e.target.value})} required style={{ resize: 'vertical' }} />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              <FiSend /> {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
          
          <div>
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 32, marginBottom: 20 }}>
              <FiMail size={32} style={{ color: 'var(--accent)', marginBottom: 16 }} />
              <h3 style={{ marginBottom: 8 }}>Email Us</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>For general queries, DMCA requests, or partnerships.</p>
              <a href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contact@knrautofilter.com'}`} style={{ color: 'var(--accent)', display: 'block', marginTop: 12 }}>
                {process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contact@knrautofilter.com'}
              </a>
            </div>
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 32 }}>
              <FaTelegram size={32} style={{ color: '#229ED9', marginBottom: 16 }} />
              <h3 style={{ marginBottom: 8 }}>Telegram</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Fastest response! Join our Telegram group.</p>
              {process.env.NEXT_PUBLIC_TELEGRAM_CHANNEL && (
                <a href={`https://t.me/${process.env.NEXT_PUBLIC_TELEGRAM_CHANNEL}`} target="_blank" className="btn btn-secondary btn-sm" style={{ marginTop: 12, color: '#229ED9' }}>
                  Open Telegram Channel
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
