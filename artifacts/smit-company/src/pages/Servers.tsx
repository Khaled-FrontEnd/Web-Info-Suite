import { useState } from "react";
import { Check, Server, Cpu, HardDrive, Wifi, Shield } from "lucide-react";
import { Link } from "wouter";

const plans = [
  { id: "ds1", name: "DS1", priceUSD: 149, priceSAR: 558.75, ram: "32 GB", cpu: "Intel Xeon E3-1230 4 أنوية", storage: "2 × 1 TB SSD", bandwidth: "غير محدود", badge: null },
  { id: "ds2", name: "DS2", priceUSD: 229, priceSAR: 858.75, ram: "64 GB", cpu: "Intel Xeon E5-2620 6 أنوية", storage: "2 × 2 TB SSD", bandwidth: "غير محدود", badge: "الأكثر طلباً" },
  { id: "ds3", name: "DS3", priceUSD: 349, priceSAR: 1308.75, ram: "128 GB", cpu: "Intel Xeon E5-2680 8 أنوية", storage: "4 × 2 TB NVMe", bandwidth: "غير محدود", badge: null },
  { id: "ds4", name: "DS4", priceUSD: 499, priceSAR: 1871.25, ram: "256 GB", cpu: "AMD EPYC 7302 16 نواة", storage: "4 × 4 TB NVMe", bandwidth: "غير محدود", badge: "الأقوى" },
];

export default function Servers() {
  const [currency, setCurrency] = useState<"USD" | "SAR">("USD");

  return (
    <div>
      <section className="hero-gradient text-white py-16" data-testid="servers-hero">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-black mb-3">السيرفرات المخصصة المدارة</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            سيرفرات فيزيائية مخصصة بالكامل لك مع إدارة كاملة من فريقنا المتخصص
          </p>
        </div>
      </section>

      <section className="py-10 bg-white border-b" data-testid="servers-highlights">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Server, title: "موارد فيزيائية كاملة", desc: "جميع موارد السيرفر مخصصة لك وحدك" },
              { icon: Shield, title: "أمان عالي", desc: "حماية متقدمة وجدران حماية متعددة" },
              { icon: Cpu, title: "أعلى أداء", desc: "معالجات Intel Xeon وAMD EPYC" },
              { icon: Wifi, title: "باندويث غير محدود", desc: "شبكة 10 Gbps بدون حد للاستخدام" },
            ].map((h) => {
              const Icon = h.icon;
              return (
                <div key={h.title} className="flex items-start gap-3" data-testid={`server-highlight-${h.title}`}>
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

      <section className="py-16 bg-muted/30" data-testid="servers-plans">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title">باقات السيرفرات المخصصة</h2>
          <p className="section-subtitle">قوة لا مثيل لها مع إدارة كاملة من خبرائنا</p>

          <div className="flex justify-center mb-8">
            <div className="inline-flex rounded-xl border bg-white p-1 gap-1">
              {(["USD", "SAR"] as const).map((c) => (
                <button key={c} onClick={() => setCurrency(c)}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${currency === c ? "text-white" : "hover:bg-muted"}`}
                  style={currency === c ? { background: "hsl(214 75% 28%)" } : {}}
                  data-testid={`currency-${c.toLowerCase()}`}>
                  {c === "USD" ? "USD $" : "ريال SAR"}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan) => (
              <div key={plan.id} className={`price-card ${plan.badge === "الأكثر طلباً" ? "featured" : ""}`} data-testid={`server-plan-${plan.id}`}>
                {plan.badge && (
                  <div className="absolute -top-3 right-1/2 translate-x-1/2">
                    <span className="text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap" style={{ background: "hsl(40 92% 50%)", color: "hsl(220 25% 12%)" }}>{plan.badge}</span>
                  </div>
                )}
                <div className="text-center pt-2 mb-5">
                  <div className="font-black text-xl mb-1" style={{ color: "hsl(214 75% 28%)" }}>{plan.name}</div>
                  <div className="text-3xl font-black">{currency === "USD" ? `$${plan.priceUSD}` : `${plan.priceSAR} ر.س`}</div>
                  <div className="text-xs text-muted-foreground">/ شهرياً</div>
                </div>
                <ul className="space-y-2.5 mb-6 text-sm">
                  <li className="flex items-start gap-2"><Cpu size={13} className="text-primary flex-shrink-0 mt-0.5" /><span className="font-medium">{plan.cpu}</span></li>
                  <li className="flex items-center gap-2"><Server size={13} className="text-primary flex-shrink-0" /><span className="font-medium">{plan.ram} RAM</span></li>
                  <li className="flex items-center gap-2"><HardDrive size={13} className="text-primary flex-shrink-0" /><span className="font-medium">{plan.storage}</span></li>
                  <li className="flex items-center gap-2"><Wifi size={13} className="text-primary flex-shrink-0" /><span className="font-medium">{plan.bandwidth}</span></li>
                  <li className="flex items-center gap-2"><Check size={13} className="text-green-600" /><span>إدارة كاملة</span></li>
                  <li className="flex items-center gap-2"><Check size={13} className="text-green-600" /><span>مراقبة 24/7</span></li>
                </ul>
                <Link href="/contact"
                  className="block w-full text-center font-bold py-2.5 rounded-xl hover:opacity-90 transition-all"
                  style={plan.badge === "الأكثر طلباً" ? { background: "hsl(214 75% 28%)", color: "white" } : { background: "hsl(214 15% 94%)", color: "hsl(214 75% 28%)" }}
                  data-testid={`order-server-${plan.id}`}>
                  اطلب الآن
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white" data-testid="servers-features">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-title">ما يشمله السيرفر المخصص</h2>
          <div className="grid sm:grid-cols-2 gap-3 mt-8">
            {["موارد فيزيائية كاملة مخصصة لك", "إدارة وتهيئة كاملة من فريقنا", "نظام تشغيل حسب اختيارك", "لوحة تحكم IPMI / iDRAC", "مراقبة 24/7 للأداء والتوافر", "نسخ احتياطي يومي تلقائي", "حماية DDoS متقدمة", "شبكة 10 Gbps غير محدودة", "دعم فني أولوية 24/7", "جدار حماية مخصص", "شهادات SSL مجانية", "تثبيت البرامج حسب الطلب"].map((f) => (
              <div key={f} className="flex items-center gap-2 p-3 bg-muted/30 rounded-xl" data-testid={`server-feature-${f}`}>
                <Check size={14} className="text-green-600 flex-shrink-0" />
                <span className="text-sm font-medium">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 hero-gradient text-white text-center" data-testid="servers-cta">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="text-2xl font-black mb-3">تحتاج سيرفراً مخصصاً؟</h2>
          <p className="text-blue-200 mb-5">تواصل معنا للحصول على عرض مخصص لاحتياجاتك</p>
          <Link href="/contact" className="inline-block font-bold px-8 py-3 rounded-xl hover:opacity-90 transition-all" style={{ background: "hsl(40 92% 50%)", color: "hsl(220 25% 12%)" }} data-testid="servers-cta-btn">
            احصل على عرض سعر
          </Link>
        </div>
      </section>
    </div>
  );
}
