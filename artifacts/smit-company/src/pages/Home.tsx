import { useState, useEffect } from "react";
import { Link } from "wouter";
import { ChevronLeft, ChevronRight, Check, Server, Globe, ShoppingCart, Smartphone, TrendingUp, Shield, Clock, HeadphonesIcon, Star, Users, Award, Zap } from "lucide-react";

const heroSlides = [
  {
    id: 1,
    title: "استضافة مواقع احترافية",
    subtitle: "أسرع وأقوى خوادم للاستضافة المشتركة",
    desc: "استمتع بأداء استثنائي مع ضمان وقت تشغيل 99.9%، دعم فني على مدار الساعة، ونسخ احتياطي يومي مجاني.",
    cta: "ابدأ الآن",
    href: "/sharedhosting",
    badge: "الأكثر طلباً",
    icon: Globe,
  },
  {
    id: 2,
    title: "سيرفرات VPS قوية",
    subtitle: "موارد مخصصة بالكامل لك",
    desc: "سيرفرات VPS مدارة وغير مدارة بأحدث المعالجات وأقراص NVMe SSD للأداء الأمثل.",
    cta: "استعرض الباقات",
    href: "/vps-managed",
    badge: "الأفضل أداءً",
    icon: Server,
  },
  {
    id: 3,
    title: "سيرفرات مخصصة",
    subtitle: "موارد فيزيائية كاملة لعملك",
    desc: "امتلك سيرفراً مخصصاً بالكامل مع إدارة كاملة من فريقنا المتخصص.",
    cta: "اطلب الآن",
    href: "/servers-managed",
    badge: "قوة لا مثيل لها",
    icon: Shield,
  },
  {
    id: 4,
    title: "تصميم مواقع إحترافية",
    subtitle: "نحول أفكارك إلى واقع رقمي",
    desc: "فريقنا الإبداعي يصمم مواقع مذهلة متوافقة مع جميع الأجهزة بأحدث التقنيات.",
    cta: "شاهد أعمالنا",
    href: "/web-design",
    badge: "تصميم مبدع",
    icon: Award,
  },
  {
    id: 5,
    title: "متاجر إلكترونية متكاملة",
    subtitle: "ابدأ تجارتك الإلكترونية اليوم",
    desc: "منصات تجارة إلكترونية احترافية مع بوابات دفع آمنة وإدارة متكاملة للمنتجات.",
    cta: "ابدأ متجرك",
    href: "/e-commerce",
    badge: "حلول التجارة",
    icon: ShoppingCart,
  },
  {
    id: 6,
    title: "تطبيقات الجوال",
    subtitle: "وجودك في كل مكان",
    desc: "تطوير تطبيقات iOS وAndroid احترافية بتجربة مستخدم استثنائية.",
    cta: "تواصل معنا",
    href: "/contact",
    badge: "تطبيقات ذكية",
    icon: Smartphone,
  },
];

const services = [
  { id: 1, icon: Globe, title: "استضافة المواقع", desc: "استضافة سريعة وآمنة مع ضمان 99.9% وقت التشغيل ودعم مجاني", href: "/sharedhosting", color: "text-blue-600" },
  { id: 2, icon: Server, title: "سيرفرات VPS", desc: "موارد مخصصة بالكامل مع التحكم الكامل في السيرفر وأداء استثنائي", href: "/vps-managed", color: "text-purple-600" },
  { id: 3, icon: Shield, title: "سيرفرات مخصصة", desc: "سيرفرات فيزيائية بالكامل لك مع إدارة متكاملة وأعلى مستويات الأمان", href: "/servers-managed", color: "text-green-600" },
  { id: 4, icon: Award, title: "تصميم المواقع", desc: "تصميم مواقع احترافية متجاوبة مع جميع الأجهزة بأحدث التقنيات", href: "/web-design", color: "text-orange-600" },
  { id: 5, icon: ShoppingCart, title: "متاجر إلكترونية", desc: "بناء متاجر إلكترونية متكاملة مع بوابات دفع آمنة وإدارة ذكية", href: "/e-commerce", color: "text-red-600" },
  { id: 6, icon: TrendingUp, title: "التسويق الإلكتروني", desc: "حملات تسويقية ناجحة عبر منصات التواصل الاجتماعي وإعلانات Google", href: "/digital-marketing", color: "text-teal-600" },
  { id: 7, icon: Smartphone, title: "تطبيقات الجوال", desc: "تطوير تطبيقات iOS وAndroid احترافية بتجربة مستخدم مميزة", href: "/contact", color: "text-indigo-600" },
  { id: 8, icon: HeadphonesIcon, title: "دعم فني متواصل", desc: "فريق دعم فني متخصص متاح 24/7 لحل جميع استفساراتك وتقديم المساعدة", href: "/contact", color: "text-yellow-600" },
];

const whyUs = [
  { icon: Clock, title: "دعم 24/7", desc: "فريق دعم فني متخصص متاح على مدار الساعة طوال أيام الأسبوع" },
  { icon: Shield, title: "أمان متكامل", desc: "حماية متقدمة ضد الاختراق مع شهادات SSL مجانية وجدران حماية" },
  { icon: Zap, title: "سرعة فائقة", desc: "خوادم NVMe SSD مع شبكة CDN عالمية لأسرع تجربة تصفح" },
  { icon: Award, title: "خبرة 18 عاماً", desc: "أكثر من 18 عاماً في تقديم حلول تقنية مبتكرة للشركات والأفراد" },
];

const stats = [
  { value: "18+", label: "سنة خبرة" },
  { value: "5000+", label: "عميل راضٍ" },
  { value: "99.9%", label: "وقت التشغيل" },
  { value: "24/7", label: "دعم فني" },
];

const testimonials = [
  { name: "أحمد المحمد", role: "مدير شركة تقنية", text: "خدمة ممتازة واستضافة سريعة جداً. فريق الدعم الفني متعاون بشكل رائع وحل مشكلتي في أقل من 10 دقائق." },
  { name: "سارة العمري", role: "صاحبة متجر إلكتروني", text: "بنوا لي متجري الإلكتروني بشكل احترافي وفي الوقت المحدد. الآن مبيعاتي تضاعفت بفضل التصميم الجميل." },
  { name: "خالد الشمري", role: "مطور ويب", text: "أستخدم خوادم VPS منذ 3 سنوات والأداء مذهل. الأسعار تنافسية جداً مقارنة بالجودة العالية المقدمة." },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[currentSlide];
  const SlideIcon = slide.icon;

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden hero-gradient text-white min-h-[520px] flex items-center" data-testid="hero-section">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 left-10 w-64 h-64 rounded-full opacity-10" style={{ background: "radial-gradient(circle, white, transparent)" }} />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full opacity-5" style={{ background: "radial-gradient(circle, white, transparent)" }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-16 w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1" data-testid="hero-content">
              <span className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-4" style={{ background: "hsl(40 92% 50%)", color: "hsl(220 25% 12%)" }}>
                {slide.badge}
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-black mb-3 leading-tight" data-testid="hero-title">
                {slide.title}
              </h1>
              <h2 className="text-lg md:text-xl font-semibold text-blue-200 mb-4" data-testid="hero-subtitle">
                {slide.subtitle}
              </h2>
              <p className="text-blue-100 mb-8 leading-relaxed text-base" data-testid="hero-desc">
                {slide.desc}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={slide.href}
                  className="inline-block font-bold px-6 py-3 rounded-xl transition-all hover:opacity-90 hover:scale-105"
                  style={{ background: "hsl(40 92% 50%)", color: "hsl(220 25% 12%)" }}
                  data-testid="hero-cta"
                >
                  {slide.cta}
                </Link>
                <Link
                  href="/contact"
                  className="inline-block font-bold px-6 py-3 rounded-xl border-2 border-white/30 hover:bg-white/10 transition-all"
                  data-testid="hero-contact"
                >
                  تواصل معنا
                </Link>
              </div>
            </div>

            {/* Slide icon visual */}
            <div className="order-1 md:order-2 flex justify-center" data-testid="hero-visual">
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-3xl flex items-center justify-center" style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(8px)" }}>
                <SlideIcon size={96} className="text-yellow-400 opacity-90" />
              </div>
            </div>
          </div>

          {/* Slide indicators */}
          <div className="flex justify-center gap-2 mt-10" data-testid="hero-indicators">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`h-2 rounded-full transition-all duration-300 ${i === currentSlide ? "w-8 bg-yellow-400" : "w-2 bg-white/40"}`}
                data-testid={`hero-indicator-${i}`}
              />
            ))}
          </div>
        </div>

        {/* Arrow controls */}
        <button
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
          data-testid="hero-prev"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
          data-testid="hero-next"
        >
          <ChevronRight size={24} />
        </button>
      </section>

      {/* Stats */}
      <section className="py-8 bg-white border-b" data-testid="stats-section">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center" data-testid={`stat-${stat.label}`}>
                <div className="text-3xl font-black mb-1" style={{ color: "hsl(214 75% 28%)" }}>{stat.value}</div>
                <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-muted/30" data-testid="services-section">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title">خدماتنا</h2>
          <p className="section-subtitle">
            نقدم مجموعة متكاملة من الحلول التقنية لمساعدتك في تحقيق أهدافك الرقمية
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.id}
                  href={service.href}
                  className="bg-white rounded-2xl p-6 border hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                  data-testid={`service-card-${service.id}`}
                >
                  <div className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center ${service.color} bg-current/10`} style={{ backgroundColor: "hsl(214 15% 94%)" }}>
                    <Icon size={24} className={service.color} />
                  </div>
                  <h3 className="font-bold text-base mb-2 group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{service.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* About snippet */}
      <section className="py-16 bg-white" data-testid="about-snippet-section">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-bold text-yellow-600 uppercase tracking-widest mb-2 block">من نحن</span>
              <h2 className="text-3xl font-black mb-4" style={{ color: "hsl(214 75% 28%)" }}>
                شركة حلول المهام<br />بوابتك لعالم التقنية
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                تأسست شركة حلول المهام عام 2006 وعادت لتنطلق بقوة عام 2024 تحت مسمى "حلول المهام"، لتقديم أفضل الحلول التقنية المتكاملة. نحن نفخر بأننا استطعنا خلال مسيرتنا أن ننال رضا آلاف العملاء بتحويل أفكارهم إلى واقع رقمي مبهر.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "خبرة تزيد عن 18 عاماً في مجال التقنية",
                  "أكثر من 5000 عميل راضٍ في السعودية والعالم العربي",
                  "دعم فني متخصص على مدار الساعة طوال أيام الأسبوع",
                  "بنية تحتية بأحدث تقنيات السيرفرات والشبكات",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm font-medium" data-testid={`about-item-${item.slice(0, 10)}`}>
                    <Check size={16} className="mt-0.5 flex-shrink-0 text-green-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/about"
                className="inline-block font-bold px-6 py-3 rounded-xl text-white hover:opacity-90 transition-all"
                style={{ background: "hsl(214 75% 28%)" }}
                data-testid="about-more-link"
              >
                اعرف أكثر عنا
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {whyUs.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="bg-muted/40 rounded-2xl p-5 border" data-testid={`why-us-${item.title}`}>
                    <div className="w-10 h-10 rounded-xl hero-gradient flex items-center justify-center mb-3">
                      <Icon size={18} className="text-white" />
                    </div>
                    <h3 className="font-bold text-sm mb-1">{item.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 hero-gradient text-white" data-testid="testimonials-section">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-2">آراء عملائنا</h2>
          <p className="text-center text-blue-200 mb-10">مجموعة من آراء عملائنا الكرام الذين تتشرف حلول المهام بخدمتهم</p>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="rounded-2xl p-6" style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(8px)" }} data-testid={`testimonial-${i}`}>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, j) => <Star key={j} size={14} className="text-yellow-400 fill-yellow-400" />)}
                </div>
                <p className="text-blue-100 text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full gold-gradient flex items-center justify-center font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-bold text-sm">{t.name}</div>
                    <div className="text-xs text-blue-300">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white" data-testid="cta-section">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black mb-4" style={{ color: "hsl(214 75% 28%)" }}>
            هل أنت مستعد للبدء؟
          </h2>
          <p className="text-muted-foreground mb-8 text-base leading-relaxed">
            انضم لآلاف العملاء الراضين واستفد من خدماتنا المتميزة بأسعار تنافسية وجودة لا تقبل المنافسة.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/sharedhosting"
              className="font-bold px-8 py-3 rounded-xl text-white hover:opacity-90 transition-all hover:scale-105"
              style={{ background: "hsl(214 75% 28%)" }}
              data-testid="cta-hosting"
            >
              ابدأ الاستضافة
            </Link>
            <Link
              href="/contact"
              className="font-bold px-8 py-3 rounded-xl border-2 hover:bg-muted transition-all"
              style={{ borderColor: "hsl(214 75% 28%)", color: "hsl(214 75% 28%)" }}
              data-testid="cta-contact"
            >
              فتح تذكرة دعم
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
