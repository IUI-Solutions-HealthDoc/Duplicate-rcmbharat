import { getContent } from "@/lib/content";

export default async function Footer() {
  const { logo, logoAlt, footer } = await getContent("site");
  return (
    <footer className="bg-[#0A2540] py-10 text-[14px] text-[#94A3B8] sm:py-12">
      <div className="mx-auto max-w-[1180px] px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-8 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <a
              href="/"
              className="inline-block rounded-md bg-white p-2 shadow-sm transition-opacity hover:opacity-95"
            >
              <img
                src={logo}
                alt={logoAlt}
                className="h-8 w-auto object-contain"
              />
            </a>

            <p className="mt-3 max-w-[280px] text-xs leading-relaxed text-[#94A3B8]">
              {footer.about}
            </p>
          </div>

          {/* Navigate */}
          <div>
            <h5 className="mb-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[#64748B]">
              Navigate
            </h5>

            <ul className="flex flex-col gap-2 text-[13.5px]">
              {footer.navigate.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h5 className="mb-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[#64748B]">
              Services
            </h5>

            <ul className="flex flex-col gap-2 text-[13.5px]">
              {footer.services.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Social */}
          <div>
            <h5 className="mb-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[#64748B]">
              Get in touch
            </h5>

            <ul className="flex flex-col gap-2 text-[13.5px]">
              <li>
                <a href={footer.emailHref} className="transition-colors hover:text-white">
                  {footer.email}
                </a>
              </li>
              <li>
                <a href={footer.phoneHref} className="transition-colors hover:text-white">
                  {footer.phone}
                </a>
              </li>
              <li className="whitespace-pre-line text-xs leading-relaxed text-[#94A3B8]">{footer.address}</li>
            </ul>

            {/* Social Media */}
            <div className="mt-6">
              <h5 className="mb-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[#64748B]">
                Follow us
              </h5>

              <div className="flex items-center gap-3">
                {/* LinkedIn */}
                <a
                  href={footer.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="RCM Bharat on LinkedIn"
                  className="group flex h-9 w-9 items-center justify-center border border-white/10 bg-white/5 transition-all duration-300 hover:border-[#0A66C2] hover:bg-[#0A66C2]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4 text-[#94A3B8] transition-colors group-hover:text-white"
                    aria-hidden="true"
                  >
                    <path d="M20.45 20.45h-3.56v-5.58c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.68H9.35V8.99h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.61 0 4.28 2.37 4.28 5.45v6.3zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM3.56 20.45h3.57V8.99H3.56v11.46z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href={footer.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="RCM Bharat on Instagram"
                  className="group flex h-9 w-9 items-center justify-center border border-white/10 bg-white/5 transition-all duration-300 hover:border-[#E1306C] hover:bg-[#E1306C]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-4 w-4 text-[#94A3B8] transition-colors group-hover:text-white"
                    aria-hidden="true"
                  >
                    <rect
                      x="3"
                      y="3"
                      width="18"
                      height="18"
                      rx="5"
                    />

                    <circle cx="12" cy="12" r="4" />

                    <circle
                      cx="17.5"
                      cy="6.5"
                      r="1"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-4 text-[12px] text-[#64748B]">
          <span>{footer.copyright}</span>

          <span>{footer.note}</span>
        </div>
      </div>
    </footer>
  );
}