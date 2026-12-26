import type { APIRoute } from 'astro';
import treatments from '../data/treatments.json';
import blogPosts from '../data/blog-posts.json';

const SITE = 'https://birimdent.com';

export const GET: APIRoute = () => {
  const lines: string[] = [
    '# Birim Dent Ağız ve Diş Sağlığı Polikliniği',
    '',
    '> Ankara Çankaya Mustafa Kemal Mahallesi’nde Uzm. Dt. Ceren Su Demirtaş liderliğinde hizmet veren, biyomimetik ve koruyucu diş hekimliği odaklı modern ağız ve diş sağlığı polikliniği.',
    '',
    '## Kurumsal Bilgiler',
    '- **Kurum Adı:** Birim Dent Ağız ve Diş Sağlığı Polikliniği',
    '- **Kurucu & Periodontoloji Uzmanı:** Uzm. Dt. Ceren Su Demirtaş',
    '- **Adres:** Mustafa Kemal Mah. 2139. Cad. No: 2/14, 06510 Çankaya / Ankara, Türkiye',
    '- **Telefon:** +90 312 486 03 60 / +90 542 486 03 90',
    '- **E-posta:** info@birimdent.com',
    '- **Çalışma Saatleri:** Pazartesi – Cuma 09:00–18:00, Cumartesi 10:00–15:00',
    '- **Web Sitesi:** https://birimdent.com',
    '- **Sitemap:** https://birimdent.com/sitemap.xml',
    '',
    '## Ana Sayfalar',
    `- [Anasayfa](${SITE}/): Poliklinik genel tanıtım, 8 ana tedavi branşı ve randevu`,
    `- [Çankaya Diş Hizmetleri](${SITE}/cankaya-dis-hizmetleri/): Tüm uzmanlık branşları ve tedavi rehberi`,
    `- [Hakkımızda](${SITE}/cankaya-dis-klinigi-birim-dent/): Klinik yaklaşımı, dijital donanım ve poliklinik galerisi`,
    `- [Ağız ve Diş Sağlığı Rehberi (Blog)](${SITE}/cankaya-dis-sagligi-rehberi/): Kanıta dayalı güncel klinik makaleler`,
    `- [İletişim & Randevu](${SITE}/cankaya-dis-klinigi-iletisim/): Harita, yol tarifi ve online randevu talebi`,
    `- [KVKK Aydınlatma ve Yasal Metinler](${SITE}/kvkk-aydinlatma-metni/): 6698 sayılı KVKK aydınlatma, açık rıza, gizlilik ve PDF başvuru formu`,
    '',
    '## Tedavi ve Hizmet Rehberleri',
    ...treatments.map((t) => `- [${t.title}](${SITE}/${t.slug}/)`),
    '',
    '## Blog ve Hasta Bilgilendirme Yazıları',
    ...blogPosts.map((p) => `- [${p.title}](${SITE}/${p.slug}/)`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
