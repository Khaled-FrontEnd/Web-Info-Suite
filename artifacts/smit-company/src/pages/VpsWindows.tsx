import { useState } from "react";
import { Check, Server, Cpu, HardDrive, Wifi, Monitor } from "lucide-react";
import { Link } from "wouter";

const plans = [
  { id: "vps-w1", name: "VPS-W1", priceUSD: 19.99, priceSAR: 74.96, ram: "2 GB", cpu: "2 vCPU", storage: "60 GB NVMe", bandwidth: "1 TB", badge: null },
  { id: "vps-w2", name: "VPS-W2", priceUSD: 34.99, priceSAR: 131.21, ram: "4 GB", cpu: "4 vCPU", storage: "120 GB NVMe", bandwidth: "2 TB", badge: "الأكثر طلباً" },
  { id: "vps-w3", name: "VPS-W3", priceUSD: 59.99, priceSAR: 224.96, ram: "8 GB", cpu: "6 vCPU", storage: "240 GB NVMe", bandwidth: "4 TB", badge: null },
  { id: "vps-w4", name: "VPS-W4", priceUSD: 99.99, priceSAR: 374.96, ram: "16 GB", cpu: "8 vCPU", storage: "480 GB NVMe", bandwidth: "8 TB", badge: null },
];

export default function VpsWindows() {
  const [currency, setCurrency] = useState<"USD" | "SAR">("USD");

  return (
    <div>
      <section className="hero-gradient text-white py-16" data-testid="vps-windows-hero">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-black mb-3">سيرفرات VPS ويندوز</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            سيرفرات VPS مع نظام Windows Server لتشغيل تطبيقاتك المخصصة بكفاءة عالية
          </p>
        </div>
      </section>

      <section className="py-10 bg-white border-b" data-testid="windows-highlights">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Monitor, title: "Windows Server", desc: "أحدث إصدارات Windows Server 2019/2022" },
              { icon: Cpu, title: "معالجات قوية", desc: "Intel Xeon و AMD EPYC بأعلى أداء" },
              { icon: HardDrive, title: "NVMe SSD", desc: "أقراص NVMe فائقة السرعة" },
              { icon: Server, title: "RDP جاهز", desc: "وصول RDP مباشر لسيرفرك" },
            ].map((h) => {
              const Icon = h.icon;
              return (
                <div key={h.title} className="flex items-start gap-3" data-testid={`windows-highlight-${h.title}`}>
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

      <section className="py-16 bg-muted/30" data-testid="windows-plans">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title">باقات VPS ويندوز</h2>
          <p className="section-subtitle">جميع الباقات تشمل ترخيص Windows Server الأصلي</p>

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
                  <li className="flex items-center gap-2"><Check size={13} className="text-green-600" /><span>Windows Server مرخص</span></li>
                  <li className="flex items-center gap-2"><Check size={13} className="text-green-600" /><span>وصول RDP</span></li>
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

      <section className="py-12 bg-white" data-testid="windows-features">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-title">مميزات جميع باقات ويندوز</h2>
          <div className="grid sm:grid-cols-2 gap-3 mt-8">
            {["Windows Server 2019/2022 مرخص", "وصول RDP مباشر", "لوحة تحكم سهلة الاستخدام", "حماية DDoS", "أقراص NVMe SSD", "شبكة 1 Gbps", "دعم فني 24/7", "نسخ احتياطي اختياري"].map((f) => (
              <div key={f} className="flex items-center gap-2 p-3 bg-muted/30 rounded-xl" data-testid={`feature-${f}`}>
                <Check size={14} className="text-green-600 flex-shrink-0" />
                <span className="text-sm font-medium">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 hero-gradient text-white text-center" data-testid="windows-cta">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="text-2xl font-black mb-3">تحتاج سيرفر ويندوز مخصص؟</h2>
          <p className="text-blue-200 mb-5">تواصل معنا للحصول على عرض خاص</p>
          <Link href="/contact" className="inline-block font-bold px-8 py-3 rounded-xl hover:opacity-90 transition-all" style={{ background: "hsl(40 92% 50%)", color: "hsl(220 25% 12%)" }} data-testid="windows-cta-btn">
            تواصل معنا
          </Link>
        </div>
      </section>
    </div>
  );
}
