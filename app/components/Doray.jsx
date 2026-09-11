import React from "react";

function Doray() {
  return (
    <section className="relative flex min-h-[700px] w-full items-center overflow-hidden bg-white px-5 py-24 md:px-8 lg:min-h-[760px] lg:px-12 lg:py-32">

      {/* =====================================================
          BACKGROUND - DORAY REKLAM
      ====================================================== */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
      >
        <div className="flex w-full flex-col items-center justify-center text-center">
          
          <span className="block text-[28vw] font-bold uppercase leading-[0.72] tracking-[-0.07em] text-red-900/[0.055] sm:text-[25vw] md:text-[22vw] lg:text-[17rem] xl:text-[20rem]">
            DORAY
          </span>

          <span className="mt-4 block text-[22vw] font-bold uppercase leading-[0.72] tracking-[-0.07em] text-red-900/[0.055] sm:text-[20vw] md:text-[18vw] lg:mt-8 lg:text-[14rem] xl:text-[17rem]">
            REKLAM
          </span>

        </div>
      </div>

      {/* =====================================================
          FOREGROUND CONTENT
      ====================================================== */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-center text-center">

        {/* Small title */}
        <div className="mb-7 flex items-center justify-center gap-4 md:gap-6">
          <span className="hidden h-px w-12 bg-red-800/60 sm:block md:w-20" />

          <span className="text-[10px] font-semibold uppercase tracking-[0.38em] text-red-800 sm:text-xs">
            Doray Reklam
          </span>

          <span className="hidden h-px w-12 bg-red-800/60 sm:block md:w-20" />
        </div>

        {/* Main heading */}
        <h2 className="max-w-4xl text-4xl font-semibold leading-[0.98] tracking-[-0.045em] text-black sm:text-5xl md:text-6xl lg:text-7xl">
          Markanızı
          <span className="mt-1 block text-red-800 md:mt-2">
            görünür kılıyoruz.
          </span>
        </h2>

        {/* Description */}
        <div className="mt-10 max-w-4xl md:mt-12">
          <p className="text-base font-light leading-7 text-black/75 sm:text-lg sm:leading-8 md:text-xl md:leading-9">
            <span className="font-semibold text-black">
              Dijital Baskı
            </span>
            ,{" "}
            <span className="font-semibold text-black">
              Tabela
            </span>{" "}
            ve{" "}
            <span className="font-semibold text-black">
              Fuar Ürünleri
            </span>{" "}
            alanlarında faaliyet gösteren firmamız; markanızı en doğru
            şekilde yansıtan, kaliteli ve yaratıcı çözümler sunar.
          </p>

          <p className="mt-5 text-base font-light leading-7 text-black/75 sm:text-lg sm:leading-8 md:mt-6 md:text-xl md:leading-9">
            Yüksek çözünürlük dijital baskı hizmetlerinden dikkat çekici
            tabela tasarımlarına, profesyonel fuar standı ve görsel
            uygulamalara kadar tüm süreçleri titizlik ile yönetiyoruz.
            Markanızı görünür kılmak için buradayız. Detaylı bilgi ve destek
            için iletişime geçiniz.
          </p>
        </div>

        {/* Bottom detail */}
        <div className="mt-10 flex flex-col items-center md:mt-12">
          <span className="mb-5 block h-px w-20 bg-red-800/60" />

          <span className="text-[9px] font-medium uppercase tracking-[0.25em] text-black/45 sm:text-[10px] sm:tracking-[0.35em] md:text-xs">
            Tabela · Dijital Baskı · Fuar Ürünleri
          </span>
        </div>

      </div>
    </section>
  );
}

export default Doray;