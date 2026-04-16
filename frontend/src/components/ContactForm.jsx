import { Mail, MapPin, Send, Linkedin } from 'lucide-react';
import { useState } from 'react';
import api from '../api/client';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.name.trim()) next.name = 'Name is required';
    else if (form.name.trim().length < 2) next.name = 'Name must be at least 2 characters';

    if (!form.email.trim()) next.email = 'Email is required';
    else if (!emailRegex.test(form.email.trim())) next.email = 'Please enter a valid email';

    if (!form.message.trim()) next.message = 'Message is required';
    else if (form.message.trim().length < 10) next.message = 'Message must be at least 10 characters';

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    setStatus('');
    if (!validate()) return;

    try {
      console.log('Sending contact form:', { name: form.name.trim(), email: form.email.trim() });
      const response = await api.post('/contact', {
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      });
      console.log('Contact form response:', response.data);
      setStatus(response.data?.message || (response.data?.success ? 'Message sent successfully!' : 'Message sent successfully!'));

      setForm({ name: '', email: '', message: '' });
      setErrors({});
    } catch (error) {
      console.error('Contact form full error:', {
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
        message: error.message,
        url: error.config?.url
      });
      const data = error.response?.data;
      const statusCode = error.response?.status;
      if (data?.errors) {
        setErrors(data.errors);
        setStatus(data.message || 'Please fix the highlighted fields.');
      } else {
        setStatus(`Error ${statusCode || 'unknown'}: ${data?.message || 'Server error. Check console for details.'}`);
      }
    }
  };

  return (
    <section id="contact" className="section-shell">
      <div className="glass-card grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:p-10">
        <div>
          <h2 className="section-title">
            Get in <span className="text-lime-300">Touch</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-9 text-zinc-400">
            Open to senior engineering roles, consulting opportunities, and technical collaborations. Let’s build something impactful.
          </p>

          <div className="mt-8 space-y-5 text-lg text-zinc-300">
            <div className="flex items-center gap-4"><MapPin className="h-5 w-5 text-lime-300" /> Lagos, Nigeria</div>
            <div className="flex items-center gap-4"><Mail className="h-5 w-5 text-lime-300" /> ireneiroha@gmail.com</div>
            <div className="flex items-center gap-4"><Linkedin className="h-5 w-5 text-lime-300" /> linkedin.com/in/ezinne-kalu-a2731778</div>
          </div>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium uppercase tracking-[0.18em] text-zinc-300">Name</label>
            <input className="field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
            {errors.name && <p className="mt-2 text-sm text-red-400">{errors.name}</p>}
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium uppercase tracking-[0.18em] text-zinc-300">Email</label>
            <input className="field" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" />
            {errors.email && <p className="mt-2 text-sm text-red-400">{errors.email}</p>}
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium uppercase tracking-[0.18em] text-zinc-300">Message</label>
            <textarea className="field min-h-[180px] resize-none" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell me about your project or opportunity..." />
            {errors.message && <p className="mt-2 text-sm text-red-400">{errors.message}</p>}
          </div>
          <button type="submit" className="primary-button w-full">
            <Send size={18} /> Send Message
          </button>
          {status && (
            <div className={`rounded-2xl border px-4 py-3 text-sm ${status.toLowerCase().includes('success') || status.toLowerCase().includes('sent') ? 'border-emerald-400/20 bg-emerald-400/10 text-emerald-300' : 'border-amber-300/20 bg-amber-300/10 text-amber-100'}`}>
              {status}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

