import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const faqs = [
  {
    question: "PROFESYONEL WEB SİTESİ FİYATLARI NE KADAR?",
    answer: "Profesyonel web sitesi fiyatları, projenin kapsamına, tasarımın özgünlüğüne, kullanılacak teknoloji altyapısına ve eklenecek özel fonksiyonlara göre değişiklik gösterir. Standart paketlerimiz 15.000 TL'den başlarken, özel ve kapsamlı projelerde bütçe projelendirilir."
  },
  {
    question: "WEB SİTEM GOOGLE'DA İLK SAYFAYA ÇIKAR MI?",
    answer: "Evet, yaptığımız tüm siteler SEO (Arama Motoru Optimizasyonu) altyapısına uygun kodlanır. Ancak Google'da ilk sayfada çıkmak rekabet durumuna ve sürekli yapılacak SEO çalışmalarına bağlıdır. Başarılı olmak için kaliteli içerik ve doğru strateji gereklidir."
  },
  {
    question: "GOOGLE'DA İLK SAYFAYA NE ZAMAN ÇIKARIM?",
    answer: "SEO uyumlu kodlama ile projenin indexlenmesi genellikle 1-2 hafta sürer. İlk sayfalara yükselme ise sektördeki rekabete ve yapılacak uzun vadeli (3-6 ay) SEO çalışmalarına göre farklılık gösterir."
  },
  {
    question: "SEO NEDİR? NASIL YAPILIR? ETKİSİ NE ZAMAN GÖRÜNÜR?",
    answer: "SEO (Search Engine Optimization), web sitenizin arama motorlarında daha görünür olmasını sağlayan teknik ve içerik optimizasyonlarının bütünüdür. Site içi (On-Page) ve Site dışı (Off-Page) olarak yapılır. Etkileri genellikle 3 ile 6 ay arasında istikrarlı bir şekilde görülmeye başlar."
  },
  {
    question: "WEB SİTESİNDE YILLIK ÖDEME OLUYOR MU?",
    answer: "Evet, web sitenizin internette yayında kalabilmesi için alan adı (domain) ve barındırma (hosting/sunucu) hizmetlerinin her yıl yenilenmesi gerekmektedir. Yeni paketlerimizde ilk yıl bu hizmetler fiyatlara dahildir."
  },
  {
    question: "WEB SİTESİ FİYATLARI NEYE GÖRE BELİRLENİR?",
    answer: "Web sitesi fiyatları; sayfa sayısına, tasarımın özel (custom) olup olmadığına, e-ticaret özelliklerine, dil seçeneğine, entegrasyon (ERP, API, ödeme vb.) gereksinimlerine ve içerik yönetim sisteminin kapsamına göre belirlenir."
  },
  {
    question: "EN UCUZ WEB SİTESİ NE KADAR?",
    answer: "En ucuz ve hızlı çözümlerimiz hazır web şablonları olup, tek sayfa (landing page) formatındaki siteler ortalama 12.000 TL'den başlamaktadır. Tüm işlevlerin hızla yayına alınmasını sağlar."
  },
  {
    question: "E-TİCARET WEB TASARIM FİYATLARI NE KADAR?",
    answer: "E-ticaret sistemleri ürün varyasyonlarına, stok modüllerine ve ödeme altyapısına göre değişir. Güvenli online satış sitelerinin kurulum maliyeti genellikle 35.000 TL'den başlayarak ölçeğe göre artar."
  },
  {
    question: "WORDPRESS WEB SİTESİ FİYATLARI NE KADAR?",
    answer: "SEO uyumlu, özel temalı ve eklentileri (Premium) kurulmuş standart WordPress web siteleri için hazırladığımız özel paketlerimiz 16.000 TL civarından başlamaktadır."
  },
  {
    question: "WEB TASARIM AJANSI",
    answer: "Web tasarım ajansı olarak, firmaların kurumsal kimliklerini internet dünyasına başarıyla taşır; arayüz tasarımı (UI/UX), yazılım, SEO ve dijital pazarlama süreçlerini anahtar teslim yönetiriz."
  },
  {
    question: "HAZIR WEB SİTESİ FİYATLARI",
    answer: "Hazır şablonlarda veya önceden kodlanmış sistemlerde maliyet daha ekonomiktir. Sektörünüze uygun no-code/low-code sistemler 16.000 - 25.000 TL arasında konumlanmaktadır."
  },
  {
    question: "TEK SAYFA WEB SİTESİ FİYATLARI",
    answer: "Startup projeleri, hizmet tanıtımları ve reklam odaklı ürün lansmanları için kullandığımız dönüşüm odaklı tek sayfa (One-Page) sitelerin maliyeti 15.000 TL - 20.000 TL arasındadır."
  },
  {
    question: "YURTDIŞI İNTERNET SİTESİ FİYATLARI",
    answer: "Çokyabancı dilli, yurtdışı kitleye uygun sunucu lokasyonuna sahip global e-ihracat veya kurumsal projeler için maliyetler kur bazında veya ek yerelleştirmelere göre şekillenip minimum 2.500$ seviyelerinden başlar."
  },
  {
    question: "AMERİKA'DA (USA) WEB SİTESİ FİYATLARI",
    answer: "Amerika pazarını hedefleyen siteler, oradaki regülasyonlar (ADA vb.), yüksek hızlı CDN ağları ve ABD merkezli ödeme yöntemleriyle (Stripe vb.) entegre olarak kurulduğundan özel projelendirilir."
  },
  {
    question: "İNTERNET SİTESİ FİRMALARI",
    answer: "Doğru ajansı seçmek uzun soluklu dijital strateji için kritiktir. Destek süreci sağlayan, temiz kod yazan, SEO odaklı olan ve tasarım vizyonu yüksek firmalar projelerinizi her zaman ileriye taşır."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#1a1a1a] text-white py-24 px-6 lg:px-12">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-black mb-12 text-[#ff4d29] uppercase tracking-wide">
          SIK SORULAN SORULAR
        </h2>

        <div className="flex flex-col border-t border-[#333]">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="border-b border-[#333]">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center gap-4 py-5 text-left focus:outline-none hover:bg-black/20 px-4 transition-colors"
                >
                  <span className="text-[#ff4d29] shrink-0">
                    {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </span>
                  <span className="font-bold text-[15px] sm:text-[17px] tracking-wide uppercase leading-tight">
                    {faq.question}
                  </span>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-12 pb-6 pt-2 text-[#ccc] leading-relaxed text-sm md:text-base">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
