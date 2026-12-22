import { useState } from 'react';
import {
  Briefcase,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';

const CONTACT_ICONS: Record<string, typeof Code2> = {
  phone: Phone,
  github: Code2,
  whatsapp: MessageCircle,
  telegram: Send,
  email: Mail,
  linkedin: Briefcase,
};

export function Contact() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="contact" className="border-b border-zinc-800/70 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Contact
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Let&apos;s connect
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-zinc-400">
            Feel free to reach out via phone, WhatsApp, email, LinkedIn, Telegram, or GitHub.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_CONFIG.contacts.map((contact) => {
            const Icon = CONTACT_ICONS[contact.id] ?? Mail;
            const isExternal = contact.href?.startsWith('http') ?? false;
            const isCopied = copiedId === contact.id;

            if (contact.isConfigured && contact.href) {
              return (
                <div
                  key={contact.id}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 transition hover:-translate-y-0.5 hover:border-cyan-500/50 hover:bg-zinc-900"
                >
                  <a
                    href={contact.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="flex min-w-0 flex-1 items-center gap-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-white">{contact.label}</h3>
                      <p className="mt-0.5 truncate font-mono text-xs text-zinc-400">
                        {contact.value}
                      </p>
                    </div>
                  </a>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {contact.copyable && (
                      <button
                        type="button"
                        onClick={() => handleCopy(contact.id, contact.value)}
                        aria-label={`Copy ${contact.label}`}
                        title={isCopied ? 'Copied!' : `Copy ${contact.label}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950/60 text-zinc-400 transition hover:border-cyan-500/50 hover:text-cyan-400"
                      >
                        {isCopied ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    )}
                    <a
                      href={contact.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      aria-label={`Open ${contact.label}`}
                      className="inline-flex h-8 w-8 items-center justify-center text-zinc-500 transition group-hover:text-cyan-400"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              );
            }

            return null;
          })}
        </div>
      </div>
    </section>
  );
}
