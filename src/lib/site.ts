/* Central site configuration — the single place to update the name,
 * contact details and links. Fill in the fields marked TODO as soon as
 * Audrey provides the real data. User-facing copy stays in Portuguese. */

export const site = {
  name: "Audrey Machado",
  role: "Fisioterapeuta",
  specialty: "Descompressão Tecidual Global",
  brand: "Fisioterapia Integrativa",

  slogan: "Mais leveza para o corpo. Mais equilíbrio para a vida.",

  instagram: {
    handle: "@audreyfisio",
    url: "https://www.instagram.com/audreyfisio/",
  },

  // TODO: update with Audrey's real data
  whatsapp: {
    // International format, digits only (e.g. 5565999999999)
    number: "",
    // Message pre-filled when the chat opens
    message:
      "Olá, Audrey! Vim pelo site e gostaria de agendar uma sessão de Descompressão Tecidual Global.",
  },
  email: "", // TODO
  address: "", // TODO
  crefito: "", // TODO — professional registration number
} as const;

/** Base path the site is served from (set on GitHub Pages project sites). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefixes a public asset path with the base path so it resolves anywhere. */
export function asset(path: string): string {
  return `${BASE_PATH}${path}`;
}

/** Scheduling link: prefers WhatsApp when available, otherwise Instagram. */
export function schedulingUrl(): string {
  if (site.whatsapp.number) {
    const text = encodeURIComponent(site.whatsapp.message);
    return `https://wa.me/${site.whatsapp.number}?text=${text}`;
  }
  return site.instagram.url;
}

/** Whether a WhatsApp number has been configured. */
export const hasWhatsApp = Boolean(site.whatsapp.number);

/** Anchor links shown in the navbar. Labels are user-facing (Portuguese). */
export const NAV_LINKS = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre" },
  { href: "#tecnica", label: "A Técnica" },
  { href: "#beneficios", label: "Benefícios" },
  { href: "#atendimento", label: "Atendimento" },
  { href: "#contato", label: "Contato" },
] as const;
