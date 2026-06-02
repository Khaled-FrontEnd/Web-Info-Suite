import { Check, Monitor, Code, Smartphone, Star, Palette, Globe, Layers, TrendingUp } from "lucide-react";
import { Link } from "wouter";

const services = [
  { icon: Monitor, title: "تصميم UI/UX", desc: "تصميم واجهات مستخدم احترافية تجمع بين الجمال والوظيفية. نهتم بكل تفصيلة لضمان تجربة مستخدم استثنائية.", features: ["تصميم واجهة مستخدم متكاملة", "دراسة تجربة المستخدم", "نماذج أولية تفاعلية", "اختبار قابلية الاستخدام"] },
  { icon: Code, title: "البرمجة والتطوير", desc: "نطور مواقعك بأحدث التقنيات والأطر البرمجية لضمان الأداء الأمثل والأمان الكامل.", features: ["WordPress وأنظمة CMS", "React وNext.js", "PHP وLaravel", "قواعد بيانات متقدمة"] },
  { icon: Smartphone, title: "تطوير التطبيقات", desc: "نبني تطبيقات iOS وAndroid احترافية بتجربة مستخدم مذهلة تتميز بالسرعة والاستقرار.", features: ["تطبيقات iOS وAndroid", "تطبيقات React Native", "تصميم تجربة الجوال", "دعم وصيانة مستمرة"] },
  { icon: Star, title: "العلامة التجارية", desc: "نبني هويتك البصرية المميزة من شعار احترافي إلى دليل العلامة التجارية الكامل.", features: ["تصميم الشعار والهوية", "دليل العلامة التجارية", "تصميم المطبوعات", "الهوية الرقمية الكاملة"] },
];

const packages = [
  {
    name: "موقع بسيط",
    priceUSD: 299,
    pages: "5-8 صفحات",
    badge: null,
    features: ["تصميم احترافي متجاوب", "WordPress", "5-8 صفحات", "نموذج تواصل", "تحسين SEO أساسي", "ربط وسائل التواصل", "3 جولات تعديل"],
  },
  {
    name: "موقع متوسط",
    priceUSD: 699,
    pages: "10-20 صفحة",
    badge: "الأكثر طلباً",
    features: ["تصميم مخصص بالكامل", "لوحة تحكم متقدمة", "10-20 صفحة", "تحسين SEO متكامل", "سرعة تحميل فائقة", "تدريب على الاستخدام", "5 جولات تعديل", "دعم لمدة 3 أشهر"],
  },
  {
    name: "موقع متكامل",
    priceUSD: 1499,
    pages: "20+ صفحة",
    badge: "الأشمل",
    features: ["تصميم UI/UX احترافي", "تطوير مخصص بالكامل", "20+ صفحة", "تحسين SEO متقدم", "تكامل مع الأنظمة", "تدريب شامل للفريق", "تعديلات غير محدودة", "دعم لمدة 6 أشهر", "تقارير أداء دورية"],
  },
];

const portfolio = [
  { name: "متجر إلكتروني للأزياء", type: "تجارة إلكترونية", color: "bg-purple-100" },
  { name: "موقع شركة استشارات", type: "موقع مؤسسي", color: "bg-blue-100" },
  { name: "تطبيق خدمات منزلية", type: "تطبيق جوال", color: "bg-green-100" },
  { name: "منصة تعليمية", type: "منصة تعليم", color: "bg-yellow-100" },
  { name: "موقع فندق فاخر", type: "ضيافة وسياحة", color: "bg-red-100" },
  { name: "موقع عيادة طبية", type: "رعاية صحية", color: "bg-teal-100" },
];

export default function WebDesign() {
  return (
    <div>
      <section className="hero-gradient text-white py-16" data-testid="webdesign-hero">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-black mb-3">تصميم وتطوير المواقع</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            نحول أفكارك إلى واقع رقمي مبهر. نصمم مواقع احترافية متجاوبة بأحدث التقنيات
          </p>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-10 bg-white border-b" data-testid="webdesign-why">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Palette, title: "تصميم إبداعي", desc: "فريق مبدع يصمم بشغف وإبداع" },
              { icon: Globe, title: "توافق شامل", desc: "يعمل على جميع الأجهزة والمتصفحات" },
              { icon: TrendingUp, title: "محسّن لـ SEO", desc: "تصميم يدعم ظهورك في محركات البحث" },
              { icon: Layers, title: "أكواد نظيفة", desc: "أكواد برمجية نظيفة وسريعة الأداء" },
            ].map((h) => {
              const Icon = h.icon;
              return (
                <div key={h.title} className="flex items-start gap-3" data-testid={`webdesign-why-${h.title}`}>
                  <div className="w-10 h-10 rounded-xl hero-gradient flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm mb-0.5">{h.title}</h3>
                    <p className="text-xs text-muted-foreground">{h.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-muted/30" data-testid="webdesign-services">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title">خدمات التصميم والتطوير</h2>
          <p className="section-subtitle">حلول تصميم متكاملة تلبي جميع احتياجاتك الرقمية</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="bg-white rounded-2xl p-6 border shadow-sm" data-testid={`service-${s.title}`}>
                  <div className="w-12 h-12 rounded-xl hero-gradient flex items-center justify-center mb-4">
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="font-bold text-base mb-2" style={{ color: "hsl(214 75% 28%)" }}>{s.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{s.desc}</p>
                  <ul className="space-y-1.5">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-center gap-1.5 text-xs">
                        <Check size={12} className="text-green-600 flex-shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-16 bg-white" data-testid="webdesign-packages">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="section-title">باقات تصميم المواقع</h2>
          <p className="section-subtitle">باقات مرنة تناسب حجم مشروعك وميزانيتك</p>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {packages.map((pkg) => (
              <div key={pkg.name} className={`price-card ${pkg.badge === "الأكثر طلباً" ? "featured" : ""}`} data-testid={`package-${pkg.name}`}>
                {pkg.badge && (
                  <div className="absolute -top-3 right-1/2 translate-x-1/2">
                    <span className="text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap" style={{ background: "hsl(40 92% 50%)", color: "hsl(220 25% 12%)" }}>{pkg.badge}</span>
                  </div>
                )}
                <div className="text-center pt-2 mb-5">
                  <div className="font-black text-lg mb-1" style={{ color: "hsl(214 75% 28%)" }}>{pkg.name}</div>
                  <div className="text-sm text-muted-foreground mb-2">{pkg.pages}</div>
                  <div className="text-3xl font-black">من ${pkg.priceUSD}</div>
                </div>
                <ul className="space-y-2 mb-6">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check size={13} className="text-green-600 flex-shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact"
                  className="block w-full text-center font-bold py-2.5 rounded-xl hover:opacity-90 transition-all"
                  style={pkg.badge === "الأكثر طلباً" ? { background: "hsl(214 75% 28%)", color: "white" } : { background: "hsl(214 15% 94%)", color: "hsl(214 75% 28%)" }}
                  data-testid={`package-order-${pkg.name}`}>
                  اطلب الآن
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="py-16 bg-muted/30" data-testid="portfolio-section">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title">من أعمالنا</h2>
          <p className="section-subtitle">نماذج من مشاريعنا المتميزة في تصميم المواقع</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {portfolio.map((p) => (
              <div key={p.name} className="bg-white rounded-2xl border overflow-hidden group hover:shadow-lg transition-all duration-300" data-testid={`portfolio-${p.name}`}>
                <div className={`h-40 ${p.color} flex items-center justify-center`}>
                  <Monitor size={48} className="text-gray-400 group-hover:scale-110 transition-transform" />
                </div>
                <div className="p-4">
                  <div className="text-xs font-bold text-primary mb-1">{p.type}</div>
                  <div className="font-bold">{p.name}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <a href="https://gallery.smit.services" target="_blank" rel="noopener noreferrer"
              className="inline-block font-bold px-8 py-3 rounded-xl text-white hover:opacity-90 transition-all"
              style={{ background: "hsl(214 75% 28%)" }}
              data-testid="view-more-portfolio">
              المزيد من الأعمال
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 hero-gradient text-white text-center" data-testid="webdesign-cta">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="text-2xl font-black mb-3">هل لديك مشروع في ذهنك؟</h2>
          <p className="text-blue-200 mb-5">تواصل معنا ودعنا نحوله إلى واقع رقمي مبهر</p>
          <Link href="/contact" className="inline-block font-bold px-8 py-3 rounded-xl hover:opacity-90 transition-all" style={{ background: "hsl(40 92% 50%)", color: "hsl(220 25% 12%)" }} data-testid="webdesign-cta-btn">
            ابدأ مشروعك الآن
          </Link>
        </div>
      </section>
    </div>
  );
}
