import React from "react";
import Image from "next/image";
import Logo from "./components/Logo2.jpeg";

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-black/5 bg-white px-5 py-12 md:px-8 lg:px-12 lg:py-14">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">

        {/* =====================================================
            BRAND
        ====================================================== */}
        <div className="flex flex-col items-center text-center lg:flex-row lg:items-center lg:text-left">
          
          <div className="shrink-0">
            <Image
              src={Logo}
              alt="Doray Reklam"
              className="h-20 w-20 object-contain lg:h-24 lg:w-24"
            />
          </div>

          <div className="mt-5 lg:ml-6 lg:mt-0">
            <h2 className="text-lg font-semibold uppercase tracking-[0.04em] text-black sm:text-xl lg:text-2xl">
              <span className="text-red-700">Tabela</span>

              <span className="mx-2 font-normal text-black">
                ve
              </span>

              <span className="text-red-700">
                Dijital Baskı
              </span>
            </h2>

            <div className="mx-auto mt-3 h-px w-16 bg-red-700/60 lg:mx-0" />

            <p className="mt-3 text-xs font-light tracking-[0.25em] text-black/50 sm:text-sm">
              www.dorayreklam.com
            </p>
          </div>
        </div>

        {/* =====================================================
            WORKING HOURS
        ====================================================== */}
        <div className="border-t border-black/10 pt-8 text-center lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0 lg:text-left">
          
          <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-red-800/65 sm:text-xs">
            Çalışma Saatleri
          </p>

          <div className="mt-4 space-y-2">
            <p className="text-sm font-light text-black/65 sm:text-base">
              Pazartesi – Cumartesi
              <span className="ml-2 font-medium text-black">
                09.00 – 19.00
              </span>
            </p>

            <p className="text-sm font-light text-black/65 sm:text-base">
              Pazar
              <span className="ml-2 font-medium text-red-800">
                Kapalı
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;