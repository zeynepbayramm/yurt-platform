import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#E5E7E0] bg-[#FAF9F6]">
      <div className="site-container py-14 lg:py-18">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-[#173F3A]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#173F3A] text-lg font-bold !text-white shadow-sm">
                y.
              </span>
              <span>yerin.</span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-6 text-[#52635B]">
              Türkiye&apos;nin 81 ilindeki özel öğrenci yurtlarını oda tipleri, güncel
              fiyatlar ve olanaklara göre inceleyin, karşılaştırın ve bilinçli karar verin.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="rounded-full bg-[#DCE8DE] px-3 py-1 text-xs font-semibold text-[#173F3A]">
                81 İl Kapsamı
              </span>
              <span className="rounded-full bg-[#FAF9F6] border border-[#E5E7E0] px-3 py-1 text-xs font-semibold text-[#52635B]">
                Öğrenci Odaklı
              </span>
            </div>
          </div>

          {/* Column 1: Keşfet */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
              Keşfet
            </h4>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-[#52635B]">
              <li>
                <Link href="/yurtlar" className="transition-colors hover:text-[#173F3A]">
                  Tüm Yurtlar
                </Link>
              </li>
              <li>
                <Link href="/sehirler" className="transition-colors hover:text-[#173F3A]">
                  Popüler Şehirler
                </Link>
              </li>
              <li>
                <Link href="/universiteler" className="transition-colors hover:text-[#173F3A]">
                  Üniversite Kampüsleri
                </Link>
              </li>
              <li>
                <Link href="/karsilastir" className="transition-colors hover:text-[#173F3A]">
                  Yurt Karşılaştırma
                </Link>
              </li>
              <li>
                <Link href="/favoriler" className="transition-colors hover:text-[#173F3A]">
                  Kaydedilen Yurtlar
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Kategoriler */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
              Kategoriler
            </h4>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-[#52635B]">
              <li>
                <Link href="/yurtlar?gender=K%C4%B1z" className="transition-colors hover:text-[#173F3A]">
                  Kız Öğrenci Yurtları
                </Link>
              </li>
              <li>
                <Link href="/yurtlar?gender=Erkek" className="transition-colors hover:text-[#173F3A]">
                  Erkek Öğrenci Yurtları
                </Link>
              </li>
              <li>
                <Link href="/yurtlar?gender=Karma" className="transition-colors hover:text-[#173F3A]">
                  Karma Yurtlar
                </Link>
              </li>
              <li>
                <Link href="/firmalar" className="transition-colors hover:text-[#173F3A]">
                  Yurt İşletmeleri & Zincirler
                </Link>
              </li>
              <li>
                <Link href="/rehber" className="transition-colors hover:text-[#173F3A]">
                  Öğrenci Yaşam Rehberi
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: İşletmeler */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#173F3A]">
              İşletmeler İçin
            </h4>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-[#52635B]">
              <li>
                <Link href="/isletme" className="transition-colors hover:text-[#173F3A]">
                  Yurdunuzu Listeleyin
                </Link>
              </li>
              <li>
                <Link href="/isletme#avantajlar" className="transition-colors hover:text-[#173F3A]">
                  Platform Avantajları
                </Link>
              </li>
              <li>
                <Link href="/isletme#dogrulama" className="transition-colors hover:text-[#173F3A]">
                  Bakanlık & Ruhsat Doğrulama
                </Link>
              </li>
              <li>
                <Link href="/isletme#sss" className="transition-colors hover:text-[#173F3A]">
                  Sıkça Sorulan Sorular
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & disclaimer */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#E5E7E0] pt-8 text-xs text-[#849087] sm:flex-row">
          <p>
            © {new Date().getFullYear()} yerin. platformu. Tüm hakları saklıdır.
          </p>
          <p className="text-center sm:text-right">
            Tasarım prototipi · Fiyat ve işletme bilgileri örnek amaçlı hazırlanmıştır.
          </p>
        </div>
      </div>
    </footer>
  );
}
