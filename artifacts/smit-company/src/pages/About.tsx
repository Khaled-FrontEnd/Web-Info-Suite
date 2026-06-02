import { Award, Users, Clock, Target, Eye, Heart, CheckCircle } from "lucide-react";
import { Link } from "wouter";

const timeline = [
  { year: "2006", title: "التأسيس", desc: "تأسيس الشركة بهدف تقديم حلول تقنية مبتكرة في منطقة الشرق الأوسط" },
  { year: "2010", title: "التوسع الإقليمي", desc: "توسع خدماتنا لتشمل عملاء من السعودية ودول الخليج العربي" },
  { year: "2015", title: "قفزة تقنية", desc: "إطلاق بنية تحتية جديدة بأحدث خوادم NVMe SSD وشبكة CDN عالمية" },
  { year: "2020", title: "الريادة الرقمية", desc: "تجاوز 3000 عميل نشط وإطلاق خدمات متجددة للمتاجر الإلكترونية" },
  { year: "2024", title: "حلول المهام", desc: "إعادة العلامة التجارية تحت مسمى حلول المهام مع رؤية أشمل وخدمات أوسع" },
];

const values = [
  { icon: Award, title: "الجودة أولاً", desc: "نلتزم بأعلى معايير الجودة في جميع خدماتنا ونضمن رضا عملائنا الكامل" },
  { icon: Heart, title: "رضا العميل", desc: "عميلنا هو مركز اهتمامنا ونسعى دائماً لتجاوز توقعاته وتلبية احتياجاته" },
  { icon: Target, title: "الابتكار المستمر", desc: "نواكب أحدث التقنيات ونطور خدماتنا باستمرار لنقدم الأفضل دائماً" },
  { icon: Users, title: "العمل الجماعي", desc: "فريق متكامل من المختصين يعمل بروح الفريق الواحد لخدمتك على أكمل وجه" },
];

const team = [
  { name: "فريق التقنية", role: "مهندسون وخبراء السيرفرات", members: "15+" },
  { name: "فريق التصميم", role: "مصممون ومطورو ويب", members: "10+" },
  { name: "فريق الدعم", role: "متخصصو الدعم الفني", members: "12+" },
  { name: "فريق التسويق", role: "متخصصو التسويق الرقمي", members: "8+" },
];

export default function About() {
  return (
    <div>
      {/* Page Hero */}
      <section className="hero-gradient text-white py-16" data-testid="about-hero">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-black mb-3">عن شركة حلول المهام</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            منذ عام 2006 ونحن نبني الثقة ونحقق النجاح لعملائنا بحلول تقنية مبتكرة
          </p>
        </div>
      </section>

      {/* Main About */}
      <section className="py-16 bg-white" data-testid="about-main">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-bold text-yellow-600 uppercase tracking-widest mb-2 block">قصتنا</span>
              <h2 className="text-3xl font-black mb-4" style={{ color: "hsl(214 75% 28%)" }}>
                نحن حلول المهام<br />شريكك التقني الموثوق
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                تأسست شركة حلول المهام عام 2006 كشركة رائدة في مجال حلول تقنية المعلومات. على مدار أكثر من 18 عاماً، نجحنا في بناء سمعة راسخة كشريك تقني موثوق لآلاف العملاء في المملكة العربية السعودية والعالم العربي.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                نقدم طيفاً واسعاً من الخدمات التقنية تشمل استضافة المواقع، وسيرفرات VPS والسيرفرات المخصصة، وتصميم المواقع والتطبيقات، والمتاجر الإلكترونية، والتسويق الرقمي. نؤمن بأن التقنية هي المحرك الأساسي لنجاح أعمالك.
              </p>
              <ul className="space-y-2 mb-8">
                {[
                  "خبرة تزيد عن 18 عاماً في الحلول التقنية",
                  "أكثر من 5000 عميل راضٍ في المملكة والعالم العربي",
                  "فريق من أكثر من 45 متخصصاً في مجالات التقنية",
                  "بنية تحتية متطورة بأحدث الخوادم والتقنيات",
                  "دعم فني متواصل 24 ساعة / 7 أيام",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm font-medium" data-testid={`about-feature-${item.slice(0, 15)}`}>
                    <CheckCircle size={16} className="mt-0.5 flex-shrink-0 text-green-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="inline-block font-bold px-6 py-3 rounded-xl text-white hover:opacity-90 transition-all"
                style={{ background: "hsl(214 75% 28%)" }}
                data-testid="about-contact-btn"
              >
                تواصل معنا
              </Link>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Clock, value: "18+", label: "سنة من الخبرة", color: "text-blue-600" },
                { icon: Users, value: "5000+", label: "عميل راضٍ", color: "text-green-600" },
                { icon: Award, value: "99.9%", label: "وقت التشغيل المضمون", color: "text-yellow-600" },
                { icon: Target, value: "45+", label: "متخصص تقني", color: "text-purple-600" },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="bg-muted/40 rounded-2xl p-6 text-center border" data-testid={`about-stat-${stat.label}`}>
                    <Icon size={28} className={`${stat.color} mx-auto mb-2`} />
                    <div className="text-3xl font-black mb-1" style={{ color: "hsl(214 75% 28%)" }}>{stat.value}</div>
                    <div className="text-xs text-muted-foreground font-medium">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Values */}
      <section className="py-16 bg-muted/30" data-testid="vmv-section">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title">رؤيتنا وقيمنا</h2>
          <p className="section-subtitle">المبادئ التي تحكم عملنا وتوجه مسيرتنا نحو التميز</p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: Eye, title: "رؤيتنا", color: "bg-blue-600", desc: "أن نكون الشريك التقني الأول والأكثر ثقة في المملكة العربية السعودية والعالم العربي، من خلال تقديم حلول تقنية مبتكرة تسهم في نجاح عملائنا ورقيهم." },
              { icon: Target, title: "مهمتنا", color: "bg-yellow-500", desc: "تمكين الأفراد والشركات من الاستفادة القصوى من التقنية الحديثة بحلول مبتكرة وموثوقة وبأسعار تنافسية، مع الالتزام بأعلى معايير الجودة وخدمة العملاء." },
              { icon: Heart, title: "قيمنا", color: "bg-green-600", desc: "الجودة، والابتكار، والنزاهة، والتركيز على رضا العميل. نؤمن بأن نجاح عملائنا هو نجاحنا، ونلتزم بتحقيق ذلك من خلال العمل الجاد والتعاون." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-white rounded-2xl p-6 border shadow-sm" data-testid={`vmv-${item.title}`}>
                  <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mb-4`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <h3 className="font-black text-lg mb-3" style={{ color: "hsl(214 75% 28%)" }}>{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Core values */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="bg-white rounded-2xl p-5 border text-center" data-testid={`value-${value.title}`}>
                  <div className="w-10 h-10 rounded-xl hero-gradient flex items-center justify-center mx-auto mb-3">
                    <Icon size={18} className="text-white" />
                  </div>
                  <h3 className="font-bold text-sm mb-2">{value.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{value.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-white" data-testid="timeline-section">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-title">مسيرتنا عبر السنين</h2>
          <p className="section-subtitle">رحلة من الإنجازات والتطور المستمر منذ التأسيس</p>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute right-5 md:right-1/2 top-0 bottom-0 w-0.5 bg-border" />

            <div className="space-y-8">
              {timeline.map((item, i) => (
                <div key={item.year} className={`relative flex items-start gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`} data-testid={`timeline-${item.year}`}>
                  <div className="hidden md:flex flex-1" />
                  {/* Dot */}
                  <div className="absolute right-3 md:right-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full border-4 border-white shadow-md z-10" style={{ background: "hsl(214 75% 28%)" }} />
                  <div className="flex-1 pr-12 md:pr-0">
                    <div className={`bg-muted/40 rounded-2xl p-5 border ${i % 2 === 0 ? "md:mr-6" : "md:ml-6"}`}>
                      <span className="inline-block text-xs font-bold px-2 py-0.5 rounded-full mb-2 text-white" style={{ background: "hsl(40 92% 50%)", color: "hsl(220 25% 12%)" }}>
                        {item.year}
                      </span>
                      <h3 className="font-bold text-base mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 hero-gradient text-white" data-testid="team-section">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-2">فريقنا المتخصص</h2>
          <p className="text-center text-blue-200 mb-10">فريق من المهنيين المتخصصين يعمل بشغف لخدمتك</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((t) => (
              <div key={t.name} className="rounded-2xl p-6 text-center" style={{ background: "rgba(255,255,255,0.08)" }} data-testid={`team-${t.name}`}>
                <div className="w-16 h-16 rounded-full gold-gradient flex items-center justify-center mx-auto mb-3 text-2xl font-black text-white">
                  {t.members}
                </div>
                <h3 className="font-bold text-base mb-1">{t.name}</h3>
                <p className="text-xs text-blue-300">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
