export const contactData = {
  phone: "0555 123 45 67",
  phoneIntl: "+905551234567",
  whatsappNumber: "905551234567",
  whatsappMessage: "Merhaba, Nefes Atölyesi hakkında bilgi almak istiyorum.",
  email: "merhaba@nefesatolyesi.com",
  address: "Bağdat Caddesi No:123, Kadıköy / İstanbul",
  instagram: {
    handle: "@nefesatolyesi",
    url: "https://instagram.com/nefesatolyesi",
  },
  hours: [
    { day: "Hafta içi", time: "07:00 — 21:00" },
    { day: "Cumartesi", time: "09:00 — 18:00" },
    { day: "Pazar", time: "09:00 — 14:00" },
  ],
} as const;

export const whatsappHref = `https://wa.me/${contactData.whatsappNumber}?text=${encodeURIComponent(contactData.whatsappMessage)}`;
