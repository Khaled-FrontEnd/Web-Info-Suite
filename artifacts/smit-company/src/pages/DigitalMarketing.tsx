import { Check, TrendingUp, Target, Users, BarChart2, Mail, Share2, Search } from "lucide-react";
import { Link } from "wouter";

const services = [
  { icon: Search, title: "تحسين محركات البحث SEO", desc: "نرفع ترتيب موقعك في نتائج البحث لتحصل على زيارات مجانية ومستمرة من العملاء المستهدفين.", features: ["تحليل الكلمات المفتاحية", "تحسين محتوى الصفحات", "بناء روابط خارجية", "تقارير شهرية مفصلة"] },
  { icon: Share2, title: "إدارة وسائل التواصل الاجتماعي", desc: "نبني حضورك القوي على منصات التواصل الاجتماعي بمحتوى إبداعي يجذب جمهورك المستهدف.", features: ["إدارة حسابات Facebook/Instagram", "إنشاء محتوى احترافي", "التفاعل مع الجمهور", "تحليل الأداء والنمو"] },
  { icon: Target, title: "الإعلانات المدفوعة PPC", desc: "حملات إعلانية مدفوعة عالية العائد على Google Ads ومنصات التواصل الاجتماعي.", features: ["إعلانات Google Ads", "إعلانات Facebook وInstagram", "استهداف دقيق للجمهور", "تحسين مستمر للحملات"] },
  { icon: Mail, title: "التسويق عبر البريد الإلكتروني", desc: "حملات بريد إلكتروني مخصصة ومتخصصة لتعزيز علاقتك مع عملائك وزيادة المبيعات.", features: ["تصميم قوالب احترافية", "أتمتة حملات البريد", "تجزئة القوائم البريدية", "تحليل معدلات الفتح والنقر"] },
];

const packages = [
  {
    name: "باقة البداية",
    priceUSD: 299,
    period: "شهرياً",
    badge: null,
    features: ["إدارة منصة تواصل واحدة", "12 منشور شهرياً", "تقرير شهري", "دعم عبر الواتساب", "إعداد الحسابات"],
  },
  {
    name: "باقة الاحترافي",
    priceUSD: 599,
    period: "شهرياً",
    badge: "الأكثر طلباً",
    features: ["3 منصات تواصل اجتماعي", "30 منشور شهرياً", "إدارة حملة إعلانية", "تحسين SEO أساسي", "تقارير أسبوعية", "اجتماع شهري للمراجعة"],
  },
  {
    name: "باقة الشامل",
    priceUSD: 999,
    period: "شهرياً",
    badge: "الأشمل",
    features: ["جميع المنصات", "محتوى يومي", "حملات إعلانية متعددة", "SEO متقدم", "تسويق بالبريد الإلكتروني", "إنشاء محتوى فيديو", "تقارير مفصلة أسبوعية", "مدير حساب مخصص"],
  },
];

const stats = [
  { value: "300%", label: "متوسط زيادة الزيارات" },
  { value: "150+", label: "حملة ناجحة" },
  { value: "5x", label: "متوسط عائد الاستثمار" },
  { value: "98%", label: "رضا العملاء" },
];

export default function DigitalMarketing() {
  return (
    <div>
      <section className="hero-gradient text-white py-16" data-testid="marketing-hero">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-black mb-3">التسويق الإلكتروني</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            نضع علامتك التجارية أمام عملائك المستهدفين بحملات تسويقية ذكية وفعّالة
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-10 bg-white border-b" data-testid="marketing-stats">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center" data-testid={`marketing-stat-${s.label}`}>
                <div className="text-3xl font-black mb-1" style={{ color: "hsl(214 75% 28%)" }}>{s.value}</div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-muted/30" data-testid="marketing-services">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title">خدماتنا التسويقية</h2>
          <p className="section-subtitle">حلول تسويقية متكاملة لتنمية أعمالك رقمياً</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="bg-white rounded-2xl p-6 border shadow-sm" data-testid={`marketing-service-${s.title}`}>
                  <div className="w-12 h-12 rounded-xl hero-gradient flex items-center justify-center mb-4">
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="font-bold text-sm mb-2" style={{ color: "hsl(214 75% 28%)" }}>{s.title}</h3>
                  <p className="text-xs text-muted-foreground mb-4 leading-relaxed">{s.desc}</p>
                  <ul className="space-y-1">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-center gap-1.5 text-xs">
                        <Check size={11} className="text-green-600 flex-shrink-0" />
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
      <section className="py-16 bg-white" data-testid="marketing-packages">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="section-title">باقات التسويق الشهرية</h2>
          <p className="section-subtitle">استثمر في نمو أعمالك بباقات تسويقية شاملة</p>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {packages.map((pkg) => (
              <div key={pkg.name} className={`price-card ${pkg.badge === "الأكثر طلباً" ? "featured" : ""}`} data-testid={`marketing-package-${pkg.name}`}>
                {pkg.badge && (
                  <div className="absolute -top-3 right-1/2 translate-x-1/2">
                    <span className="text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap" style={{ background: "hsl(40 92% 50%)", color: "hsl(220 25% 12%)" }}>{pkg.badge}</span>
                  </div>
                )}
                <div className="text-center pt-2 mb-5">
                  <div className="font-black text-lg mb-1" style={{ color: "hsl(214 75% 28%)" }}>{pkg.name}</div>
                  <div className="flex items-end justify-center gap-1">
                    <span className="text-3xl font-black">${pkg.priceUSD}</span>
                    <span className="text-xs text-muted-foreground mb-1">/{pkg.period}</span>
                  </div>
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
                  data-testid={`marketing-order-${pkg.name}`}>
                  ابدأ الآن
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="py-12 bg-muted/30" data-testid="marketing-why">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-title">لماذا تختار حلول المهام للتسويق؟</h2>
          <div className="grid sm:grid-cols-2 gap-4 mt-8">
            {[
              { icon: BarChart2, title: "نتائج قابلة للقياس", desc: "نقدم تقارير مفصلة وشفافة لكل ما ننجزه" },
              { icon: Target, title: "استهداف دقيق", desc: "نصل إلى جمهورك المثالي بأدق أساليب الاستهداف" },
              { icon: TrendingUp, title: "نمو مستدام", desc: "استراتيجيات تضمن نمو أعمالك على المدى البعيد" },
              { icon: Users, title: "فريق متخصص", desc: "فريق من المسوّقين المحترفين ذوي الخبرة الواسعة" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-white rounded-2xl p-5 border flex items-start gap-4" data-testid={`marketing-why-${item.title}`}>
                  <div className="w-10 h-10 rounded-xl hero-gradient flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm mb-1">{item.title}</h3>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12 hero-gradient text-white text-center" data-testid="marketing-cta">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="text-2xl font-black mb-3">حسّن حضورك الرقمي الآن</h2>
          <p className="text-blue-200 mb-5">احصل على تحليل مجاني لحضورك الرقمي الحالي</p>
          <Link href="/contact" className="inline-block font-bold px-8 py-3 rounded-xl hover:opacity-90 transition-all" style={{ background: "hsl(40 92% 50%)", color: "hsl(220 25% 12%)" }} data-testid="marketing-cta-btn">
            احصل على تحليل مجاني
          </Link>
        </div>
      </section>
    </div>
  );
}
