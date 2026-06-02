import { useState } from "react";
import { Link } from "wouter";
import { Eye, EyeOff, LogIn } from "lucide-react";

export default function Login() {
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4" data-testid="login-page">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 justify-center mb-4" data-testid="login-logo">
            <div className="w-12 h-12 rounded-xl hero-gradient flex items-center justify-center text-white font-black text-xl">
              S
            </div>
          </Link>
          <h1 className="text-2xl font-black" style={{ color: "hsl(214 75% 28%)" }}>تسجيل الدخول</h1>
          <p className="text-muted-foreground text-sm mt-1">مرحباً بك في بوابة عملاء حلول المهام</p>
        </div>

        <div className="bg-white rounded-2xl border shadow-sm p-8">
          <form onSubmit={handleSubmit} className="space-y-4" data-testid="login-form">
            <div>
              <label className="block text-sm font-semibold mb-1.5" htmlFor="login-email">البريد الإلكتروني</label>
              <input
                id="login-email"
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

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-semibold" htmlFor="login-password">كلمة المرور</label>
                <Link href="/contact" className="text-xs font-medium hover:underline" style={{ color: "hsl(214 75% 28%)" }} data-testid="forgot-password">
                  نسيت كلمة المرور؟
                </Link>
              </div>
              <div className="relative">
                <input
                  id="login-password"
                  type={show ? "text" : "password"}
                  required
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors pl-10"
                  placeholder="أدخل كلمة المرور"
                  dir="ltr"
                  data-testid="input-password"
                />
                <button
                  type="button"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setShow(!show)}
                  data-testid="toggle-password"
                >
                  {show ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full font-bold py-3 rounded-xl text-white flex items-center justify-center gap-2 hover:opacity-90 transition-all mt-2"
              style={{ background: "hsl(214 75% 28%)" }}
              data-testid="button-login"
            >
              <LogIn size={16} />
              تسجيل الدخول
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              ليس لديك حساب؟{" "}
              <Link href="/register" className="font-semibold hover:underline" style={{ color: "hsl(214 75% 28%)" }} data-testid="go-register">
                إنشاء حساب جديد
              </Link>
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          بتسجيل الدخول، أنت توافق على{" "}
          <Link href="/contact" className="hover:underline" style={{ color: "hsl(214 75% 28%)" }}>سياسة الخصوصية</Link>
          {" "}و{" "}
          <Link href="/contact" className="hover:underline" style={{ color: "hsl(214 75% 28%)" }}>شروط الاستخدام</Link>
        </p>
      </div>
    </div>
  );
}
