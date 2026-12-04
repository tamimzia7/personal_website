import { ArrowUpRight, Check, Copy, Download, Mail, Send } from "lucide-react";
import { useRef, useState } from "react";
import { site } from "../../data/site";
import { buttonStyles } from "../ui/buttonStyles";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

type FormStatus = "idle" | "ready" | "invalid";

export function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [copied, setCopied] = useState(false);
  const timeout = useRef<number | null>(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      if (timeout.current) window.clearTimeout(timeout.current);
      timeout.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setStatus("invalid");
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry — ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus("ready");
  };

  return (
    <section id="contact" className="relative scroll-mt-24 border-t border-ivory/10 py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          index="05"
          label="Contact"
          title={
            <>
              Let&apos;s make something <span className="italic text-bronze">considered.</span>
            </>
          }
          description="For project enquiries, collaborations or a straightforward conversation about full-stack work, the door is open."
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="border-b border-ivory/10 pb-8">
                <p className="eyebrow text-brass/75">Direct</p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-4 inline-flex items-end gap-3 font-serif text-[clamp(1.6rem,3.4vw,2.4rem)] leading-none text-ivory transition-colors hover:text-brass"
                >
                  {site.email}
                  <ArrowUpRight className="mb-1.5 h-5 w-5 shrink-0 text-brass/70" aria-hidden="true" />
                </a>
                <div className="mt-4 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-sand transition-colors hover:text-ivory"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {copied ? "Copied" : "Copy address"}
                  </button>
                  <span className="h-3 w-px bg-ivory/15" aria-hidden="true" />
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-sand transition-colors hover:text-ivory"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Open mail
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="mt-8 border border-ivory/10 bg-charcoal/50 p-6">
                <p className="eyebrow text-brass/75">The CV</p>
                <p className="mt-3 text-sm leading-relaxed text-sand">
                  A concise, print-ready overview of the verified profile and core stack.
                </p>
                <a
                  href={site.cvPath}
                  download
                  className={buttonStyles({ variant: "outline", size: "sm", className: "mt-5" })}
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download CV
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-8 flex items-start gap-4 border-t border-ivory/10 pt-6">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                <p className="text-xs leading-relaxed text-sand">
                  The contact form prepares an email in your own mail application. Nothing is
                  stored or sent to a third party.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <form
                onSubmit={handleSubmit}
                className="relative overflow-hidden border border-ivory/10 bg-espresso/45 p-6 sm:p-9"
              >
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_100%_0%,rgba(201,164,107,0.08),transparent_55%)]" />
                <div className="relative">
                  <div className="flex items-center justify-between gap-4 border-b border-ivory/10 pb-5">
                    <div>
                      <p className="eyebrow text-brass/75">Correspondence</p>
                      <h3 className="mt-2 font-serif text-2xl text-ivory">Send a note</h3>
                    </div>
                    <span className="hidden text-[9px] uppercase tracking-[0.18em] text-sand/60 sm:block">
                      Opens your mail app
                    </span>
                  </div>

                  <div className="mt-7 grid gap-6 sm:grid-cols-2">
                    <label className="flex flex-col gap-2">
                      <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-sand">
                        Your name
                      </span>
                      <input
                        type="text"
                        name="name"
                        required
                        autoComplete="name"
                        placeholder="Name"
                        className="h-11 w-full border-b border-ivory/15 bg-transparent px-0 text-sm text-ivory placeholder:text-sand/35 transition-colors focus:border-brass focus:outline-none"
                      />
                    </label>
                    <label className="flex flex-col gap-2">
                      <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-sand">
                        Email
                      </span>
                      <input
                        type="email"
                        name="email"
                        required
                        autoComplete="email"
                        placeholder="you@example.com"
                        className="h-11 w-full border-b border-ivory/15 bg-transparent px-0 text-sm text-ivory placeholder:text-sand/35 transition-colors focus:border-brass focus:outline-none"
                      />
                    </label>
                    <label className="flex flex-col gap-2 sm:col-span-2">
                      <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-sand">
                        Message
                      </span>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        placeholder="Tell me about the project, the context and what you have in mind."
                        className="w-full resize-none border-b border-ivory/15 bg-transparent px-0 py-3 text-sm leading-relaxed text-ivory placeholder:text-sand/35 transition-colors focus:border-brass focus:outline-none"
                      />
                    </label>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                    <p aria-live="polite" className="text-[10px] text-sand">
                      {status === "invalid"
                        ? "Please complete every field before sending."
                        : status === "ready"
                          ? "Your mail app should now be open with the message prepared."
                          : "No accounts, no tracking — just a direct message."}
                    </p>
                    <button
                      type="submit"
                      className={buttonStyles({ variant: "primary", size: "md" })}
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send message
                    </button>
                  </div>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
