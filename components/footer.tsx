import Image from "next/image";
import Link from "next/link";
import { Linkedin, Instagram, Mail, MessageCircle } from "lucide-react";

import { CurrentYear } from "@/components/current-year";
import { WHATSAPP_CONTACT_URL } from "@/lib/whatsapp";
import { Reveal } from "@/components/reveal";

const INSTAGRAM_URL = "https://www.instagram.com/macno.cl";
const CONTACT_EMAIL = "equipo@macno.cl";

const SOCIAL_CLASS =
  "flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-foreground ring-1 ring-white/10 transition-colors hover:bg-primary hover:text-primary-foreground hover:ring-primary";

const FOOTER_LINKS = {
  Servicios: [
    { label: "Packs", href: "/#servicios" },
    { label: "Caso real", href: "/#caso" },
  ],
  Información: [
    { label: "Cómo trabajo", href: "/#proceso" },
    { label: "Preguntas frecuentes", href: "/#preguntas" },
    { label: "Contacto", href: "/#contacto" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal variant="stagger" className="grid grid-cols-2 gap-10 md:grid-cols-3">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="mb-4 flex items-center gap-2" aria-label="Macno, ir al inicio">
              <Image
                src="/images/logo-macno.png"
                alt="Logo de Macno"
                width={27}
                height={20}
                className="h-5 w-auto object-contain"
              />
              <span className="font-display text-lg font-semibold tracking-tight text-foreground">Macno</span>
            </Link>
            <p className="mb-5 text-sm text-muted-foreground">
              Google Maps, páginas web y clientes nuevos para negocios en Chile, con resultados que puedes ver.
            </p>
            <div className="flex items-center gap-3">
              {/* LinkedIn sin enlace por ahora */}
              <span aria-label="Macno en LinkedIn" className={SOCIAL_CLASS}>
                <Linkedin className="h-4 w-4" />
              </span>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Macno en Instagram"
                className={SOCIAL_CLASS}
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={WHATSAPP_CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Escribirle a Macno por WhatsApp"
                className={SOCIAL_CLASS}
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-5 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <Mail className="h-4 w-4" />
              {CONTACT_EMAIL}
            </a>
          </div>

          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="mb-4 text-sm font-semibold text-foreground">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>

        <div className="mt-12 border-t border-white/[0.07] pt-8 text-center text-xs text-muted-foreground">
          &copy; <CurrentYear buildYear={new Date().getFullYear()} /> Macno. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
