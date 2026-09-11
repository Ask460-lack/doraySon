import React from "react";

function Hakkimizda() {
  const services = [
    "Işıklı ve ışıksız tabela üretimi",
    "Dijital baskı çözümleri (folyo, branda, afiş, sticker, duratrans)",
    "Fuar standları ve etkinlik çözümleri",
    "Promosyon ürünleri (ajanda, kalem, çanta)",
    "Kurumsal matbaa hizmetleri (kartvizit, broşür, antetli kağıt)",
    "Bayrak ve flama üretimi (makam, masa ve yelken bayrakları)",
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-red-950 via-red-900 to-amber-50 px-5 py-24 md:px-8 lg:px-12 lg:py-32">
      
      {/* Decorative background text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
      >
        <span className="select-none whitespace-nowrap text-[20vw] font-bold uppercase leading-none tracking-[-0.06em] text-white/[0.035]">
          
        </span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1300px]">

        {/* TOP */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">

          {/* Left */}
          <div className="lg:col-span-5">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-white/40" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-white/70 sm:text-xs">
                Hakkımızda
              </span>
            </div>

            <h2 className="max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
              Ankara Reklam
              <span className="block text-amber-100">
                Çözümleri
              </span>
            </h2>

            <div className="mt-8 h-px w-20 bg-amber-100/60" />
          </div>

          {/* Right */}
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-white/50">
              Doray Reklam
            </p>

            <p className="mt-6 max-w-3xl text-base font-light leading-8 text-white/80 sm:text-lg sm:leading-9">
              Doray Reklam, Ankara merkezli bir reklam firması olarak,
              markaların ihtiyaç duyduğu yaratıcı ve etkili reklam çözümlerini
              kaliteli hizmet anlayışıyla sunar.
            </p>

            <p className="mt-5 max-w-3xl text-base font-light leading-8 text-white/80 sm:text-lg sm:leading-9">
              Kurulduğumuz günden bu yana, tabela sistemlerinden dijital
              baskıya, promosyon ürünlerinden fuar ve etkinlik standlarına
              kadar geniş bir alanda kaliteli hizmet vermekteyiz.
            </p>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="my-14 h-px w-full bg-white/15 lg:my-18" />

        {/* SERVICES */}
        <div className="grid gap-10 lg:grid-cols-12">
          
          <div className="lg:col-span-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-white/50">
              Hizmetlerimiz
            </p>

            <h3 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
              Neler
              <span className="block text-amber-100">
                Yapıyoruz?
              </span>
            </h3>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <ul className="grid gap-0">
              {services.map((service, index) => (
                <li
                  key={service}
                  className="group flex items-start gap-5 border-b border-white/10 py-5 first:pt-0"
                >
                  <span className="mt-1 min-w-[34px] text-[10px] font-medium tracking-[0.2em] text-amber-100/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="text-sm font-light leading-7 text-white/75 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white sm:text-base">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* FOOT DETAIL */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          
          <span className="text-[9px] uppercase tracking-[0.3em] text-white/40 sm:text-[10px]">
            Ankara · Doray Reklam
          </span>

          <span className="text-[9px] uppercase tracking-[0.3em] text-white/40 sm:text-[10px]">
            Tabela · Dijital Baskı · Fuar · Promosyon
          </span>
        </div>

      </div>
    </section>
  );
}

export default Hakkimizda;