import { Link } from "wouter";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="text-white" style={{ background: "hsl(214 75% 18%)" }}>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center text-white font-black text-lg">
                S
              </div>
              <div className="leading-tight">
                <div className="font-black text-base">حلول المهام</div>
                <div className="text-xs text-blue-300 font-semibold">SMIT Solutions</div>
              </div>
            </div>
            <p className="text-sm text-blue-200 leading-relaxed mb-4">
              شركة حلول المهام للحلول التقنية المتكاملة - نقدم خدمات الاستضافة وتصميم المواقع والتسويق الرقمي منذ عام 2006.
            </p>
            <div className="flex gap-3">
              {[
                { href: "https://facebook.com/smit.services", icon: "f" },
                { href: "https://twitter.com/smit.services", icon: "t" },
                { href: "https://linkedin.com/company/smit-services", icon: "in" },
                { href: "https://instagram.com/smit.services", icon: "ig" },
              ].map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-colors hover:text-yellow-300"
                  style={{ background: "rgba(255,255,255,0.1)" }}
                  data-testid={`footer-social-${s.icon}`}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-base mb-4 text-yellow-400">خدماتنا</h3>
            <ul className="space-y-2">
              {[
                { label: "الاستضافة المشتركة", href: "/sharedhosting" },
                { label: "سيرفرات VPS", href: "/vps-managed" },
                { label: "سيرفرات مخصصة", href: "/servers-managed" },
                { label: "تصميم المواقع", href: "/web-design" },
                { label: "المتاجر الإلكترونية", href: "/e-commerce" },
                { label: "التسويق الإلكتروني", href: "/digital-marketing" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-blue-200 hover:text-yellow-300 transition-colors"
                    data-testid={`footer-link-${item.href.replace("/", "")}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-bold text-base mb-4 text-yellow-400">روابط مهمة</h3>
            <ul className="space-y-2">
              {[
                { label: "عن الشركة", href: "/about" },
                { label: "أعمالنا", href: "https://gallery.smit.services" },
                { label: "العروض الخاصة", href: "/sharedhosting" },
                { label: "فتح تذكرة دعم", href: "/contact" },
                { label: "تسجيل الدخول", href: "/login" },
                { label: "إنشاء حساب", href: "/register" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-blue-200 hover:text-yellow-300 transition-colors"
                    data-testid={`footer-quick-${item.label}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-base mb-4 text-yellow-400">تواصل معنا</h3>
            <ul className="space-y-3">
              <li>
                <a href="tel:+966565515077" className="flex items-start gap-2 text-sm text-blue-200 hover:text-yellow-300 transition-colors" data-testid="footer-phone1">
                  <Phone size={14} className="mt-0.5 flex-shrink-0" />
                  <span dir="ltr">+966 565 515 077</span>
                </a>
              </li>
              <li>
                <a href="tel:+966567461628" className="flex items-start gap-2 text-sm text-blue-200 hover:text-yellow-300 transition-colors" data-testid="footer-phone2">
                  <Phone size={14} className="mt-0.5 flex-shrink-0" />
                  <span dir="ltr">+966 567 461 628</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@smit.services" className="flex items-start gap-2 text-sm text-blue-200 hover:text-yellow-300 transition-colors" data-testid="footer-email">
                  <Mail size={14} className="mt-0.5 flex-shrink-0" />
                  <span>info@smit.services</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/966567769286"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-sm text-blue-200 hover:text-yellow-300 transition-colors"
                  data-testid="footer-whatsapp"
                >
                  <MessageCircle size={14} className="mt-0.5 flex-shrink-0" />
                  <span dir="ltr">+966 567 769 286</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 text-sm text-blue-200">
                  <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                  <span>جدة، المملكة العربية السعودية</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-blue-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-xs text-blue-300">
            © {new Date().getFullYear()} شركة حلول المهام. جميع الحقوق محفوظة.
          </p>
          <p className="text-xs text-blue-300">
            SMIT Solutions — Established 2006
          </p>
        </div>
      </div>
    </footer>
  );
}
