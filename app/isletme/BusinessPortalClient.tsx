"use client";

import { useState } from "react";
import { usePlatform } from "@/context/PlatformContext";

export default function BusinessPortalClient() {
  const { showToast } = usePlatform();

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    dormName: "",
    contactName: "",
    phone: "",
    email: "",
    city: "İstanbul",
    genderPolicy: "Kız",
    capacity: "",
    licenseNote: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.dormName || !formData.contactName || !formData.phone) {
      showToast("Lütfen zorunlu alanları doldurunuz.", "warning");
      return;
    }
    setFormSubmitted(true);
    showToast("İşletme başvurunuz başarıyla alındı. Ekibimiz sizinle iletişime geçecektir.", "success");
  };

  return (
    <div className="site-container py-12 lg:py-16">
      {/* Hero Section */}
      <div className="mx-auto max-w-4xl text-center">
        <span className="rounded-full bg-[#173F3A]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#173F3A]">
          ÖĞRENCİ YURDU İŞLETMECİLERİ İÇİN
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#173F3A] sm:text-5xl lg:text-6xl">
          Yurdunuzu yerin.&apos;de Listeleyin
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#52635B] sm:text-lg">
          Türkiye&apos;nin dört bir yanından üniversiteye başlayacak yüz binlerce öğrenciye
          ve aileye doğrudan ulaşın, oda tiplerinizi ve olanaklarınızı profesyonelce tanıtın.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs">
          <span className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 border border-[#E5E7E0] shadow-xs">
            <span className="text-emerald-600 font-bold">✓</span> Sıfır Komisyon
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 border border-[#E5E7E0] shadow-xs">
            <span className="text-emerald-600 font-bold">✓</span> Doğrudan Öğrenci İletişimi
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 border border-[#E5E7E0] shadow-xs">
            <span className="text-emerald-600 font-bold">✓</span> Bakanlık Ruhsatı Doğrulama
          </span>
        </div>
      </div>

      {/* Main Grid: Benefits + Application Form */}
      <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
        {/* Left Column: Benefits & Trust Points (7 cols) */}
        <div className="flex flex-col gap-8 lg:col-span-7">
          {/* Verification steps */}
          <section id="dogrulama" className="rounded-3xl border border-[#DCE8DE] bg-[#FAF9F6] p-6 sm:p-8">
            <h3 className="text-lg font-bold text-[#173F3A]">
              Kayıt ve Doğrulama Adımları
            </h3>
            <ol className="mt-4 flex flex-col gap-4 text-xs text-[#52635B]">
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#173F3A] text-xs font-bold text-white">
                  1
                </span>
                <div>
                  <strong className="text-sm font-semibold text-[#173F3A]">Ön Başvuru Formu:</strong>
                  <p className="mt-0.5">Yurdunuzun temel bilgilerini ve iletişim numaranızı yan taraftaki formdan bize iletin.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#173F3A] text-xs font-bold text-white">
                  2
                </span>
                <div>
                  <strong className="text-sm font-semibold text-[#173F3A]">Belge & Tesis İncelemesi:</strong>
                  <p className="mt-0.5">Müşteri temsilcimiz sizinle iletişime geçerek bakanlık ruhsatı, fotoğraflar ve oda bilgilerini onaylar.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#173F3A] text-xs font-bold text-white">
                  3
                </span>
                <div>
                  <strong className="text-sm font-semibold text-[#173F3A]">Yayına Alma & Öğrenci Talepleri:</strong>
                  <p className="mt-0.5">Profiliniz yayına alınır; öğrenciler doğrudan telefon ve WhatsApp üzerinden odalarınız için size ulaşır.</p>
                </div>
              </li>
            </ol>
          </section>

          {/* FAQ Section */}
          <section id="sss">
            <h3 className="text-xl font-bold text-[#173F3A]">
              Sıkça Sorulan Sorular
            </h3>
            <div className="mt-4 flex flex-col gap-3">
              <div className="rounded-2xl border border-[#E5E7E0] bg-white p-5">
                <h4 className="text-sm font-bold text-[#173F3A]">
                  Yurdumu listelemek ücretli mi?
                </h4>
                <p className="mt-1 text-xs leading-5 text-[#52635B]">
                  Temel profil listelemesi tamamen ücretsizdir. Öğrencilerden ve işletmelerden komisyon alınmaz.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E5E7E0] bg-white p-5">
                <h4 className="text-sm font-bold text-[#173F3A]">
                  Birden fazla şubemiz veya yurdumuz varsa ne yapmalıyız?
                </h4>
                <p className="mt-1 text-xs leading-5 text-[#52635B]">
                  Firma profiliniz altında tüm şubelerinizi ayrı ayrı tanımlayabilir, her biri için bağımsız oda ve fiyat yönetimi yapabilirsiniz.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Application Form (5 cols) */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-[#E5E7E0] bg-white p-6 shadow-xl sm:p-8">
            {formSubmitted ? (
              <div className="py-10 text-center">
                <span className="text-5xl">🎉</span>
                <h3 className="mt-4 text-2xl font-bold text-[#173F3A]">
                  Başvurunuz Alındı!
                </h3>
                <p className="mt-2 text-xs leading-6 text-[#52635B]">
                  <strong>{formData.dormName}</strong> için işletme ön başvurunuz kaydedildi.
                  İşletme ekibimiz <strong>{formData.phone}</strong> üzerinden sizinle iletişime geçecektir.
                </p>
                <button
                  type="button"
                  onClick={() => setFormSubmitted(false)}
                  className="mt-6 rounded-2xl bg-[#173F3A] px-6 py-2.5 text-xs font-semibold !text-white"
                >
                  Yeni Başvuru Yap
                </button>
              </div>
            ) : (
              <div>
                <h3 className="text-xl font-bold text-[#173F3A]">
                  İşletme Ön Başvuru Formu
                </h3>
                <p className="mt-1 text-xs text-[#849087]">
                  Bilgilerinizi bırakın, işletme ekibimiz aynı gün içinde size ulaşsın.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
                      Yurt / İşletme Adı *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.dormName}
                      onChange={(e) => setFormData({ ...formData, dormName: e.target.value })}
                      placeholder="Örn: Akademi Moda Kız Rezidansı"
                      className="mt-1.5 w-full rounded-xl border border-[#DCE8DE] bg-[#FAF9F6] px-3.5 py-2.5 text-xs font-medium text-[#26332F] focus:border-[#173F3A] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
                      Yetkili Adı Soyadı *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.contactName}
                      onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                      placeholder="Örn: Ayşe Demir"
                      className="mt-1.5 w-full rounded-xl border border-[#DCE8DE] bg-[#FAF9F6] px-3.5 py-2.5 text-xs font-medium text-[#26332F] focus:border-[#173F3A] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
                        Telefon *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="05XX XXX XX XX"
                        className="mt-1.5 w-full rounded-xl border border-[#DCE8DE] bg-[#FAF9F6] px-3.5 py-2.5 text-xs font-medium text-[#26332F] focus:border-[#173F3A] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
                        E-posta
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="info@yurt.com"
                        className="mt-1.5 w-full rounded-xl border border-[#DCE8DE] bg-[#FAF9F6] px-3.5 py-2.5 text-xs font-medium text-[#26332F] focus:border-[#173F3A] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
                        Şehir
                      </label>
                      <select
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-[#DCE8DE] bg-[#FAF9F6] px-3.5 py-2.5 text-xs font-medium text-[#26332F] focus:border-[#173F3A] focus:bg-white focus:outline-none"
                      >
                        <option value="İstanbul">İstanbul</option>
                        <option value="Ankara">Ankara</option>
                        <option value="İzmir">İzmir</option>
                        <option value="Eskişehir">Eskişehir</option>
                        <option value="Bursa">Bursa</option>
                        <option value="Antalya">Antalya</option>
                        <option value="Diğer">Diğer (81 İl)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
                        Yurt Türü
                      </label>
                      <select
                        value={formData.genderPolicy}
                        onChange={(e) => setFormData({ ...formData, genderPolicy: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-[#DCE8DE] bg-[#FAF9F6] px-3.5 py-2.5 text-xs font-medium text-[#26332F] focus:border-[#173F3A] focus:bg-white focus:outline-none"
                      >
                        <option value="Kız">Kız Öğrenci Yurdu</option>
                        <option value="Erkek">Erkek Öğrenci Yurdu</option>
                        <option value="Karma">Karma Öğrenci Yurdu</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
                      Yatak Kapasitesi (Tahmini)
                    </label>
                    <input
                      type="text"
                      value={formData.capacity}
                      onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                      placeholder="Örn: 150 yatak"
                      className="mt-1.5 w-full rounded-xl border border-[#DCE8DE] bg-[#FAF9F6] px-3.5 py-2.5 text-xs font-medium text-[#26332F] focus:border-[#173F3A] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
                      Bakanlık Ruhsat / Bilgi Notu (Opsiyonel)
                    </label>
                    <textarea
                      rows={2}
                      value={formData.licenseNote}
                      onChange={(e) => setFormData({ ...formData, licenseNote: e.target.value })}
                      placeholder="GSB ruhsat durumu veya iletmek istediğiniz not..."
                      className="mt-1.5 w-full rounded-xl border border-[#DCE8DE] bg-[#FAF9F6] px-3.5 py-2.5 text-xs font-medium text-[#26332F] focus:border-[#173F3A] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 w-full rounded-2xl bg-[#173F3A] py-3 text-center text-xs font-bold !text-white shadow-md hover:bg-[#24564E]"
                  >
                    Başvuruyu Gönder
                  </button>

                  <p className="text-center text-[11px] text-[#849087]">
                    Başvurunuz gizlilik ilkelerimiz çerçevesinde korunur ve 3. şahıslarla paylaşılmaz.
                  </p>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
