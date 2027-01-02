import React, { useState } from "react";
import {
  IconBrandGithub,
  IconBrandLetterboxd,
  IconBrandLinkedin,
  IconBrandStrava,
  IconMail,
  IconMapPin,
  IconPhone,
} from "@tabler/icons-react";
import { Reveal, SectionTitle } from "../components/Fx";
import { CONTACT_INFO } from "../data/portfolioData";

const field =
  "w-full px-4 py-3 rounded-xl bg-neutral-950 border border-white/10 text-white placeholder-neutral-600 focus:outline-none focus:border-cyan-400 transition-colors text-sm";

const SOCIALS = [
  {
    label: "GitHub",
    href: CONTACT_INFO.github,
    icon: IconBrandGithub,
    style:
      "border-white/15 bg-neutral-950 text-neutral-200 hover:bg-white hover:text-black hover:border-white",
  },
  {
    label: "LinkedIn",
    href: CONTACT_INFO.linkedin,
    icon: IconBrandLinkedin,
    style:
      "border-[#0077b5]/40 bg-[#0077b5]/10 text-[#4eb1ea] hover:bg-[#0077b5] hover:text-white hover:border-[#0077b5]",
  },
  {
    label: "Email",
    href: `mailto:${CONTACT_INFO.email}`,
    icon: IconMail,
    style:
      "border-cyan-400/35 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-400 hover:text-black hover:border-cyan-400",
  },
  {
    label: "Letterboxd",
    href: CONTACT_INFO.letterboxd,
    icon: IconBrandLetterboxd,
    style:
      "border-[#00e054]/35 bg-[#00e054]/10 text-[#4ade80] hover:bg-[#00e054] hover:text-black hover:border-[#00e054]",
  },
  {
    label: "Strava",
    href: CONTACT_INFO.strava,
    icon: IconBrandStrava,
    style:
      "border-[#fc4c02]/35 bg-[#fc4c02]/10 text-[#ff783c] hover:bg-[#fc4c02] hover:text-white hover:border-[#fc4c02]",
  },
];

const Contact = () => {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const change = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${f.name}`);
    const body = encodeURIComponent(`${f.message}\n\n— ${f.name} (${f.email})`);
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="py-24 bg-black text-white px-6 border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        <SectionTitle kicker="05 / contact" title="Let's build something" />

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <Reveal>
            <h3 className="font-display text-2xl font-medium tracking-normal mb-3">
              Say hello
            </h3>
            <p className="text-neutral-400 mb-8 leading-relaxed">
              Open to internships, collaborations, and interesting problems across web, mobile
              (Flutter &amp; Android), AI/robotics, and security.
            </p>

            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 text-sm">
                <span className="w-9 h-9 rounded-xl border border-white/10 bg-neutral-950 flex items-center justify-center text-cyan-400 shrink-0">
                  <IconMail size={16} />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                    Email
                  </div>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="text-neutral-200 hover:text-cyan-300 transition-colors"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </li>

              <li className="flex items-center gap-3 text-sm">
                <span className="w-9 h-9 rounded-xl border border-white/10 bg-neutral-950 flex items-center justify-center text-cyan-400 shrink-0">
                  <IconPhone size={16} />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                    Phone
                  </div>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="text-neutral-200 hover:text-cyan-300 transition-colors"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </div>
              </li>

              <li className="flex items-center gap-3 text-sm">
                <span className="w-9 h-9 rounded-xl border border-white/10 bg-neutral-950 flex items-center justify-center text-cyan-400 shrink-0">
                  <IconMapPin size={16} />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                    Location
                  </div>
                  <span className="text-neutral-300">{CONTACT_INFO.location}</span>
                </div>
              </li>
            </ul>

            {/* Social pills */}
            <div className="flex flex-wrap gap-3">
              {SOCIALS.map((s) => {
                const Icon = s.icon;
                const isExternal = s.href.startsWith("http");
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm transition-all duration-200 ${s.style}`}
                  >
                    <Icon size={16} />
                    <span>{s.label}</span>
                  </a>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <form
              onSubmit={submit}
              className="rounded-3xl border border-white/10 bg-neutral-950/60 p-6 sm:p-7 space-y-4"
            >
              <input
                className={field}
                name="name"
                placeholder="Your name"
                required
                value={f.name}
                onChange={change}
              />
              <input
                className={field}
                type="email"
                name="email"
                placeholder="Your email"
                required
                value={f.email}
                onChange={change}
              />
              <textarea
                className={field}
                name="message"
                rows="5"
                placeholder="Your message"
                required
                value={f.message}
                onChange={change}
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 rounded-full bg-gradient-to-r from-violet-600 to-cyan-400 text-white text-sm font-medium hover:scale-[1.03] transition-transform"
              >
                Send message
              </button>
            </form>
          </Reveal>
        </div>

        <footer className="mt-20 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-neutral-500">
          <span>© {new Date().getFullYear()} Vishal E S</span>
          <span>Built with React, Three.js &amp; Motion</span>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
