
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
    <section
      id="contact"
      className="scroll-mt-24 border-b border-[#E8DCCB] bg-[#F7F1E8]"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">

          {/* Contact Links */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#8B6246]">
              06. Contact
            </p>

            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#3B2A20] sm:text-3xl">
              Let's Connect
            </h2>

            <p className="mt-3 text-base leading-relaxed text-[#6F5B4B]">
              Feel free to connect with me through email, GitHub, or LinkedIn.
              Click any item to copy its placeholder reference or update it
              with your live links.
            </p>

            <div className="mt-8 space-y-4">
              {CONTACT_LINKS.map((item) => {
                const Icon = ICON_MAP[item.id];
                const isCopied = copiedId === item.id;

                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-[#E8DCCB] bg-[#FDFBF7] p-4 transition-all duration-200 hover:border-[#C6A88E] hover:shadow-sm sm:p-5"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E8DCCB] bg-[#F7F1E8] text-[#8B6246]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#8A7766]">
                          {item.label}
                        </p>

                        <p className="truncate font-mono text-sm font-medium text-[#3B2A20]">
                          {item.placeholderValue}
                        </p>

                        <p className="mt-0.5 truncate text-xs text-[#8A7766]">
                          {item.note}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyPlaceholder(item)}
                      aria-label={`Copy placeholder ${item.label}`}
                      className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg border border-[#D8C8B5] bg-[#FDFBF7] px-3.5 py-2 text-xs font-semibold text-[#3B2A20] transition-colors hover:bg-[#EFE4D6] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B6246]"
                    >
                      {isCopied ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 text-[#56805A]"
                            aria-hidden="true"
                          />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy
                            className="h-3.5 w-3.5 text-[#8B6246]"
                            aria-hidden="true"
                          />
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
            <div className="rounded-2xl border border-[#E8DCCB] bg-[#FDFBF7] p-6 shadow-sm sm:p-8">
              <h3 className="font-display text-xl font-bold tracking-tight text-[#3B2A20]">
                Send a Message
              </h3>

              <p className="mt-1.5 text-sm text-[#6F5B4B]">
                Have a question or want to connect? I'd love to hear from you.
              </p>

              {formSubmitted ? (
                <div className="mt-6 rounded-xl border border-[#D8C8B5] bg-[#F7F1E8] p-6">
                  <p className="font-display text-base font-semibold text-[#6F4E37]">
                    Message preview recorded
                  </p>

                  <p className="mt-1.5 text-sm leading-relaxed text-[#6F5B4B]">
                    Thank you for testing the contact form. Connect a backend
                    or form endpoint once your email address is added.
                  </p>

                  <button
                    type="button"
                    onClick={() => setFormSubmitted(false)}
                    className="mt-4 inline-flex min-h-10 items-center rounded-lg border border-[#D8C8B5] bg-[#FDFBF7] px-4 py-2 text-xs font-semibold text-[#3B2A20] transition-colors hover:bg-[#EFE4D6] cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#6F4E37]"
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
                      className="mt-1.5 block w-full rounded-lg border border-[#D8C8B5] bg-white px-3.5 py-2.5 text-sm text-[#3B2A20] placeholder:text-[#A89786] focus:border-[#8B6246] focus:outline-none focus:ring-1 focus:ring-[#8B6246]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#6F4E37]"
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
                      className="mt-1.5 block w-full rounded-lg border border-[#D8C8B5] bg-white px-3.5 py-2.5 text-sm text-[#3B2A20] placeholder:text-[#A89786] focus:border-[#8B6246] focus:outline-none focus:ring-1 focus:ring-[#8B6246]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#6F4E37]"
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
                      className="mt-1.5 block w-full rounded-lg border border-[#D8C8B5] bg-white px-3.5 py-2.5 text-sm text-[#3B2A20] placeholder:text-[#A89786] focus:border-[#8B6246] focus:outline-none focus:ring-1 focus:ring-[#8B6246]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#8B6246] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#6F4E37] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B6246]"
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
