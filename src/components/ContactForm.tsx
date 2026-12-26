import { useState } from 'react';
import { Button } from './Button';

interface ContactFormProps {
  darkTheme?: boolean;
}

export function ContactForm({ darkTheme = false }: ContactFormProps) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const inputStyle = darkTheme
    ? {
      background: 'rgba(255,248,232,0.07)',
      color: 'var(--bone)',
      borderColor: 'rgba(255,248,232,0.15)',
    }
    : {};

  const labelStyle = darkTheme
    ? { color: 'rgba(255,248,232,0.55)', fontSize: 12, fontFamily: 'var(--font-sans)', letterSpacing: '0.06em', textTransform: 'uppercase' as const, display: 'block', marginBottom: 6 }
    : { color: 'var(--pf-muted, var(--ink-2))', fontWeight: 600, fontSize: 12, fontFamily: 'var(--font-sans)', letterSpacing: '0.06em', textTransform: 'uppercase' as const, display: 'block', marginBottom: 6 };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');

    try {
      // Loaded on demand so a missing Supabase config can't take down the page
      const { supabase } = await import('../supabase/supabase');
      const { error } = await supabase.from('contact-form').insert({ name, email, message });
      setStatus(error ? 'failed' : 'sent');
    } catch {
      setStatus('failed');
    }
  }

  if (status === 'sent') {
    return (
      <p role="status" style={{ margin: 0, color: darkTheme ? 'var(--marigold)' : 'var(--pf-accent, var(--ink))', fontFamily: 'var(--font-sans)', fontSize: 18, fontWeight: 600 }}>
        We got it — talk soon.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-3)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 'var(--s-3)' }}>
        <div>
          <label htmlFor="cf-name" style={labelStyle}>Name</label>
          <input
            id="cf-name"
            className="input"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            required
            style={inputStyle}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="cf-email" style={labelStyle}>Email</label>
          <input
            id="cf-email"
            className="input"
            type="email"
            autoComplete="email"
            placeholder="you@your-cave.com"
            required
            style={inputStyle}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </div>
      <div>
        <label htmlFor="cf-message" style={labelStyle}>Message</label>
        <textarea
          id="cf-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="input"
          required
          placeholder="Say hello, ask about a piece, or just tell us what you're hunting for…"
          rows={4}
          style={{ ...inputStyle, width: '100%', resize: 'vertical', fontFamily: 'var(--font-sans)', fontSize: 14 }}
        />
      </div>
      <div>
        <Button type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </Button>
      </div>
      {status === 'failed' && (
        <p role="alert" style={{ margin: 0, fontFamily: 'var(--font-sans)', fontSize: 15, lineHeight: 1.5, color: darkTheme ? 'var(--bone)' : 'var(--pf-text, var(--ink))' }}>
          Sorry, that didn&apos;t send. Please email{' '}
          <a href="mailto:anna@tulsiandfriends.com" style={{ color: 'inherit', fontWeight: 700 }}>anna@tulsiandfriends.com</a> instead.
        </p>
      )}
    </form>
  );
}
