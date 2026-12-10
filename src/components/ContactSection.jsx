import { useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/resumeData';
import { HoloCard, Reveal } from './Effects';

const WHATSAPP_DIGITS = PROFILE.contact.phone.replace(/\D/g, '');
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${PROFILE.contact.email}`;

function buildWhatsAppUrl({ name, email, message }) {
  const text = [
    `Hi Mayank, I'm reaching out from your portfolio.`,
    ``,
    `Name: ${name}`,
    `Email: ${email}`,
    `Message: ${message}`,
  ].join('\n');
  return `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(text)}`;
}

function buildMailtoUrl({ name, email, message }) {
  const subject = `Portfolio Message from ${name}`;
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  return `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactSection({ onCopy }) {
  const [channel, setChannel] = useState('email'); // 'email' | 'whatsapp' | 'mailto'
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [lastPayload, setLastPayload] = useState(null);
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'error'
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };
    if (!payload.name || !payload.email || !payload.message) return;

    setLastPayload(payload);
    setErrorMsg('');

    if (channel === 'whatsapp') {
      window.open(buildWhatsAppUrl(payload), '_blank', 'noopener,noreferrer');
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
      return;
    }

    if (channel === 'mailto') {
      window.location.href = buildMailtoUrl(payload);
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
      return;
    }

    // Direct Email delivery via FormSubmit AJAX
    setStatus('sending');
    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          message: payload.message,
          _subject: `Portfolio Quick Transmission from ${payload.name}`,
          _template: 'table',
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false' || data.success === false) {
        throw new Error(
          data.message || 'Direct email service rejected the request.'
        );
      }

      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err?.message ||
          'Network or blocker prevented direct email delivery. Use WhatsApp or Mail App below.'
      );
    }
  };

  const channels = [
    { id: 'email', label: 'Direct Email', icon: Mail, color: '#22d3ee' },
    { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle, color: '#34d399' },
    { id: 'mailto', label: 'Mail App', icon: Send, color: '#c084fc' },
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div className="section-kicker">
              <Terminal size={13} />
              <span>Establish Connection</span>
            </div>
            <h2 className="section-title">
              Let’s Build <span className="gradient-text">Something Extraordinary</span>
            </h2>
            <p className="section-subtitle">
              Open to AI/ML Engineering internships, C++ Systems roles, hackathon collaborations, and research discussions.
            </p>
          </div>
        </Reveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '26px',
          }}
        >
          {/* Direct Channels */}
          <Reveal>
            <HoloCard style={{ padding: '28px', height: '100%' }}>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.3rem',
                  fontWeight: 700,
                  marginBottom: '18px',
                }}
              >
                Direct Channels
              </h3>

              <div style={{ display: 'grid', gap: '14px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    padding: '13px 15px',
                    borderRadius: '14px',
                    background: 'rgba(15,23,42,0.72)',
                    border: '1px solid rgba(148,163,184,0.16)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                    <Mail size={18} color="#22d3ee" />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '0.72rem', color: '#64748b', fontFamily: 'var(--font-mono)' }}>
                        EMAIL
                      </div>
                      <a
                        href={`mailto:${PROFILE.contact.email}`}
                        style={{
                          color: '#f8fafc',
                          textDecoration: 'none',
                          fontSize: '0.9rem',
                          wordBreak: 'break-all',
                        }}
                      >
                        {PROFILE.contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCopy(PROFILE.contact.email, 'Email copied to clipboard')}
                    className="icon-pill-btn"
                    aria-label="Copy email"
                  >
                    <Copy size={13} />
                  </button>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    padding: '13px 15px',
                    borderRadius: '14px',
                    background: 'rgba(15,23,42,0.72)',
                    border: '1px solid rgba(148,163,184,0.16)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Phone size={18} color="#34d399" />
                    <div>
                      <div style={{ fontSize: '0.72rem', color: '#64748b', fontFamily: 'var(--font-mono)' }}>
                        PHONE / WHATSAPP
                      </div>
                      <a
                        href={`tel:${PROFILE.contact.phone}`}
                        style={{ color: '#f8fafc', textDecoration: 'none', fontSize: '0.9rem' }}
                      >
                        {PROFILE.contact.phone}
                      </a>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <a
                      href={`https://wa.me/${WHATSAPP_DIGITS}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-pill-btn"
                      aria-label="Chat on WhatsApp"
                      title="Open WhatsApp Chat"
                      style={{ color: '#34d399', borderColor: 'rgba(52,211,153,0.35)' }}
                    >
                      <MessageCircle size={13} />
                    </a>
                    <button
                      type="button"
                      onClick={() => onCopy(PROFILE.contact.phone, 'Phone number copied')}
                      className="icon-pill-btn"
                      aria-label="Copy phone"
                    >
                      <Copy size={13} />
                    </button>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '4px' }}>
                  <a
                    href={PROFILE.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-cyber-ghost"
                    style={{ justifyContent: 'center' }}
                  >
                    <Github size={17} />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PROFILE.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-cyber-ghost"
                    style={{ justifyContent: 'center' }}
                  >
                    <Linkedin size={17} />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </HoloCard>
          </Reveal>

          {/* Interactive Multi-Channel Transmission Terminal */}
          <Reveal delay={100}>
            <div className="border-beam-wrap" style={{ height: '100%' }}>
              <HoloCard className="border-beam-inner" style={{ padding: '28px', height: '100%' }}>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    marginBottom: '16px',
                  }}
                >
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.3rem',
                      fontWeight: 700,
                    }}
                  >
                    Quick Transmission
                  </h3>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {channels.map((ch) => {
                      const Icon = ch.icon;
                      const active = channel === ch.id;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => {
                            setChannel(ch.id);
                            if (status === 'error') setStatus('idle');
                          }}
                          className={`icon-pill-btn ${active ? 'fx-on' : ''}`}
                          style={{
                            borderColor: active ? ch.color : 'rgba(148,163,184,0.2)',
                            color: active ? '#fff' : '#94a3b8',
                            background: active ? `${ch.color}1e` : 'rgba(15,23,42,0.7)',
                          }}
                        >
                          <Icon size={12} color={active ? ch.color : '#94a3b8'} />
                          <span>{ch.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {status === 'sent' ? (
                  <div
                    style={{
                      padding: '24px 20px',
                      borderRadius: '16px',
                      background: 'rgba(16,185,129,0.1)',
                      border: '1px solid rgba(16,185,129,0.35)',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '50%',
                        margin: '0 auto 12px',
                        display: 'grid',
                        placeItems: 'center',
                        background: 'rgba(16,185,129,0.2)',
                        color: '#34d399',
                      }}
                    >
                      <Check size={24} />
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem' }}>
                      {channel === 'email'
                        ? `Dispatched to ${PROFILE.contact.email}`
                        : channel === 'whatsapp'
                        ? 'WhatsApp Message Prepared'
                        : 'Email Draft Opened'}
                    </div>
                    <p style={{ color: '#94a3b8', fontSize: '0.86rem', marginTop: '6px' }}>
                      {channel === 'email'
                        ? 'Sent via FormSubmit. Note: on the very first submission ever, check your NITP inbox once to click FormSubmit’s activation link.'
                        : 'Your pre-filled message is ready to send directly to Mayank.'}
                    </p>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        gap: '8px',
                        marginTop: '14px',
                      }}
                    >
                      {lastPayload && channel !== 'whatsapp' && (
                        <a
                          href={buildWhatsAppUrl(lastPayload)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="icon-pill-btn fx-on"
                          style={{ textDecoration: 'none', color: '#34d399', borderColor: '#34d399' }}
                        >
                          <MessageCircle size={13} />
                          <span>Also Send on WhatsApp</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setStatus('idle')}
                        className="icon-pill-btn"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '12px' }}>
                    <input
                      required
                      type="text"
                      placeholder="Your Name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      style={{
                        padding: '12px 14px',
                        borderRadius: '12px',
                        border: '1px solid rgba(148,163,184,0.2)',
                        background: 'rgba(15,23,42,0.72)',
                        color: '#f8fafc',
                        outline: 'none',
                        fontFamily: 'var(--font-sans)',
                      }}
                    />
                    <input
                      required
                      type="email"
                      placeholder="Your Email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      style={{
                        padding: '12px 14px',
                        borderRadius: '12px',
                        border: '1px solid rgba(148,163,184,0.2)',
                        background: 'rgba(15,23,42,0.72)',
                        color: '#f8fafc',
                        outline: 'none',
                        fontFamily: 'var(--font-sans)',
                      }}
                    />
                    <textarea
                      required
                      rows={3}
                      placeholder="Message, opportunity, or collaboration idea..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      style={{
                        padding: '12px 14px',
                        borderRadius: '12px',
                        border: '1px solid rgba(148,163,184,0.2)',
                        background: 'rgba(15,23,42,0.72)',
                        color: '#f8fafc',
                        outline: 'none',
                        resize: 'vertical',
                        fontFamily: 'var(--font-sans)',
                      }}
                    />

                    {status === 'error' && (
                      <div
                        style={{
                          padding: '10px 12px',
                          borderRadius: '10px',
                          background: 'rgba(244,63,94,0.12)',
                          border: '1px solid rgba(244,63,94,0.35)',
                          color: '#fda4af',
                          fontSize: '0.8rem',
                          display: 'grid',
                          gap: '8px',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                          <AlertCircle size={15} />
                          <span>{errorMsg}</span>
                        </div>
                        {lastPayload && (
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                            <a
                              href={buildWhatsAppUrl(lastPayload)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="icon-pill-btn"
                              style={{ textDecoration: 'none', color: '#34d399', borderColor: '#34d399' }}
                            >
                              <MessageCircle size={12} />
                              <span>Send via WhatsApp</span>
                            </a>
                            <a
                              href={buildMailtoUrl(lastPayload)}
                              className="icon-pill-btn"
                              style={{ textDecoration: 'none', color: '#22d3ee', borderColor: '#22d3ee' }}
                            >
                              <Mail size={12} />
                              <span>Open Mail App</span>
                            </a>
                          </div>
                        )}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="btn-cyber-primary"
                      style={{ justifyContent: 'center', opacity: status === 'sending' ? 0.75 : 1 }}
                    >
                      {status === 'sending' ? (
                        <>
                          <Loader2 size={16} className="spin-icon" />
                          <span>Transmitting to Inbox...</span>
                        </>
                      ) : channel === 'whatsapp' ? (
                        <>
                          <MessageCircle size={16} />
                          <span>Send via WhatsApp</span>
                        </>
                      ) : channel === 'mailto' ? (
                        <>
                          <Mail size={16} />
                          <span>Open in Mail App</span>
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          <span>Transmit to Email Inbox</span>
                        </>
                      )}
                    </button>

                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        color: '#64748b',
                        textAlign: 'center',
                      }}
                    >
                      {channel === 'email'
                        ? `Routes directly to ${PROFILE.contact.email} (FormSubmit)`
                        : channel === 'whatsapp'
                        ? `Opens WhatsApp chat with ${PROFILE.contact.phone}`
                        : `Opens your default email client to ${PROFILE.contact.email}`}
                    </div>
                  </form>
                )}
              </HoloCard>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
