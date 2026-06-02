import { useState } from "react";
import { Check, Server, Cpu, HardDrive, Wifi, Shield, HeadphonesIcon } from "lucide-react";
import { Link } from "wouter";

const plans = [
  { id: "vps-m1", name: "VPS-M1", priceUSD: 14.99, priceSAR: 56.21, ram: "2 GB", cpu: "2 vCPU", storage: "40 GB NVMe", bandwidth: "2 TB", badge: null },
  { id: "vps-m2", name: "VPS-M2", priceUSD: 24.99, priceSAR: 93.71, ram: "4 GB", cpu: "4 vCPU", storage: "80 GB NVMe", bandwidth: "4 TB", badge: "الأكثر طلباً" },
  { id: "vps-m3", name: "VPS-M3", priceUSD: 44.99, priceSAR: 168.71, ram: "8 GB", cpu: "6 vCPU", storage: "160 GB NVMe", bandwidth: "8 TB", badge: null },
  { id: "vps-m4", name: "VPS-M4", priceUSD: 79.99, priceSAR: 299.96, ram: "16 GB", cpu: "8 vCPU", storage: "320 GB NVMe", bandwidth: "16 TB", badge: "الأفضل أداءً" },
];

const managedFeatures = [
  { icon: Shield, title: "إدارة كاملة", desc: "فريقنا الفني يدير السيرفر بالكامل نيابة عنك" },
  { icon: HeadphonesIcon, title: "دعم أولوية", desc: "دعم فني مخصص ذو أولوية عالية 24/7" },
  { icon: Server, title: "مراقبة مستمرة", desc: "مراقبة 24/7 لأداء السيرفر وحل المشكلات فوراً" },
  { icon: HardDrive, title: "نسخ احتياطي يومي", desc: "نسخ احتياطي يومي تلقائي لبياناتك" },
];

export default function VpsManaged() {
  const [currency, setCurrency] = useState<"USD" | "SAR">("USD");

  return (
    <div>
      <section className="hero-gradient text-white py-16" data-testid="vps-managed-hero">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-black mb-3">سيرفرات VPS المدارة</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            استمتع بأداء VPS فائق مع إدارة كاملة من فريقنا الفني المتخصص
          </p>
        </div>
      </section>

      <section className="py-10 bg-white border-b" data-testid="managed-features-bar">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {managedFeatures.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="flex items-start gap-3" data-testid={`managed-feature-${f.title}`}>
                  <div className="w-10 h-10 rounded-xl hero-gradient flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm mb-0.5">{f.title}</h3>
                    <p className="text-xs text-muted-foreground">{f.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30" data-testid="managed-plans">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title">باقات VPS المدار</h2>
          <p className="section-subtitle">أداء استثنائي مع إدارة متكاملة من خبرائنا</p>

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
              <div key={plan.id} className={`price-card ${plan.badge === "الأكثر طلباً" ? "featured" : ""}`} data-testid={`plan-${plan.id}`}>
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
                  {[{ icon: Cpu, val: plan.cpu }, { icon: Server, val: plan.ram + " RAM" }, { icon: HardDrive, val: plan.storage }, { icon: Wifi, val: plan.bandwidth + " / شهر" }].map((s) => {
                    const Icon = s.icon;
                    return (
                      <li key={s.val} className="flex items-center gap-2">
                        <Icon size={13} className="text-primary flex-shrink-0" />
                        <span className="font-semibold">{s.val}</span>
                      </li>
                    );
                  })}
                  <li className="flex items-center gap-2"><Check size={13} className="text-green-600" /><span>إدارة كاملة مشمولة</span></li>
                  <li className="flex items-center gap-2"><Check size={13} className="text-green-600" /><span>نسخ احتياطي يومي</span></li>
                </ul>
                <Link href="/contact"
                  className="block w-full text-center font-bold py-2.5 rounded-xl hover:opacity-90 transition-all"
                  style={plan.badge === "الأكثر طلباً" ? { background: "hsl(214 75% 28%)", color: "white" } : { background: "hsl(214 15% 94%)", color: "hsl(214 75% 28%)" }}
                  data-testid={`order-${plan.id}`}>
                  اشترك الآن
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 hero-gradient text-white text-center" data-testid="managed-cta">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="text-2xl font-black mb-3">هل تحتاج خطة مخصصة؟</h2>
          <p className="text-blue-200 mb-5">تواصل معنا لتحصل على عرض سعر مخصص لاحتياجاتك</p>
          <Link href="/contact" className="inline-block font-bold px-8 py-3 rounded-xl hover:opacity-90 transition-all" style={{ background: "hsl(40 92% 50%)", color: "hsl(220 25% 12%)" }} data-testid="managed-cta-btn">
            طلب عرض مخصص
          </Link>
        </div>
      </section>
    </div>
  );
}
