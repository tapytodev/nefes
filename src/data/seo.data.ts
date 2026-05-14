export type Locale = 'tr_TR' | 'en_US';

export interface SeoOrganization {
  name: string;
  logo: string;
  description?: string;
  sameAs?: string[];
  contact?: { email?: string; telephone?: string; address?: string };
}

export interface SeoData {
  siteName: string;
  title: string;
  titleTemplate: string;
  description: string;
  keywords: string[];
  siteUrl: string;
  locale: Locale;
  author: string;
  themeColor: string;
  twitter?: { handle?: string; card?: 'summary' | 'summary_large_image' };
  organization?: SeoOrganization;
  routes?: string[];
}

export const seoData: SeoData = {
  siteName: 'Nefes Atölyesi',
  title: 'Nefes Atölyesi — Yoga & Mindfulness Stüdyosu',
  titleTemplate: '%s · Nefes Atölyesi',
  description:
    'Kadıköy\'de yoga, mindfulness ve nefes çalışması. Hatha, Vinyasa, Yin, hamile yogası ve özel dersler. Sessiz bir alanda kendine dön.',
  keywords: [
    'yoga kadıköy',
    'mindfulness istanbul',
    'pranayama',
    'hamile yogası',
    'vinyasa flow',
    'yin yoga',
    'nefes atölyesi',
  ],
  siteUrl: 'https://nefesatolyesi.tapy.dev',
  locale: 'tr_TR',
  author: 'Nefes Atölyesi',
  themeColor: '#7C8B6F',
  twitter: { card: 'summary_large_image' },
  organization: {
    name: 'Nefes Atölyesi',
    logo: '/icon',
    description: 'Kadıköy\'de yoga, mindfulness ve nefes çalışması stüdyosu.',
    sameAs: ['https://instagram.com/nefesatolyesi'],
    contact: {
      email: 'merhaba@nefesatolyesi.com',
      telephone: '+905551234567',
      address: 'Bağdat Caddesi No:123, Kadıköy / İstanbul',
    },
  },
  routes: ['/', '/hakkimizda', '/iletisim'],
};
