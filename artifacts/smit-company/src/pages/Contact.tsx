import { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle, Clock, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", department: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const departments = [
    "الدعم الفني",
    "المبيعات",
    "الاستضافة والسيرفرات",
    "تصميم المواقع",
    "التسويق الإلكتروني",
    "الشكاوى والمقترحات",
    "أخرى",
  ];

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center" data-testid="contact-success">
        <div className="text-center max-w-md px-4">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-black mb-3" style={{ color: "hsl(214 75% 28%)" }}>تم إرسال طلبك بنجاح!</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            شكراً لتواصلك مع فريق حلول المهام. سيقوم فريقنا المتخصص بمراجعة طلبك والرد عليك في أقرب وقت ممكن، خلال 2-4 ساعات عمل.
          </p>
          <button
            onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", subject: "", department: "", message: "" }); }}
            className="font-bold px-6 py-3 rounded-xl text-white hover:opacity-90 transition-all"
            style={{ background: "hsl(214 75% 28%)" }}
            data-testid="contact-new-ticket"
          >
            فتح تذكرة جديدة
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="hero-gradient text-white py-16" data-testid="contact-hero">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-black mb-3">تواصل معنا</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            فريقنا المتخصص جاهز لمساعدتك على مدار الساعة. افتح تذكرة دعم الآن.
          </p>
        </div>
      </section>

      {/* Contact info */}
      <section className="py-10 bg-white border-b" data-testid="contact-info">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Phone, title: "الهاتف", val: "+966 565 515 077", href: "tel:+966565515077" },
              { icon: Mail, title: "البريد الإلكتروني", val: "info@smit.services", href: "mailto:info@smit.services" },
              { icon: MessageCircle, title: "واتساب", val: "+966 567 769 286", href: "https://wa.me/966567769286" },
              { icon: Clock, title: "ساعات العمل", val: "24/7 على مدار السنة", href: null },
            ].map((c) => {
              const Icon = c.icon;
              const content = (
                <div className="flex items-start gap-3" data-testid={`contact-info-${c.title}`}>
                  <div className="w-10 h-10 rounded-xl hero-gradient flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm mb-0.5">{c.title}</h3>
                    <p className="text-xs text-muted-foreground">{c.val}</p>
                  </div>
                </div>
              );
              return c.href ? (
                <a key={c.title} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                  {content}
                </a>
              ) : (
                <div key={c.title}>{content}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="py-16 bg-muted/30" data-testid="contact-form-section">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl border p-8 shadow-sm">
                <h2 className="text-2xl font-black mb-2" style={{ color: "hsl(214 75% 28%)" }}>فتح تذكرة دعم</h2>
                <p className="text-muted-foreground text-sm mb-6">أرسل لنا تفاصيل استفساركم وسنتواصل معك في أقرب وقت</p>

                <form onSubmit={handleSubmit} className="space-y-4" data-testid="contact-form">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-1.5" htmlFor="contact-name">الاسم الكامل *</label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                        placeholder="أدخل اسمك الكامل"
                        data-testid="input-name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1.5" htmlFor="contact-email">البريد الإلكتروني *</label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                        placeholder="example@email.com"
                        dir="ltr"
                        data-testid="input-email"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-1.5" htmlFor="contact-phone">رقم الهاتف</label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                        placeholder="+966 5XX XXX XXX"
                        dir="ltr"
                        data-testid="input-phone"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-1.5" htmlFor="contact-department">القسم</label>
                      <select
                        id="contact-department"
                        value={form.department}
                        onChange={(e) => setForm({ ...form, department: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                        data-testid="select-department"
                      >
                        <option value="">اختر القسم</option>
                        {departments.map((d) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-1.5" htmlFor="contact-subject">موضوع التذكرة *</label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="أدخل موضوع التذكرة"
                      data-testid="input-subject"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-1.5" htmlFor="contact-message">الرسالة *</label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
                      placeholder="اكتب رسالتك هنا وسيتواصل معك فريقنا في أقرب وقت..."
                      data-testid="textarea-message"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full font-bold py-3 rounded-xl text-white flex items-center justify-center gap-2 hover:opacity-90 transition-all"
                    style={{ background: "hsl(214 75% 28%)" }}
                    data-testid="button-submit"
                  >
                    <Send size={16} />
                    إرسال التذكرة
                  </button>
                </form>
              </div>
            </div>

            {/* Sidebar info */}
            <div className="lg:col-span-2 space-y-5">
              {/* Address */}
              <div className="bg-white rounded-2xl border p-6 shadow-sm">
                <h3 className="font-bold text-base mb-4" style={{ color: "hsl(214 75% 28%)" }}>معلومات التواصل</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-sm">العنوان</div>
                      <div className="text-sm text-muted-foreground">جدة، المملكة العربية السعودية</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone size={18} className="text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-sm">الهاتف</div>
                      <div className="text-sm text-muted-foreground" dir="ltr">+966 565 515 077</div>
                      <div className="text-sm text-muted-foreground" dir="ltr">+966 567 461 628</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail size={18} className="text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-sm">البريد الإلكتروني</div>
                      <div className="text-sm text-muted-foreground">info@smit.services</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp */}
              <a
                href="https://wa.me/966567769286"
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-green-600 text-white rounded-2xl p-6 hover:bg-green-700 transition-colors"
                data-testid="whatsapp-contact"
              >
                <div className="flex items-center gap-3 mb-2">
                  <MessageCircle size={24} />
                  <span className="font-bold text-base">تواصل عبر واتساب</span>
                </div>
                <p className="text-sm text-green-100">انقر هنا للتواصل المباشر مع فريق الدعم عبر واتساب</p>
              </a>

              {/* Response time */}
              <div className="bg-white rounded-2xl border p-6 shadow-sm">
                <h3 className="font-bold text-sm mb-3" style={{ color: "hsl(214 75% 28%)" }}>أوقات الاستجابة المضمونة</h3>
                <div className="space-y-2">
                  {[
                    { type: "طوارئ", time: "أقل من 1 ساعة", color: "text-red-600" },
                    { type: "عاجل", time: "2-4 ساعات", color: "text-orange-600" },
                    { type: "عادي", time: "4-12 ساعة", color: "text-blue-600" },
                    { type: "استفسار", time: "12-24 ساعة", color: "text-green-600" },
                  ].map((r) => (
                    <div key={r.type} className="flex items-center justify-between text-sm" data-testid={`response-time-${r.type}`}>
                      <span className={`font-semibold ${r.color}`}>{r.type}</span>
                      <span className="text-muted-foreground">{r.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
