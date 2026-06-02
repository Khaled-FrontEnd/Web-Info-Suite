import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";

const services = [
  { label: "الاستضافة المشتركة", href: "/sharedhosting" },
  { label: "VPS غير مدار", href: "/vps-unmanaged" },
  { label: "VPS مدار", href: "/vps-managed" },
  { label: "VPS ويندوز", href: "/vps-windows" },
  { label: "سيرفرات مخصصة", href: "/servers-managed" },
  { label: "تصميم المواقع", href: "/web-design" },
  { label: "المتاجر الإلكترونية", href: "/e-commerce" },
  { label: "التسويق الإلكتروني", href: "/digital-marketing" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location]);

  return (
    <header className="sticky top-0 z-50" data-testid="navbar">
      {/* Top bar */}
      <div className="hero-gradient text-white py-1.5 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between text-xs">
          <div className="flex items-center gap-4">
            <a href="tel:+966565515077" className="flex items-center gap-1 hover:text-yellow-300 transition-colors">
              <Phone size={12} />
              <span dir="ltr">+966 565 515 077</span>
            </a>
            <a href="mailto:info@smit.services" className="flex items-center gap-1 hover:text-yellow-300 transition-colors">
              <Mail size={12} />
              <span>info@smit.services</span>
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a href="https://facebook.com/smit.services" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300 transition-colors">
              <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="https://twitter.com/smit_services" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300 transition-colors">
              <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
            </a>
            <a href="https://linkedin.com/company/smit-services" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300 transition-colors">
              <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav
        className={`bg-white border-b transition-shadow duration-300 ${scrolled ? "shadow-lg" : ""}`}
        data-testid="main-nav"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 flex-shrink-0" data-testid="logo-link">
              <div className="w-10 h-10 rounded-xl hero-gradient flex items-center justify-center text-white font-black text-lg">
                S
              </div>
              <div className="leading-tight">
                <div className="font-black text-base" style={{ color: "hsl(214 75% 28%)" }}>حلول المهام</div>
                <div className="text-xs text-muted-foreground font-semibold">SMIT Solutions</div>
              </div>
            </Link>

            {/* Desktop menu */}
            <div className="hidden lg:flex items-center gap-1">
              <NavItem href="/" label="الرئيسية" current={location === "/"} />
              <NavItem href="/about" label="عن الشركة" current={location === "/about"} />

              {/* Services dropdown */}
              <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
                <button
                  className={`nav-link flex items-center gap-1 px-3 py-2 rounded-lg transition-colors ${servicesOpen ? "text-primary bg-primary/5" : "text-foreground hover:text-primary hover:bg-primary/5"}`}
                  data-testid="nav-services"
                >
                  الخدمات
                  <ChevronDown size={14} className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                </button>
                {servicesOpen && (
                  <div className="absolute top-full right-0 w-52 bg-white border rounded-xl shadow-xl py-2 mt-1 z-50" data-testid="services-dropdown">
                    {services.map((s) => (
                      <Link
                        key={s.href}
                        href={s.href}
                        className="block px-4 py-2.5 text-sm font-medium hover:bg-primary/5 hover:text-primary transition-colors"
                        data-testid={`nav-service-${s.href.replace("/", "")}`}
                      >
                        {s.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <NavItem href="/contact" label="فتح تذكرة" current={location === "/contact"} />
            </div>

            {/* CTA + Mobile toggle */}
            <div className="flex items-center gap-2">
              <div className="hidden md:flex items-center gap-2">
                <Link
                  href="/login"
                  className="text-sm font-semibold px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors"
                  data-testid="nav-login"
                >
                  تسجيل الدخول
                </Link>
                <Link
                  href="/register"
                  className="text-sm font-semibold px-4 py-2 rounded-lg text-white transition-colors hover:opacity-90"
                  style={{ background: "hsl(214 75% 28%)" }}
                  data-testid="nav-register"
                >
                  حساب جديد
                </Link>
              </div>
              <button
                className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                data-testid="mobile-menu-toggle"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t bg-white px-4 py-3 space-y-1" data-testid="mobile-menu">
            <MobileNavItem href="/" label="الرئيسية" />
            <MobileNavItem href="/about" label="عن الشركة" />
            <div className="pt-1 pb-1">
              <p className="text-xs font-bold text-muted-foreground px-3 py-1 uppercase">الخدمات</p>
              {services.map((s) => (
                <MobileNavItem key={s.href} href={s.href} label={s.label} indent />
              ))}
            </div>
            <MobileNavItem href="/contact" label="فتح تذكرة" />
            <div className="flex gap-2 pt-2">
              <Link href="/login" className="flex-1 text-center text-sm font-semibold px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors" data-testid="mobile-nav-login">
                تسجيل الدخول
              </Link>
              <Link href="/register" className="flex-1 text-center text-sm font-semibold px-4 py-2 rounded-lg text-white hover:opacity-90 transition-colors" style={{ background: "hsl(214 75% 28%)" }} data-testid="mobile-nav-register">
                حساب جديد
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

function NavItem({ href, label, current }: { href: string; label: string; current: boolean }) {
  return (
    <Link
      href={href}
      className={`nav-link px-3 py-2 rounded-lg transition-colors text-sm font-semibold ${current ? "text-primary bg-primary/5" : "text-foreground hover:text-primary hover:bg-primary/5"}`}
      data-testid={`nav-${label}`}
    >
      {label}
    </Link>
  );
}

function MobileNavItem({ href, label, indent = false }: { href: string; label: string; indent?: boolean }) {
  return (
    <Link
      href={href}
      className={`block px-3 py-2 rounded-lg text-sm font-medium hover:bg-primary/5 hover:text-primary transition-colors ${indent ? "pr-6 text-muted-foreground" : ""}`}
      data-testid={`mobile-nav-${label}`}
    >
      {label}
    </Link>
  );
}
