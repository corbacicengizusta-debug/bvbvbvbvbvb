export type TemplateProduct = {
  id: number;
  title: string;
  slug: string;
  category: string;
  price: string;
  image: string;
  description: string;
  templateType:
    | 'dating'
    | 'letgo'
    | 'sahibinden'
    | 'generic'
    | 'mobile_ecommerce'
    | 'mobile_fitness'
    | 'mobile_appointment'
    | 'mobile_delivery'
    | 'mobile_realestate'
    | 'mobile_dating'
    | 'mobile_transport'
    | 'mobile_service'
    | 'mobile_travel'
    | 'integration'
    | 'ai_script'
    | 'automation'
    | 'saas'
    | 'wordpress'
    | 'seo_design'
    | 'bot'
    | 'flutter_app'
    | 'fintech'
    | 'nocode'
    | 'react_template'
    | 'ecommerce_system'
    | 'startup'
    | 'corporate'
    | 'service'
    | 'media'
    | 'food';
  keywords: string;
};

export const allProducts: TemplateProduct[] = [
  {
    id: 1,
    title: 'LoveConnect Arkadaşlık Sitesi - SEO Uyumlu Flört Platformu Scripti',
    slug: 'arkadasliksitesiv1',
    category: 'Arkadaşlık',
    price: '₺25.000',
    image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=900&q=80',
    description: 'Modern konum bazlı flört sitesi yazılımı. SEO uyumlu, mobil responsive (mobile-first) ve hızlı açılan arkadaşlık uygulaması arayanlar için en iyi çözüm.',
    templateType: 'dating',
    keywords: 'arkadaşlık sitesi scripti, flört platformu yazılımı, mobil uyumlu, SEO uyumlu arkadaşlık sitesi, dating web tasarım, sevgili bulma sitesi',
  },
  {
    id: 2,
    title: 'Letgo Benzeri İkinci El İlan Portalı - Hızlı Satış Scripti Yaptırma',
    slug: 'zetgoclonev1',
    category: '2.El İlan (Hızlı)',
    price: '₺32.000',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
    description: 'Letgo benzeri ilan portalı oluşturmak isteyenlere özel hızlı ikinci el ilan platformu demo şablonu. Ürün yükleme, kategori filtresi ve modern arayüz ile e-ticaret pazar yeri scripti.',
    templateType: 'letgo',
    keywords: 'ikinci el ilan scripti, letgo clone script, pazar yeri yazılımı, ilan portalı satın al, hızlı ilan sitesi, satış platformu projesi',
  },
  {
    id: 3,
    title: 'Sahibinden Tarzı Emlak ve Oto İlan Scripti - Gelişmiş Seri İlan Portalı',
    slug: 'sahibindenclonev1',
    category: 'Seri İlan (Detaylı)',
    price: '₺45.000',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
    description: 'Sahibinden tarzı ilan portalı yazılımı ile kendi pazar yerinizi kurun. Gelişmiş filtreleme ve detaylı ilan görünümü ile emlak, oto galeri pazarı için ideal seri ilan scripti.',
    templateType: 'sahibinden',
    keywords: 'sahibinden clone scripti, emlak ilan scripti, oto ilan portalı, araç satış sitesi yazılımı, detaylı filtreleme modülü',
  },
  {
    id: 4,
    title: 'Yapay Zeka Eşleştirmeli VIP Flört Scripti - Dating Uygulaması',
    slug: 'arkadasliksitesiv2',
    category: 'Arkadaşlık',
    price: '₺38.500',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    description: 'Yapay zeka (AI) algoritmalı eşleştirme ve kişilik testi destekli arkadaşlık sitesi. VIP üyelik ve premium kullanıcı arayüzü ile yüksek gelirli dating projesi başlatın.',
    templateType: 'dating',
    keywords: 'yapay zeka flört sitesi, yapay zeka eşleştirme scripti, arkadaşlık sitesi demo, premium dating platformu, dating app tasarımı',
  },
  {
    id: 5,
    title: 'Hızlı İlan Pazaryeri Scripti - Lokasyon Bazlı Alışveriş Sitesi',
    slug: 'zetgoclonev2',
    category: '2.El İlan (Hızlı)',
    price: '₺28.000',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80',
    description: 'Minimalist (Neo-brütalizm çizgileri taşıyan) hızlı ikinci el ilan sitesi demo. Harita (lokasyon) destekli alışveriş ve mobil öncelikli hızlı ürün yükleme yazılımı.',
    templateType: 'letgo',
    keywords: 'hızlı ilan sitesi scripti, lokasyon bazlı alışveriş, letgo benzeri script, mobil ilan platformu, e-ticaret ilan pazarı',
  },
  {
    id: 6,
    title: 'Kurumsal Mağaza Destekli İlan Portalı Scripti - Gelişmiş Pazar Yeri',
    slug: 'sahibindenclonev2',
    category: 'Seri İlan (Detaylı)',
    price: '₺55.000',
    image: 'https://images.unsplash.com/photo-1512403754473-2785561399cf?auto=format&fit=crop&w=900&q=80',
    description: 'Mağaza açabilme modüllü kurumsal ilan portalı yazılımı. Kullanıcıların sanal mağaza oluşturabildiği, güvenli ve detaylı B2B/B2C emlak ve araç seri ilan şablonu.',
    templateType: 'sahibinden',
    keywords: 'mağaza destekli ilan portalı, kurumsal pazar yeri scripti, sahibinden clone, emlak ilan scripti, sanal mağaza scripti',
  },
  {
    id: 7,
    title: 'Doğrulanmış Profilli Elit Dating Scripti - Evlilik ve Flört Sitesi',
    slug: 'arkadasliksitesiv3',
    category: 'Arkadaşlık',
    price: '₺42.000',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
    description: 'Evlilik ve ciddi ilişkiler için SMS & kimlik doğrulamalı elit dating yazılımı. Güven odaklı, prestijli kullanıcı deneyimi (UX) sunan özel arkadaşlık web tasarımı.',
    templateType: 'dating',
    keywords: 'evlilik sitesi scripti, vip flört sitesi, ciddi arkadaşlık scripti, doğrulanmış profil yazılımı, elite dating web tasarım',
  },
  {
    id: 8,
    title: 'E-Ticaret Scripti Hazır Sistem - Güçlü Pazaryeri',
    slug: 'eticaret-hazir-sistem',
    category: 'E-Ticaret',
    price: '₺35.000',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80',
    description: 'Kapsamlı sepet yönetimi, varyasyon sistemi, iyzico hazır ödeme entegrasyonu ile satışa hazır B2C e-ticaret scripti hazır sistem.',
    templateType: 'ecommerce_system',
    keywords: 'e ticaret scripti hazır sistem, kolay satış sitesi, hazır eticaret, 2026 pazar yeri',
  },
  {
    id: 9,
    title: 'Yapay Zeka Website Oluşturma Scripti (AI Builder)',
    slug: 'ai-web-builder',
    category: 'AI Builder',
    price: '₺65.000',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
    description: 'Sadece prompt girerek site tasarlayan, "yapay zeka website oluşturma" ve "ai web tasarım aracı" çözümlerini bir araya getiren otomatik site kurma scripti.',
    templateType: 'ai_script',
    keywords: 'yapay zeka website oluşturma, ai web tasarım aracı, otomatik site kurma scripti, modern web tasarım trendleri 2026',
  },
  {
    id: 10,
    title: 'Hazır Website Scriptleri 2026 - No Code Website Oluşturma Modülü',
    slug: 'hazir-site-nocode',
    category: 'Web Tasarım',
    price: '₺18.500',
    image: 'https://images.unsplash.com/photo-1550439062-609e1531270e?auto=format&fit=crop&w=900&q=80',
    description: 'Sürükle bırak mantığıyla "no code website oluşturma" imkanı veren, ajansların en çok tercih ettiği 2026 standartlarında hazır website scriptleri.',
    templateType: 'nocode',
    keywords: 'hazır website scriptleri 2026, no code website oluşturma, kolay site kurma, hazır şablon, ajans alt yapısı',
  },
  {
    id: 11,
    title: 'Mobil E-Ticaret Uygulaması - iOS / Android Hızlı Çözüm',
    slug: 'eticaretappv1',
    category: 'E-Ticaret Mobil',
    price: '₺45.000',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
    description: 'Flutter ile geliştirilmiş yüksek performanslı çapraz platform mobil e-ticaret uygulaması. Ürün kataloğu, ödeme dahil anahtar teslim.',
    templateType: 'mobile_ecommerce',
    keywords: 'e-ticaret mobil uygulama fiyatları, flutter uygulama geliştirme, online mağaza app yaptırma',
  },
  {
    id: 12,
    title: 'Kullanıcı Deneyimi UX UI Trendleri: Dark Mode Website Tasarımı',
    slug: 'dark-mode-ux-ui',
    category: 'Web Tasarım',
    price: '₺22.000',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
    description: '2026 kullanıcı deneyimi UX UI trendleri ile hazırlanan, kusursuz dark mode website tasarımı sunan yaratıcı portföy / firma scripti.',
    templateType: 'seo_design',
    keywords: 'dark mode website tasarımı, kullanıcı deneyimi ux ui trendleri, freelance web tasarım hizmeti, modern web tasarım trendleri 2026',
  },
  {
    id: 13,
    title: 'React Website Template - Vite Hazır Site Şablonu',
    slug: 'react-vite-template',
    category: 'Teknoloji',
    price: '₺14.000',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80',
    description: 'Geliştiriciler için component bazlı React website template çözümü. En güncel Vite hazır site şablonu ile projelerinize anında başlayın.',
    templateType: 'react_template',
    keywords: 'react website template, vite hazır site şablonu, frontend template, geliştirici script, modern component',
  },
  {
    id: 14,
    title: 'Tek Sayfa Website Tasarımı & Startup Website Tasarım Fikirleri',
    slug: 'startup-tek-sayfa',
    category: 'Web Tasarım',
    price: '₺16.500',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    description: 'Yeni nesil girişimler için "startup website tasarım fikirleri" ilhamıyla kodlanmış efsanevi tek sayfa website tasarımı (One-Page) template.',
    templateType: 'startup',
    keywords: 'tek sayfa website tasarımı, startup website tasarım fikirleri, landing page tasarım örnekleri',
  },
  {
    id: 15,
    title: 'Yapay Zeka İçerik Üretme Aracı - AI Makale Yazılımı',
    slug: 'ai-icerik-botu',
    category: 'Otomasyon / AI',
    price: '₺32.000',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=900&q=80',
    description: 'OpenAI API veya Gemini tabanlı, sitenize özel "yapay zeka içerik üretme aracı" entegreli bot sistemi. SEO odaklı blog oluşturur.',
    templateType: 'ai_script',
    keywords: 'yapay zeka içerik üretme aracı, Yapay zeka içerik botu, AI makale scripti, SEO yapay zeka entegrasyonu',
  },
  {
    id: 16,
    title: 'AI Chatbot Entegrasyonu Website (Müşteri Hizmetleri AI)',
    slug: 'ai-chatbot-entegrasyon',
    category: 'Entegrasyon',
    price: '₺22.500',
    image: 'https://images.unsplash.com/photo-1596524430615-b46475ddff6e?auto=format&fit=crop&w=900&q=80',
    description: 'Müşteri hizmetleri yükünüzü bitirecek, kendi verilerinizle eğitilmiş (RAG) AI Chatbot entegrasyonu website arayüz paketi.',
    templateType: 'ai_script',
    keywords: 'ai chatbot entegrasyonu website, yapay zeka müşteri temsilcisi, canlı destek botu, ai chatbot kurulumu',
  },
  {
    id: 17,
    title: 'SEO Uyumlu WordPress Tema 2026 - Hızlı Açılan Website Teması',
    slug: 'izmir-kurumsal-v1',
    category: 'Kurumsal',
    price: '₺16.000',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80',
    description: 'LCP testlerinden %100 alan "hızlı açılan website teması" mimarisinde devrim niteliğinde kurumsal "seo uyumlu wordpress tema 2026" sürümü.',
    templateType: 'wordpress',
    keywords: 'seo uyumlu wordpress tema 2026, hızlı açılan website teması, mobil uyumlu website temaları, wordpress hız eklentisi, LCP optimizasyonu',
  },
  {
    id: 18,
    title: 'Landing Page Tasarım Örnekleri: Dönüşüm Odaklı Ajans Sayfası',
    slug: 'landing-page-ornek',
    category: 'Web Tasarım',
    price: '₺15.000',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=80',
    description: 'Reklam kampanyalarınız için harika "landing page tasarım örnekleri" içeren, A/B testine hazır dönüşüm canavarı modern açılış sayfası.',
    templateType: 'seo_design',
    keywords: 'landing page tasarım örnekleri, freelance web tasarım hizmeti, reklam odaklı landing page, google ads uyumlu site',
  },
  {
    id: 19,
    title: 'SaaS Abonelik ve Faturalandırma Yönetim Sistemi',
    slug: 'saas-abonelik-sistemi',
    category: 'SaaS',
    price: '₺60.000',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
    description: 'Kendi SaaS girişiminizi kurmanız için iyzico ve Stripe destekli, katmanlı yetkilendirme sunan hazır SaaS sistemi (Boilerplate).',
    templateType: 'saas',
    keywords: 'SaaS abonelik sistemi, B2B SaaS altyapısı, Stripe entegreli SaaS sistemi, abonelik yönetim yazılımı',
  },
  {
    id: 20,
    title: 'Otomatik Video Kurgu Scripti - YouTube Shorts & TikTok Botu',
    slug: 'otomatik-video-scripti',
    category: 'Otomasyon / AI',
    price: '₺45.000',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=900&q=80',
    description: 'Uzun videoları bölüp alt yazı ekleyerek Reels, Shorts ve TikTok için "viral olmaya hazır" otomatik video kurgu scripti.',
    templateType: 'automation',
    keywords: 'Otomatik video kurgu scripti, Shorts kurgu botu, TikTok video bot scripti, yapay zeka kurgu yazılımı',
  },
  {
    id: 21,
    title: 'Fintech Cüzdan (Wallet) ve Kripto Alım Satım Uygulaması Yaptırma',
    slug: 'fintech-cuzdan-mobil',
    category: 'Finans Uygulamaları',
    price: '₺120.000',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=900&q=80',
    description: 'Gerçek zamanlı grafikler, para transferi (P2P) ve yüksek güvenlikli şifreleme alt yapısına sahip yepyeni Fintech Cüzdan mobil uygulaması.',
    templateType: 'fintech',
    keywords: 'Fintech cüzdan uygulaması, dijital cüzdan geliştirme, Super App tasarımı, e-cüzdan',
  },
  {
    id: 22,
    title: 'Trendyol Go/Yemeksepeti Clone - Süper Kurye & Sipariş Uygulaması',
    slug: 'kuryeappv1',
    category: 'Sipariş & Lojistik Mobil',
    price: '₺55.000',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80',
    description: 'Canlı GPS kurye takibi sunan, restoran-müşteri-kurye panelli lojistik ve yemek sipariş uygulaması. Super App yapısında.',
    templateType: 'mobile_delivery',
    keywords: 'Super App (Süper Uygulama) tasarımı, yemek sipariş app, teslimat uygulaması scripti',
  },
  {
    id: 23,
    title: 'Kurumsal Rent A Car Scripti - Oto Kiralama Yazılımı',
    slug: 'rent-a-car-scripti',
    category: 'Kurumsal',
    price: '₺25.000',
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=900&q=80',
    description: 'Online rezervasyon modüllü, gelişmiş araç yönetim paneline sahip, SEO uyumlu oto kiralama scripti ve rent a car yazılımı.',
    templateType: 'corporate',
    keywords: 'rent a car scripti, oto kiralama yazılımı, araç kiralama sitesi, rezervasyon sistemi',
  },
  {
    id: 24,
    title: 'Klinik ve Doktor Randevu Sistemi - Sağlık Turizmi Web Sitesi',
    slug: 'doktor-randevu-sistemi',
    category: 'Hizmet',
    price: '₺30.000',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=900&q=80',
    description: 'Sağlık turizmi acenteleri ve özel klinikler için WhatsApp entegreli, çoklu dil destekli online doktor randevu sistemi.',
    templateType: 'service',
    keywords: 'doktor randevu sistemi, sağlık turizmi web sitesi, klinik web tasarımı, hastane otomasyon scripti',
  },
  {
    id: 25,
    title: 'Gelişmiş Haber Sitesi Yazılımı - Haber Scripti 2026',
    slug: 'haber-sitesi-scripti',
    category: 'Medya & Haber',
    price: '₺40.000',
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=900&q=80',
    description: 'Google News uyumlu, AMP destekli, yüksek trafik kaldırabilen, reklam yerleşim optimizasyonlu gelişmiş haber sitesi yazılımı.',
    templateType: 'media',
    keywords: 'haber sitesi scripti, google news uyumlu site, haber yazılımı fiyatları, medya haber portalı',
  },
  {
    id: 26,
    title: 'Nakliyat ve Lojistik Web Sitesi Tasarımı - SEO Uyumlu',
    slug: 'nakliyat-web-sitesi',
    category: 'Hizmet',
    price: '₺16.000',
    image: 'https://images.unsplash.com/photo-1542382156909-9ae37b3f56fd?auto=format&fit=crop&w=900&q=80',
    description: 'Evden eve nakliyat firmaları için yerel SEO (Local SEO) optimizasyonlu, teklif formlu ve hızlı açılan nakliyat web sitesi tasarımı.',
    templateType: 'service',
    keywords: 'nakliyat web sitesi, lojistik site tasarımı, evden eve nakliyat scripti, kurumsal nakliye sitesi',
  }
];

export const getProductsByCategory = (category: string) => {
  if (category === 'Tümü') return allProducts;
  return allProducts.filter((product) => product.category === category);
};

export const categories = ['Tümü', ...Array.from(new Set(allProducts.map((p) => p.category)))];
