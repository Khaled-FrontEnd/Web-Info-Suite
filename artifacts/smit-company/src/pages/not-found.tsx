import { Link } from "wouter";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4" data-testid="not-found-page">
      <div className="text-center max-w-md">
        <div className="text-8xl font-black mb-4" style={{ color: "hsl(214 75% 28%)" }}>404</div>
        <h1 className="text-2xl font-black mb-3">الصفحة غير موجودة</h1>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها أو حذفها.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-bold px-6 py-3 rounded-xl text-white hover:opacity-90 transition-all"
            style={{ background: "hsl(214 75% 28%)" }}
            data-testid="go-home"
          >
            <Home size={16} />
            الصفحة الرئيسية
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 font-bold px-6 py-3 rounded-xl border hover:bg-muted transition-all"
            style={{ borderColor: "hsl(214 75% 28%)", color: "hsl(214 75% 28%)" }}
            data-testid="go-contact"
          >
            تواصل معنا
          </Link>
        </div>
      </div>
    </div>
  );
}
