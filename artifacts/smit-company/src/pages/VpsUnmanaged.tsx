import { useState } from "react";
import { Check, X, Server, Cpu, HardDrive, Wifi } from "lucide-react";
import { Link } from "wouter";

const plans = [
  {
    id: "vps-u1",
    name: "VPS-U1",
    priceUSD: 5.99,
    priceSAR: 22.46,
    ram: "1 GB",
    cpu: "1 vCPU",
    storage: "20 GB NVMe",
    bandwidth: "1 TB",
    os: ["Ubuntu", "CentOS", "Debian", "AlmaLinux"],
    badge: null,
  },
  {
    id: "vps-u2",
    name: "VPS-U2",
    priceUSD: 10.99,
    priceSAR: 41.21,
    ram: "2 GB",
    cpu: "2 vCPU",
    storage: "40 GB NVMe",
    bandwidth: "2 TB",
    os: ["Ubuntu", "CentOS", "Debian", "AlmaLinux"],
    badge: "الأكثر طلباً",
  },
  {
    id: "vps-u3",
    name: "VPS-U3",
    priceUSD: 19.99,
    priceSAR: 74.96,
    ram: "4 GB",
    cpu: "4 vCPU",
    storage: "80 GB NVMe",
    bandwidth: "4 TB",
    os: ["Ubuntu", "CentOS", "Debian", "AlmaLinux"],
    badge: null,
  },
  {
    id: "vps-u4",
    name: "VPS-U4",
    priceUSD: 36.99,
    priceSAR: 138.71,
    ram: "8 GB",
    cpu: "6 vCPU",
    storage: "160 GB NVMe",
    bandwidth: "8 TB",
    os: ["Ubuntu", "CentOS", "Debian", "AlmaLinux"],
    badge: null,
  },
  {
    id: "vps-u5",
    name: "VPS-U5",
    priceUSD: 69.99,
    priceSAR: 262.46,
    ram: "16 GB",
    cpu: "8 vCPU",
    storage: "320 GB NVMe",
    bandwidth: "16 TB",
    os: ["Ubuntu", "CentOS", "Debian", "AlmaLinux"],
    badge: "الأفضل أداءً",
  },
];

const features = [
  "وصول Root كامل",
  "عناوين IPv4 و IPv6",
  "لوحة تحكم Virtualizor",
  "إعادة التشغيل من لوحة التحكم",
  "نسخ احتياطي اختياري",
  "شبكة 1 Gbps",
  "أقراص NVMe SSD",
  "حماية DDoS أساسية",
];

export default function VpsUnmanaged() {
  const [currency, setCurrency] = useState<"USD" | "SAR">("USD");

  return (
    <div>
      <section className="hero-gradient text-white py-16" data-testid="vps-unmanaged-hero">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-black mb-3">سيرفرات VPS غير مدارة</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            موارد مخصصة بالكامل لك مع وصول Root كامل وتحكم كلي في سيرفرك
          </p>
        </div>
      </section>

      <section className="py-10 bg-white border-b" data-testid="vps-specs-highlight">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Cpu, label: "معالجات حديثة", val: "Intel/AMD EPYC" },
              { icon: HardDrive, label: "تخزين", val: "NVMe SSD" },
              { icon: Wifi, label: "شبكة", val: "1 Gbps" },
              { icon: Server, label: "وصول", val: "Root كامل" },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="flex items-center gap-3" data-testid={`vps-spec-${s.label}`}>
                  <div className="w-10 h-10 rounded-xl hero-gradient flex items-center justify-center">
                    <Icon size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-sm">{s.val}</div>
                    <div className="text-xs text-muted-foreground">{s.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30" data-testid="vps-plans">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title">باقات VPS غير المدار</h2>
          <p className="section-subtitle">اختر الباقة التي تناسب متطلبات مشروعك</p>

          <div className="flex justify-center mb-8">
            <div className="inline-flex rounded-xl border bg-white p-1 gap-1" data-testid="currency-toggle">
              {(["USD", "SAR"] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${currency === c ? "text-white" : "hover:bg-muted"}`}
                  style={currency === c ? { background: "hsl(214 75% 28%)" } : {}}
                  data-testid={`currency-${c.toLowerCase()}`}
                >
                  {c === "USD" ? "USD $" : "ريال SAR"}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {plans.map((plan) => (
              <div key={plan.id} className={`price-card ${plan.badge === "الأكثر طلباً" ? "featured" : ""}`} data-testid={`vps-plan-${plan.id}`}>
                {plan.badge && (
                  <div className="absolute -top-3 right-1/2 translate-x-1/2">
                    <span className="text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap" style={{ background: "hsl(40 92% 50%)", color: "hsl(220 25% 12%)" }}>
                      {plan.badge}
                    </span>
                  </div>
                )}
                <div className="text-center pt-2 mb-4">
                  <div className="font-black text-lg mb-1" style={{ color: "hsl(214 75% 28%)" }}>{plan.name}</div>
                  <div className="text-2xl font-black">
                    {currency === "USD" ? `$${plan.priceUSD}` : `${plan.priceSAR} ر.س`}
                  </div>
                  <div className="text-xs text-muted-foreground">/ شهرياً</div>
                </div>
                <ul className="space-y-2 mb-5 text-sm">
                  {[
                    { icon: Cpu, val: plan.cpu },
                    { icon: Server, val: plan.ram + " RAM" },
                    { icon: HardDrive, val: plan.storage },
                    { icon: Wifi, val: plan.bandwidth + " / شهر" },
                  ].map((spec) => {
                    const Icon = spec.icon;
                    return (
                      <li key={spec.val} className="flex items-center gap-2">
                        <Icon size={13} className="text-muted-foreground flex-shrink-0" />
                        <span className="font-medium">{spec.val}</span>
                      </li>
                    );
                  })}
                </ul>
                <Link
                  href="/contact"
                  className="block w-full text-center font-bold py-2.5 rounded-xl transition-all hover:opacity-90 text-sm"
                  style={plan.badge === "الأكثر طلباً"
                    ? { background: "hsl(214 75% 28%)", color: "white" }
                    : { background: "hsl(214 15% 94%)", color: "hsl(214 75% 28%)" }
                  }
                  data-testid={`vps-order-${plan.id}`}
                >
                  اشترك الآن
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white" data-testid="vps-features-section">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-title">مميزات جميع باقات VPS</h2>
          <div className="grid sm:grid-cols-2 gap-3 mt-8">
            {features.map((f) => (
              <div key={f} className="flex items-center gap-2 p-3 bg-muted/30 rounded-xl" data-testid={`vps-feature-${f}`}>
                <Check size={14} className="text-green-600 flex-shrink-0" />
                <span className="text-sm font-medium">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 hero-gradient text-white text-center" data-testid="vps-cta">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="text-2xl font-black mb-3">تحتاج مساعدة في الاختيار؟</h2>
          <p className="text-blue-200 mb-5">فريقنا الفني جاهز لمساعدتك</p>
          <Link href="/contact" className="inline-block font-bold px-8 py-3 rounded-xl hover:opacity-90 transition-all" style={{ background: "hsl(40 92% 50%)", color: "hsl(220 25% 12%)" }} data-testid="vps-cta-btn">
            تواصل معنا
          </Link>
        </div>
      </section>
    </div>
  );
}
