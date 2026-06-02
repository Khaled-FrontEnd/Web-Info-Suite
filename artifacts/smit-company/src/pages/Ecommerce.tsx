import { Check, ShoppingCart, CreditCard, Package, TrendingUp, Shield, Smartphone, Star } from "lucide-react";
import { Link } from "wouter";

const features = [
  { icon: ShoppingCart, title: "إدارة المنتجات", desc: "إضافة وتعديل المنتجات بسهولة مع دعم الصور والمتغيرات والأسعار" },
  { icon: CreditCard, title: "بوابات دفع آمنة", desc: "تكامل مع بوابات الدفع الرائدة: Stripe, PayPal, Mada, STCPay" },
  { icon: Package, title: "إدارة الطلبات", desc: "تتبع الطلبات وإدارتها من لحظة الطلب حتى التسليم" },
  { icon: TrendingUp, title: "تقارير وإحصاءات", desc: "لوحة بيانات شاملة لتتبع المبيعات والأداء والعملاء" },
  { icon: Shield, title: "أمان متكامل", desc: "شهادة SSL وحماية من الاحتيال وتشفير بيانات الدفع" },
  { icon: Smartphone, title: "متوافق مع الجوال", desc: "تجربة تسوق مثالية على الجوال والأجهزة اللوحية" },
];

const packages = [
  {
    name: "متجر مبتدئ",
    priceUSD: 499,
    badge: null,
    features: ["تصميم احترافي متجاوب", "حتى 100 منتج", "بوابة دفع واحدة", "إدارة الطلبات", "تقارير أساسية", "شهادة SSL", "3 أشهر دعم"],
  },
  {
    name: "متجر احترافي",
    priceUSD: 999,
    badge: "الأكثر طلباً",
    features: ["تصميم مخصص بالكامل", "منتجات غير محدودة", "3 بوابات دفع", "إدارة المخزون", "كوبونات وعروض", "برنامج ولاء", "تكامل مع الشحن", "6 أشهر دعم"],
  },
  {
    name: "متجر متكامل",
    priceUSD: 2499,
    badge: "الأشمل",
    features: ["تصميم UI/UX احترافي", "منتجات ومتغيرات غير محدودة", "جميع بوابات الدفع", "إدارة مخزون متقدمة", "تسويق بالبريد الإلكتروني", "تطبيق جوال اختياري", "تكامل ERP/CRM", "دعم لسنة كاملة"],
  },
];

const platforms = [
  { name: "WooCommerce", desc: "مثالي للمواقع المبنية على WordPress" },
  { name: "Shopify", desc: "منصة سحابية سريعة وموثوقة" },
  { name: "OpenCart", desc: "مفتوح المصدر وقابل للتخصيص الكامل" },
  { name: "تطوير مخصص", desc: "بناء متجرك من الصفر بمواصفاتك" },
];

export default function Ecommerce() {
  return (
    <div>
      <section className="hero-gradient text-white py-16" data-testid="ecommerce-hero">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-black mb-3">المتاجر الإلكترونية</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            نبني لك متجراً إلكترونياً احترافياً يزيد مبيعاتك ويوسع نطاق أعمالك
          </p>
        </div>
      </section>

      <section className="py-16 bg-muted/30" data-testid="ecommerce-features">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title">ما يميز متاجرنا الإلكترونية</h2>
          <p className="section-subtitle">نبني متاجر إلكترونية متكاملة بأحدث التقنيات وأفضل تجربة للمتسوق</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="bg-white rounded-2xl p-6 border shadow-sm" data-testid={`ecommerce-feature-${f.title}`}>
                  <div className="w-12 h-12 rounded-xl hero-gradient flex items-center justify-center mb-4">
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="font-bold text-base mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white" data-testid="ecommerce-packages">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="section-title">باقات المتاجر الإلكترونية</h2>
          <p className="section-subtitle">باقات شاملة تناسب كل الأعمال</p>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {packages.map((pkg) => (
              <div key={pkg.name} className={`price-card ${pkg.badge === "الأكثر طلباً" ? "featured" : ""}`} data-testid={`ecommerce-package-${pkg.name}`}>
                {pkg.badge && (
                  <div className="absolute -top-3 right-1/2 translate-x-1/2">
                    <span className="text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap" style={{ background: "hsl(40 92% 50%)", color: "hsl(220 25% 12%)" }}>{pkg.badge}</span>
                  </div>
                )}
                <div className="text-center pt-2 mb-5">
                  <div className="font-black text-lg mb-2" style={{ color: "hsl(214 75% 28%)" }}>{pkg.name}</div>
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
                  data-testid={`ecommerce-order-${pkg.name}`}>
                  ابدأ متجرك
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-muted/30" data-testid="platforms-section">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-title">المنصات التي نعمل بها</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {platforms.map((p) => (
              <div key={p.name} className="bg-white rounded-2xl p-5 border text-center shadow-sm" data-testid={`platform-${p.name}`}>
                <div className="w-10 h-10 rounded-xl hero-gradient flex items-center justify-center mx-auto mb-3">
                  <Star size={18} className="text-white" />
                </div>
                <div className="font-bold text-sm mb-1">{p.name}</div>
                <p className="text-xs text-muted-foreground">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 hero-gradient text-white text-center" data-testid="ecommerce-cta">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="text-2xl font-black mb-3">ابدأ متجرك الإلكتروني اليوم</h2>
          <p className="text-blue-200 mb-5">تواصل معنا واحصل على استشارة مجانية</p>
          <Link href="/contact" className="inline-block font-bold px-8 py-3 rounded-xl hover:opacity-90 transition-all" style={{ background: "hsl(40 92% 50%)", color: "hsl(220 25% 12%)" }} data-testid="ecommerce-cta-btn">
            احصل على استشارة مجانية
          </Link>
        </div>
      </section>
    </div>
  );
}
