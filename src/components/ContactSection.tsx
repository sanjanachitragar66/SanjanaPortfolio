import {type FormEvent, useState} from 'react';
import {Check, Copy, Github, Linkedin, Mail, Send} from 'lucide-react';
import {CONTACT_LINKS, type ContactLinkItem} from '../data/portfolioData';

const ICON_MAP = {
  email: Mail,
  github: Github,
  linkedin: Linkedin,
};

export function ContactSection() {
  const [copiedId, setCopiedId] = useState<ContactLinkItem['id'] | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageText, setMessageText] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleCopyPlaceholder = async (item: ContactLinkItem) => {
    try {
      await navigator.clipboard.writeText(item.placeholderValue);
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !messageText.trim()) {
      return;
    }
    setFormSubmitted(true);
    setSenderName('');
    setSenderEmail('');
    setMessageText('');
  };

  return (
    <section id="contact" className="scroll-mt-24 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Contact Placeholder Links */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#2563EB]">06. Contact</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Connect &amp; Placeholder Channels
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Below are placeholder links for Email, GitHub, and LinkedIn. Click any item to copy the placeholder reference or update it with your live links.
            </p>

            <div className="mt-8 space-y-4">
              {CONTACT_LINKS.map((item) => {
                const Icon = ICON_MAP[item.id];
                const isCopied = copiedId === item.id;
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8F9FB] p-4 sm:p-5"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#2563EB]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#64748B]">{item.label}</p>
                        <p className="truncate font-mono text-sm font-medium text-[#0F172A]">
                          {item.placeholderValue}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-[#64748B]">
                          {item.note}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyPlaceholder(item)}
                      aria-label={`Copy placeholder ${item.label}`}
                      className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#475569]" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Message Form */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8F9FB] p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold tracking-tight text-[#0F172A]">
                Send a Message
              </h3>
              <p className="mt-1.5 text-sm text-[#475569]">
                Preview the interactive inquiry form ready to connect to your email service.
              </p>

              {formSubmitted ? (
                <div className="mt-6 rounded-xl border border-[#BBF7D0] bg-white p-6">
                  <p className="font-display text-base font-semibold text-[#15803D]">
                    Message preview recorded
                  </p>
                  <p className="mt-1.5 text-sm text-[#475569]">
                    Thank you for testing the contact form. Connect a backend or form endpoint once your email address is added.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormSubmitted(false)}
                    className="mt-4 inline-flex min-h-10 items-center rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9] cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#334155]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(event) => setSenderName(event.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 block w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#334155]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(event) => setSenderEmail(event.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 block w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#334155]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={messageText}
                      onChange={(event) => setMessageText(event.target.value)}
                      placeholder="Write a brief message..."
                      className="mt-1.5 block w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
