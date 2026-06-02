import { useState } from "react";
import { Check, X, Zap, Shield, HeadphonesIcon, Globe } from "lucide-react";
import { Link } from "wouter";

const plans = [
  {
    id: "s1",
    name: "S1",
    priceUSD: 2.49,
    priceSAR: 9.33,
    period: "شهرياً",
    badge: null,
    features: [
      { label: "1 نطاق", included: true },
      { label: "5 GB SSD NVMe", included: true },
      { label: "5 بريد إلكتروني", included: true },
      { label: "باندويث غير محدود", included: true },
      { label: "لوحة تحكم cPanel", included: true },
      { label: "شهادة SSL مجانية", included: true },
      { label: "نسخ احتياطي يومي", included: false },
      { label: "قواعد بيانات غير محدودة", included: false },
      { label: "حساب FTP غير محدود", included: false },
      { label: "عناوين IP مخصصة", included: false },
    ],
  },
  {
    id: "s2",
    name: "S2",
    priceUSD: 4.9,
    priceSAR: 18.37,
    period: "شهرياً",
    badge: "الأكثر طلباً",
    features: [
      { label: "2 نطاق", included: true },
      { label: "15 GB SSD NVMe", included: true },
      { label: "20 بريد إلكتروني", included: true },
      { label: "باندويث غير محدود", included: true },
      { label: "لوحة تحكم cPanel", included: true },
      { label: "شهادة SSL مجانية", included: true },
      { label: "نسخ احتياطي يومي", included: true },
      { label: "قواعد بيانات غير محدودة", included: true },
      { label: "حساب FTP غير محدود", included: false },
      { label: "عناوين IP مخصصة", included: false },
    ],
  },
  {
    id: "s3",
    name: "S3",
    priceUSD: 9.9,
    priceSAR: 37.12,
    period: "شهرياً",
    badge: null,
    features: [
      { label: "5 نطاقات", included: true },
      { label: "40 GB SSD NVMe", included: true },
      { label: "بريد إلكتروني غير محدود", included: true },
      { label: "باندويث غير محدود", included: true },
      { label: "لوحة تحكم cPanel", included: true },
      { label: "شهادة SSL مجانية", included: true },
      { label: "نسخ احتياطي يومي", included: true },
      { label: "قواعد بيانات غير محدودة", included: true },
      { label: "حساب FTP غير محدود", included: true },
      { label: "عناوين IP مخصصة", included: false },
    ],
  },
  {
    id: "s4",
    name: "S4",
    priceUSD: 17.9,
    priceSAR: 67.12,
    period: "شهرياً",
    badge: "الأفضل قيمة",
    features: [
      { label: "15 نطاق", included: true },
      { label: "80 GB SSD NVMe", included: true },
      { label: "بريد إلكتروني غير محدود", included: true },
      { label: "باندويث غير محدود", included: true },
      { label: "لوحة تحكم cPanel", included: true },
      { label: "شهادة SSL مجانية", included: true },
      { label: "نسخ احتياطي يومي", included: true },
      { label: "قواعد بيانات غير محدودة", included: true },
      { label: "حساب FTP غير محدود", included: true },
      { label: "عناوين IP مخصصة", included: true },
    ],
  },
];

const highlights = [
  { icon: Zap, title: "NVMe SSD فائق السرعة", desc: "أقراص NVMe SSD الأسرع في السوق لتحميل فائق لموقعك" },
  { icon: Shield, title: "حماية متكاملة", desc: "جدار حماية وحماية DDoS وشهادات SSL مجانية لجميع الخطط" },
  { icon: HeadphonesIcon, title: "دعم 24/7", desc: "فريق دعم فني متخصص متاح على مدار الساعة لمساعدتك" },
  { icon: Globe, title: "cPanel احترافي", desc: "لوحة تحكم cPanel سهلة الاستخدام لإدارة موقعك بكل سهولة" },
];

export default function SharedHosting() {
  const [currency, setCurrency] = useState<"USD" | "SAR">("USD");

  return (
    <div>
      {/* Hero */}
      <section className="hero-gradient text-white py-16" data-testid="hosting-hero">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-black mb-3">الاستضافة المشتركة</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            استضافة سريعة وآمنة لموقعك مع ضمان وقت تشغيل 99.9% وأقراص NVMe SSD
          </p>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-10 bg-white border-b" data-testid="hosting-highlights">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {highlights.map((h) => {
              const Icon = h.icon;
              return (
                <div key={h.title} className="flex items-start gap-3" data-testid={`highlight-${h.title}`}>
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

      {/* Plans */}
      <section className="py-16 bg-muted/30" data-testid="hosting-plans">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title">اختر الباقة المناسبة لك</h2>
          <p className="section-subtitle">باقات استضافة مرنة تناسب جميع الاحتياجات والميزانيات</p>

          {/* Currency toggle */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex rounded-xl border bg-white p-1 gap-1" data-testid="currency-toggle">
              <button
                onClick={() => setCurrency("USD")}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${currency === "USD" ? "text-white" : "hover:bg-muted"}`}
                style={currency === "USD" ? { background: "hsl(214 75% 28%)" } : {}}
                data-testid="currency-usd"
              >
                USD $
              </button>
              <button
                onClick={() => setCurrency("SAR")}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${currency === "SAR" ? "text-white" : "hover:bg-muted"}`}
                style={currency === "SAR" ? { background: "hsl(214 75% 28%)" } : {}}
                data-testid="currency-sar"
              >
                ريال SAR
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`price-card ${plan.badge === "الأكثر طلباً" ? "featured" : ""}`}
                data-testid={`plan-${plan.id}`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 right-1/2 translate-x-1/2">
                    <span className="text-xs font-bold px-3 py-1 rounded-full text-white whitespace-nowrap" style={{ background: "hsl(40 92% 50%)", color: "hsl(220 25% 12%)" }}>
                      {plan.badge}
                    </span>
                  </div>
                )}

                <div className="text-center mb-5 pt-2">
                  <div className="text-2xl font-black mb-0.5" style={{ color: "hsl(214 75% 28%)" }}>{plan.name}</div>
                  <div className="flex items-end justify-center gap-1 mt-2">
                    <span className="text-3xl font-black">
                      {currency === "USD" ? `$${plan.priceUSD}` : `${plan.priceSAR} ر.س`}
                    </span>
                    <span className="text-sm text-muted-foreground mb-1">/{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-2 mb-6">
                  {plan.features.map((f) => (
                    <li key={f.label} className="flex items-center gap-2 text-sm" data-testid={`feature-${plan.id}-${f.label}`}>
                      {f.included
                        ? <Check size={14} className="text-green-600 flex-shrink-0" />
                        : <X size={14} className="text-red-400 flex-shrink-0" />
                      }
                      <span className={f.included ? "" : "text-muted-foreground line-through"}>{f.label}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className="block w-full text-center font-bold py-2.5 rounded-xl transition-all hover:opacity-90"
                  style={plan.badge === "الأكثر طلباً"
                    ? { background: "hsl(214 75% 28%)", color: "white" }
                    : { background: "hsl(214 15% 94%)", color: "hsl(214 75% 28%)" }
                  }
                  data-testid={`plan-order-${plan.id}`}
                >
                  اشترك الآن
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features table */}
      <section className="py-16 bg-white" data-testid="features-section">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-title">مميزات جميع الباقات</h2>
          <p className="section-subtitle">جميع باقاتنا تأتي مع هذه المميزات الأساسية</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              "لوحة تحكم cPanel الاحترافية",
              "شهادات SSL مجانية (Let's Encrypt)",
              "ضمان وقت تشغيل 99.9%",
              "حماية DDoS",
              "أقراص NVMe SSD",
              "باندويث غير محدود",
              "دعم PHP و MySQL",
              "مثبت تطبيقات Softaculous",
              "بريد إلكتروني احترافي",
              "دعم فني 24/7",
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-3 p-3 bg-muted/30 rounded-xl" data-testid={`all-feature-${feature}`}>
                <Check size={16} className="text-green-600 flex-shrink-0" />
                <span className="text-sm font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 hero-gradient text-white" data-testid="hosting-cta">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-black mb-3">هل تحتاج مساعدة في الاختيار؟</h2>
          <p className="text-blue-200 mb-6">فريقنا جاهز لمساعدتك في اختيار الباقة الأنسب لاحتياجاتك</p>
          <Link
            href="/contact"
            className="inline-block font-bold px-8 py-3 rounded-xl hover:opacity-90 transition-all"
            style={{ background: "hsl(40 92% 50%)", color: "hsl(220 25% 12%)" }}
            data-testid="hosting-contact-btn"
          >
            تواصل مع فريق المبيعات
          </Link>
        </div>
      </section>
    </div>
  );
}
