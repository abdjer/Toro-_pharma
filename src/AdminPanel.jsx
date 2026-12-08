import React, { useEffect, useMemo, useState } from "react";
import { Download, Edit3, LogOut, Plus, RefreshCw, Trash2 } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });
  const isJson = response.headers.get("content-type")?.includes("application/json");
  const data = isJson ? await response.json() : await response.text();
  if (!response.ok) {
    const message = typeof data === "object" ? data.detail || "Request failed" : data;
    throw new Error(message || "Request failed");
  }
  return data;
}

const emptyProduct = {
  name_ar: "",
  name_en: "",
  strength: "",
  form_ar: "",
  form_en: "",
  description_ar: "",
  description_en: "",
  image_url: "",
  active: 1
};

export default function AdminPanel() {
  const [token, setToken] = useState(() => localStorage.getItem("toro_admin_token") || "");
  const [login, setLogin] = useState({ username: "admin", password: "" });
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [products, setProducts] = useState([]);
  const [codes, setCodes] = useState([]);
  const [logs, setLogs] = useState([]);
  const [stats, setStats] = useState({});
  const [tab, setTab] = useState("products");
  const [productForm, setProductForm] = useState(emptyProduct);
  const [editingProductId, setEditingProductId] = useState(null);
  const [codeForm, setCodeForm] = useState({ serial: "", product_id: "", note: "" });
  const [generateForm, setGenerateForm] = useState({ product_id: "", count: 10 });
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [generatedCodes, setGeneratedCodes] = useState([]);
  const [loading, setLoading] = useState(false);

  const authHeaders = useMemo(() => ({ Authorization: `Bearer ${token}` }), [token]);

  async function adminRequest(path, options = {}) {
    return apiRequest(path, {
      ...options,
      headers: { ...authHeaders, ...(options.headers || {}) }
    });
  }

  function handleAuthError(err) {
    if (String(err.message || "").toLowerCase().includes("session") || String(err.message || "").toLowerCase().includes("unauthorized")) {
      localStorage.removeItem("toro_admin_token");
      setToken("");
    }
    setError(err.message || "حدث خطأ");
  }

  async function loadAdminData() {
    if (!token) return;
    try {
      setLoading(true);
      const [productData, codeData, logData, statData] = await Promise.all([
        adminRequest("/api/admin/products"),
        adminRequest(`/api/admin/codes?search=${encodeURIComponent(search)}&status=${encodeURIComponent(status)}`),
        adminRequest("/api/admin/scan-logs"),
        adminRequest("/api/admin/stats")
      ]);
      setProducts(productData);
      setCodes(codeData);
      setLogs(logData);
      setStats(statData);
    } catch (err) {
      handleAuthError(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAdminData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, search, status]);

  async function doLogin(event) {
    event.preventDefault();
    setError("");
    try {
      const data = await apiRequest("/api/admin/login", {
        method: "POST",
        body: JSON.stringify(login)
      });
      localStorage.setItem("toro_admin_token", data.token);
      setToken(data.token);
      setNotice("تم تسجيل الدخول بنجاح");
    } catch (err) {
      setError("بيانات الدخول غير صحيحة أو الباك إند غير شغال");
    }
  }

  function logout() {
    localStorage.removeItem("toro_admin_token");
    setToken("");
  }

  async function saveProduct(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    const body = { ...productForm, active: Number(productForm.active) };
    try {
      if (editingProductId) {
        await adminRequest(`/api/admin/products/${editingProductId}`, { method: "PUT", body: JSON.stringify(body) });
        setNotice("تم تعديل المنتج");
      } else {
        await adminRequest("/api/admin/products", { method: "POST", body: JSON.stringify(body) });
        setNotice("تم إضافة المنتج");
      }
      setProductForm(emptyProduct);
      setEditingProductId(null);
      await loadAdminData();
    } catch (err) {
      handleAuthError(err);
    }
  }

  function editProduct(product) {
    setEditingProductId(product.id);
    setProductForm({
      name_ar: product.name_ar || "",
      name_en: product.name_en || "",
      strength: product.strength || "",
      form_ar: product.form_ar || "",
      form_en: product.form_en || "",
      description_ar: product.description_ar || "",
      description_en: product.description_en || "",
      image_url: product.image_url || "",
      active: product.active ?? 1
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteProduct(id) {
    if (!confirm("حذف المنتج؟ الأكواد المرتبطة به ستبقى بدون منتج.")) return;
    try {
      await adminRequest(`/api/admin/products/${id}`, { method: "DELETE" });
      setNotice("تم حذف المنتج");
      await loadAdminData();
    } catch (err) {
      handleAuthError(err);
    }
  }

  async function createCode(event) {
    event.preventDefault();
    try {
      await adminRequest("/api/admin/codes", {
        method: "POST",
        body: JSON.stringify({
          serial: codeForm.serial,
          product_id: codeForm.product_id ? Number(codeForm.product_id) : null,
          note: codeForm.note
        })
      });
      setCodeForm({ serial: "", product_id: "", note: "" });
      setNotice("تم إضافة الكود");
      await loadAdminData();
    } catch (err) {
      handleAuthError(err);
    }
  }

  async function generateCodes(event) {
    event.preventDefault();
    try {
      const data = await adminRequest("/api/admin/codes/generate", {
        method: "POST",
        body: JSON.stringify({
          product_id: generateForm.product_id ? Number(generateForm.product_id) : null,
          count: Number(generateForm.count)
        })
      });
      setGeneratedCodes(data.codes || []);
      setNotice(`تم توليد ${data.count} كود`);
      await loadAdminData();
    } catch (err) {
      handleAuthError(err);
    }
  }

  async function resetCode(serial) {
    try {
      await adminRequest(`/api/admin/codes/${serial}`, {
        method: "PUT",
        body: JSON.stringify({ is_used: 0, scanned_at: null })
      });
      setNotice("تم تصفير حالة الكود");
      await loadAdminData();
    } catch (err) {
      handleAuthError(err);
    }
  }

  async function deleteCode(serial) {
    if (!confirm(`حذف الكود ${serial}؟`)) return;
    try {
      await adminRequest(`/api/admin/codes/${serial}`, { method: "DELETE" });
      setNotice("تم حذف الكود");
      await loadAdminData();
    } catch (err) {
      handleAuthError(err);
    }
  }

  function downloadGeneratedCsv() {
    const rows = generatedCodes.length ? generatedCodes : codes.map((code) => code.serial);
    const csv = ["Serial_Number", ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = generatedCodes.length ? "generated_toro_codes.csv" : "visible_toro_codes.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function downloadAllCodes() {
    try {
      const response = await fetch(`${API_URL}/api/admin/codes/export`, { headers: authHeaders });
      if (!response.ok) throw new Error("Export failed");
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "toro_verification_codes.csv";
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError("فشل تصدير كل الأكواد");
    }
  }

  if (!token) {
    return (
      <main dir="rtl" className="min-h-screen bg-black px-4 py-10 text-white">
        <div className="mx-auto max-w-md rounded-[2rem] border border-toro-gold/30 bg-white/[0.04] p-6 shadow-gold">
          <div className="mb-8 flex items-center gap-3">
            <div className="h-14 w-14 overflow-hidden rounded-2xl border border-toro-gold/40">
              <img src="/toro-logo.png" className="h-full w-full scale-[1.75] object-cover object-top" alt="TORO" />
            </div>
            <div>
              <h1 className="text-2xl font-black">لوحة إدارة TORO</h1>
              <p className="text-sm text-zinc-400">رابط مخفي + تسجيل دخول محمي</p>
            </div>
          </div>
          <form onSubmit={doLogin} className="grid gap-4">
            <input
              value={login.username}
              onChange={(e) => setLogin((v) => ({ ...v, username: e.target.value }))}
              placeholder="اسم المستخدم"
              className="rounded-2xl border border-white/10 bg-black/50 px-5 py-4 outline-none focus:border-toro-goldLight"
            />
            <input
              value={login.password}
              onChange={(e) => setLogin((v) => ({ ...v, password: e.target.value }))}
              type="password"
              placeholder="كلمة المرور"
              className="rounded-2xl border border-white/10 bg-black/50 px-5 py-4 outline-none focus:border-toro-goldLight"
            />
            {error && <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">{error}</p>}
            <button className="rounded-2xl bg-toro-gold px-5 py-4 font-black text-black hover:bg-toro-goldLight">دخول</button>
          </form>
          <p className="mt-6 text-xs leading-6 text-zinc-500">البيانات الافتراضية محلياً: admin / admin123. غيّرها من backend/.env قبل النشر.</p>
        </div>
      </main>
    );
  }

  return (
    <main dir="rtl" className="min-h-screen bg-black text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 overflow-hidden rounded-2xl border border-toro-gold/40">
              <img src="/toro-logo.png" className="h-full w-full scale-[1.75] object-cover object-top" alt="TORO" />
            </div>
            <div>
              <h1 className="text-xl font-black">لوحة إدارة TORO</h1>
              <p className="text-xs text-zinc-500">منتجات، أكواد تحقق، وسجل فحص</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              ["products", "المنتجات"],
              ["codes", "الأكواد"],
              ["logs", "السجل"]
            ].map(([key, label]) => (
              <button key={key} onClick={() => setTab(key)} className={cx("rounded-full px-4 py-2 text-sm font-bold", tab === key ? "bg-toro-gold text-black" : "border border-white/10 text-zinc-300 hover:border-toro-gold/60")}>{label}</button>
            ))}
            <button onClick={loadAdminData} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-bold text-zinc-300 hover:border-toro-gold/60">
              <RefreshCw size={16} /> تحديث
            </button>
            <button onClick={logout} className="inline-flex items-center gap-2 rounded-full border border-red-500/30 px-4 py-2 text-sm font-bold text-red-200 hover:bg-red-500/10">
              <LogOut size={16} /> خروج
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-3 md:grid-cols-4">
          {[
            ["المنتجات", stats.products || 0],
            ["الأكواد", stats.codes || 0],
            ["غير مستخدمة", stats.unused_codes || 0],
            ["مستخدمة", stats.used_codes || 0]
          ].map(([label, value]) => (
            <div key={label} className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
              <p className="text-sm text-zinc-500">{label}</p>
              <p className="mt-2 text-3xl font-black text-toro-goldLight">{value}</p>
            </div>
          ))}
        </div>

        {notice && <p className="mt-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-200">{notice}</p>}
        {error && <p className="mt-5 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-200">{error}</p>}
        {loading && <p className="mt-5 text-sm text-zinc-500">جاري التحميل...</p>}

        {tab === "products" && (
          <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <form onSubmit={saveProduct} className="rounded-[2rem] border border-toro-gold/30 bg-white/[0.04] p-6">
              <h2 className="text-2xl font-black">{editingProductId ? "تعديل منتج" : "إضافة منتج"}</h2>
              <div className="mt-5 grid gap-4">
                <input value={productForm.name_ar} onChange={(e) => setProductForm((v) => ({ ...v, name_ar: e.target.value }))} required placeholder="اسم المنتج عربي" className="input-admin" />
                <input value={productForm.name_en} onChange={(e) => setProductForm((v) => ({ ...v, name_en: e.target.value }))} required placeholder="Product name EN" className="input-admin" />
                <input value={productForm.strength} onChange={(e) => setProductForm((v) => ({ ...v, strength: e.target.value }))} placeholder="الكود / القوة / السلسلة" className="input-admin" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <input value={productForm.form_ar} onChange={(e) => setProductForm((v) => ({ ...v, form_ar: e.target.value }))} placeholder="الشكل عربي" className="input-admin" />
                  <input value={productForm.form_en} onChange={(e) => setProductForm((v) => ({ ...v, form_en: e.target.value }))} placeholder="Form EN" className="input-admin" />
                </div>
                <textarea value={productForm.description_ar} onChange={(e) => setProductForm((v) => ({ ...v, description_ar: e.target.value }))} placeholder="الوصف عربي" rows={3} className="input-admin" />
                <textarea value={productForm.description_en} onChange={(e) => setProductForm((v) => ({ ...v, description_en: e.target.value }))} placeholder="Description EN" rows={3} className="input-admin" />
                <input value={productForm.image_url} onChange={(e) => setProductForm((v) => ({ ...v, image_url: e.target.value }))} placeholder="رابط الصورة مثل /toro-hero.png" className="input-admin" />
                <select value={productForm.active} onChange={(e) => setProductForm((v) => ({ ...v, active: Number(e.target.value) }))} className="input-admin">
                  <option value={1}>ظاهر بالموقع</option>
                  <option value={0}>مخفي</option>
                </select>
                <div className="flex gap-3">
                  <button className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-toro-gold px-5 py-4 font-black text-black hover:bg-toro-goldLight">
                    <Plus size={18} /> {editingProductId ? "حفظ التعديل" : "إضافة"}
                  </button>
                  {editingProductId && <button type="button" onClick={() => { setEditingProductId(null); setProductForm(emptyProduct); }} className="rounded-2xl border border-white/10 px-5 py-4 font-bold text-zinc-300">إلغاء</button>}
                </div>
              </div>
            </form>

            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
              <div className="border-b border-white/10 p-5">
                <h2 className="text-2xl font-black">قائمة المنتجات</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-sm">
                  <thead className="bg-white/[0.04] text-zinc-400">
                    <tr>
                      <th className="p-4 text-right">المنتج</th>
                      <th className="p-4 text-right">الكود</th>
                      <th className="p-4 text-right">الحالة</th>
                      <th className="p-4 text-right">إجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id} className="border-t border-white/10">
                        <td className="p-4"><p className="font-bold">{product.name_ar}</p><p className="text-zinc-500">{product.name_en}</p></td>
                        <td className="p-4 text-toro-goldLight">{product.strength}</td>
                        <td className="p-4">{product.active ? "ظاهر" : "مخفي"}</td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <button onClick={() => editProduct(product)} className="rounded-xl border border-white/10 p-2 text-zinc-300 hover:border-toro-gold/60"><Edit3 size={16} /></button>
                            <button onClick={() => deleteProduct(product.id)} className="rounded-xl border border-red-500/30 p-2 text-red-200 hover:bg-red-500/10"><Trash2 size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {tab === "codes" && (
          <div className="mt-8 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="space-y-6">
              <form onSubmit={createCode} className="rounded-[2rem] border border-toro-gold/30 bg-white/[0.04] p-6">
                <h2 className="text-2xl font-black">إضافة كود يدوي</h2>
                <div className="mt-5 grid gap-4">
                  <input maxLength={6} value={codeForm.serial} onChange={(e) => setCodeForm((v) => ({ ...v, serial: e.target.value.toUpperCase() }))} placeholder="مثال TR0004" className="input-admin" />
                  <select value={codeForm.product_id} onChange={(e) => setCodeForm((v) => ({ ...v, product_id: e.target.value }))} className="input-admin">
                    <option value="">بدون منتج</option>
                    {products.map((product) => <option key={product.id} value={product.id}>{product.name_ar || product.name_en}</option>)}
                  </select>
                  <input value={codeForm.note} onChange={(e) => setCodeForm((v) => ({ ...v, note: e.target.value }))} placeholder="ملاحظة" className="input-admin" />
                  <button className="rounded-2xl bg-toro-gold px-5 py-4 font-black text-black hover:bg-toro-goldLight">إضافة الكود</button>
                </div>
              </form>

              <form onSubmit={generateCodes} className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
                <h2 className="text-2xl font-black">توليد أكواد دفعة واحدة</h2>
                <div className="mt-5 grid gap-4">
                  <select value={generateForm.product_id} onChange={(e) => setGenerateForm((v) => ({ ...v, product_id: e.target.value }))} className="input-admin">
                    <option value="">بدون منتج</option>
                    {products.map((product) => <option key={product.id} value={product.id}>{product.name_ar || product.name_en}</option>)}
                  </select>
                  <input type="number" min="1" max="50000" value={generateForm.count} onChange={(e) => setGenerateForm((v) => ({ ...v, count: e.target.value }))} className="input-admin" />
                  <button className="rounded-2xl bg-toro-gold px-5 py-4 font-black text-black hover:bg-toro-goldLight">توليد</button>
                  <button type="button" onClick={downloadGeneratedCsv} className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 px-5 py-4 font-bold text-zinc-200 hover:border-toro-gold/60">
                    <Download size={18} /> تحميل الأكواد الظاهرة CSV
                  </button>
                  <button type="button" onClick={downloadAllCodes} className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 px-5 py-4 font-bold text-zinc-200 hover:border-toro-gold/60">
                    <Download size={18} /> تصدير كل الأكواد من السيرفر
                  </button>
                </div>
              </form>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
              <div className="grid gap-3 border-b border-white/10 p-5 md:grid-cols-3">
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="بحث عن كود" className="input-admin" />
                <select value={status} onChange={(e) => setStatus(e.target.value)} className="input-admin">
                  <option value="all">كل الأكواد</option>
                  <option value="unused">غير مستخدم</option>
                  <option value="used">مستخدم</option>
                </select>
                <button onClick={loadAdminData} className="rounded-2xl bg-toro-gold px-5 py-3 font-black text-black">بحث</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[820px] text-sm">
                  <thead className="bg-white/[0.04] text-zinc-400">
                    <tr>
                      <th className="p-4 text-right">الكود</th>
                      <th className="p-4 text-right">المنتج</th>
                      <th className="p-4 text-right">الحالة</th>
                      <th className="p-4 text-right">آخر فحص</th>
                      <th className="p-4 text-right">إجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {codes.map((code) => (
                      <tr key={code.serial} className="border-t border-white/10">
                        <td className="p-4 font-black text-toro-goldLight">{code.serial}</td>
                        <td className="p-4">{code.name_ar || code.name_en || "-"}</td>
                        <td className="p-4">{code.is_used ? "مستخدم" : "غير مستخدم"}</td>
                        <td className="p-4 text-zinc-500">{code.scanned_at || "-"}</td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <button onClick={() => resetCode(code.serial)} className="rounded-xl border border-white/10 px-3 py-2 text-xs text-zinc-300 hover:border-toro-gold/60">Reset</button>
                            <button onClick={() => deleteCode(code.serial)} className="rounded-xl border border-red-500/30 p-2 text-red-200 hover:bg-red-500/10"><Trash2 size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {tab === "logs" && (
          <div className="mt-8 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
            <div className="border-b border-white/10 p-5">
              <h2 className="text-2xl font-black">سجل محاولات الفحص</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] text-sm">
                <thead className="bg-white/[0.04] text-zinc-400">
                  <tr>
                    <th className="p-4 text-right">الكود</th>
                    <th className="p-4 text-right">النتيجة</th>
                    <th className="p-4 text-right">IP</th>
                    <th className="p-4 text-right">الوقت</th>
                    <th className="p-4 text-right">User Agent</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.map((log) => (
                    <tr key={log.id} className="border-t border-white/10">
                      <td className="p-4 font-black text-toro-goldLight">{log.serial}</td>
                      <td className="p-4">{log.status}</td>
                      <td className="p-4 text-zinc-400">{log.ip}</td>
                      <td className="p-4 text-zinc-400">{log.created_at}</td>
                      <td className="max-w-[360px] truncate p-4 text-zinc-500">{log.user_agent}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
