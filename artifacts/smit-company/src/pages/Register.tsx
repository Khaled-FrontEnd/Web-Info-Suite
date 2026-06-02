import { useState } from "react";
import { Link } from "wouter";
import { Eye, EyeOff, UserPlus } from "lucide-react";

export default function Register() {
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
    agree: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirm) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4" data-testid="register-success">
        <div className="text-center max-w-sm">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <UserPlus size={36} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-black mb-2" style={{ color: "hsl(214 75% 28%)" }}>مرحباً بك في حلول المهام!</h2>
          <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
            تم إنشاء حسابك بنجاح. تحقق من بريدك الإلكتروني لتفعيل الحساب.
          </p>
          <Link
            href="/login"
            className="inline-block font-bold px-6 py-3 rounded-xl text-white hover:opacity-90 transition-all"
            style={{ background: "hsl(214 75% 28%)" }}
            data-testid="go-login-btn"
          >
            تسجيل الدخول
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4" data-testid="register-page">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 justify-center mb-4" data-testid="register-logo">
            <div className="w-12 h-12 rounded-xl hero-gradient flex items-center justify-center text-white font-black text-xl">
              S
            </div>
          </Link>
          <h1 className="text-2xl font-black" style={{ color: "hsl(214 75% 28%)" }}>إنشاء حساب جديد</h1>
          <p className="text-muted-foreground text-sm mt-1">انضم لآلاف العملاء الراضين في حلول المهام</p>
        </div>

        <div className="bg-white rounded-2xl border shadow-sm p-8">
          <form onSubmit={handleSubmit} className="space-y-4" data-testid="register-form">
            <div>
              <label className="block text-sm font-semibold mb-1.5" htmlFor="reg-name">الاسم الكامل *</label>
              <input
                id="reg-name"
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
              <label className="block text-sm font-semibold mb-1.5" htmlFor="reg-email">البريد الإلكتروني *</label>
              <input
                id="reg-email"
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
              <label className="block text-sm font-semibold mb-1.5" htmlFor="reg-phone">رقم الجوال</label>
              <input
                id="reg-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                placeholder="+966 5XX XXX XXX"
                dir="ltr"
                data-testid="input-phone"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-semibold mb-1.5" htmlFor="reg-password">كلمة المرور *</label>
                <div className="relative">
                  <input
                    id="reg-password"
                    type={showPass ? "text" : "password"}
                    required
                    minLength={8}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors pl-10"
                    placeholder="8 أحرف على الأقل"
                    dir="ltr"
                    data-testid="input-password"
                  />
                  <button type="button" className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground" onClick={() => setShowPass(!showPass)} data-testid="toggle-password">
                    {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5" htmlFor="reg-confirm">تأكيد كلمة المرور *</label>
                <div className="relative">
                  <input
                    id="reg-confirm"
                    type={showConfirm ? "text" : "password"}
                    required
                    value={form.confirm}
                    onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                    className={`w-full px-3 py-2.5 rounded-xl border text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors pl-10 ${form.confirm && form.password !== form.confirm ? "border-red-400" : "focus:border-primary"}`}
                    placeholder="أعد كلمة المرور"
                    dir="ltr"
                    data-testid="input-confirm-password"
                  />
                  <button type="button" className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground" onClick={() => setShowConfirm(!showConfirm)} data-testid="toggle-confirm-password">
                    {showConfirm ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
                {form.confirm && form.password !== form.confirm && (
                  <p className="text-xs text-red-500 mt-1">كلمتا المرور غير متطابقتين</p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-2 pt-1">
              <input
                id="reg-agree"
                type="checkbox"
                required
                checked={form.agree}
                onChange={(e) => setForm({ ...form, agree: e.target.checked })}
                className="mt-0.5"
                data-testid="checkbox-agree"
              />
              <label htmlFor="reg-agree" className="text-xs text-muted-foreground leading-relaxed cursor-pointer">
                أوافق على{" "}
                <Link href="/contact" className="font-semibold hover:underline" style={{ color: "hsl(214 75% 28%)" }}>شروط الاستخدام</Link>
                {" "}و{" "}
                <Link href="/contact" className="font-semibold hover:underline" style={{ color: "hsl(214 75% 28%)" }}>سياسة الخصوصية</Link>
                {" "}لشركة حلول المهام
              </label>
            </div>

            <button
              type="submit"
              disabled={!form.agree || (!!form.confirm && form.password !== form.confirm)}
              className="w-full font-bold py-3 rounded-xl text-white flex items-center justify-center gap-2 hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-2"
              style={{ background: "hsl(214 75% 28%)" }}
              data-testid="button-register"
            >
              <UserPlus size={16} />
              إنشاء الحساب
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              لديك حساب بالفعل؟{" "}
              <Link href="/login" className="font-semibold hover:underline" style={{ color: "hsl(214 75% 28%)" }} data-testid="go-login">
                تسجيل الدخول
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
