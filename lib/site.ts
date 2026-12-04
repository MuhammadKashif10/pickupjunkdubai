/**
 * Business details. Fill these in to switch the contact buttons on.
 * While a value is null, it is simply not shown (no placeholder text),
 * and WhatsApp buttons point to the contact page instead.
 * Phone and email are also added to the structured data automatically.
 */
export const site = {
  name: 'Pickup Junk Dubai',
  url: 'https://pickupjunkdubai.com',
  domain: 'pickupjunkdubai.com',
  description:
    'Pickup Junk Dubai collects all kinds of junk in Dubai. Contact us to arrange a junk collection.',

  // Shown as written; links are built from the digits. Set to null to hide.
  whatsapp: '+971 55 356 3316' as string | null,
  phone: '+971 55 356 3316' as string | null,
  email: null as string | null, // e.g. 'hello@pickupjunkdubai.com'
  hours: null as string | null, // e.g. 'Mon–Sat, 8am–8pm'
};

export function whatsappHref(): string | null {
  return site.whatsapp ? `https://wa.me/${site.whatsapp.replace(/\D/g, '')}` : null;
}

export function phoneHref(): string | null {
  return site.phone ? `tel:${site.phone.replace(/[^\d+]/g, '')}` : null;
}

export function emailHref(): string | null {
  return site.email ? `mailto:${site.email}` : null;
}
