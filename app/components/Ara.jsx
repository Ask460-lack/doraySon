import React from "react";
import { BiSolidPhoneCall } from "react-icons/bi";
import { FaWhatsapp } from "react-icons/fa";

function Ara() {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-24 md:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto flex w-full max-w-[1100px] flex-col items-center text-center">

        {/* Label */}
        <div className="mb-6 flex items-center gap-4">
          <span className="h-px w-10 bg-red-800/40 sm:w-14" />

          <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-red-800/70 sm:text-xs">
            İletişim
          </span>

          <span className="h-px w-10 bg-red-800/40 sm:w-14" />
        </div>

        {/* Phone icon */}
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-800 text-2xl text-white shadow-lg shadow-red-900/10">
          <BiSolidPhoneCall />
        </div>

        {/* Heading */}
        <h2 className="mt-8 text-3xl font-semibold tracking-[-0.03em] text-black sm:text-4xl lg:text-5xl">
          Tasarım ve Fiyat için
          <span className="block text-red-800">
            Arayınız
          </span>
        </h2>

        {/* Description */}
        <div className="mt-6 max-w-2xl">
          <p className="text-base font-light leading-7 text-black/65 sm:text-lg">
            Profesyonel ekibimizle markanıza değer katıyoruz.
          </p>

          <p className="mt-2 text-base font-light leading-7 text-black/65 sm:text-lg">
            Doray Reklam – Güvenilir hizmet, kalıcı çözümler.
          </p>
        </div>

        {/* Phone number */}
        <a
          href="tel:+905425029158"
          aria-label="Doray Reklam telefon ile ara"
          className="group mt-8 inline-flex items-center gap-3 text-2xl font-semibold tracking-[0.04em] text-black transition-colors duration-300 hover:text-red-800 sm:text-3xl"
        >
          <BiSolidPhoneCall className="text-red-800 transition-transform duration-300 group-hover:scale-110" />
          +90 542 502 91 58
        </a>

        {/* Buttons */}
        <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">

          {/* Call */}
          <a
            href="tel:+905425029158"
            className="group flex min-w-[230px] items-center justify-center gap-3 rounded-full bg-red-800 px-7 py-4 text-sm font-semibold tracking-[0.08em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-900 hover:shadow-xl hover:shadow-red-900/15 active:translate-y-0"
          >
            <BiSolidPhoneCall className="text-xl transition-transform duration-300 group-hover:scale-110" />
            Hemen Ara
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/905425029158?text=Merhaba%20Doray%20Reklam,%20bilgi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Doray Reklam WhatsApp iletişim"
            className="group flex min-w-[230px] items-center justify-center gap-3 rounded-full bg-green-600 px-7 py-4 text-sm font-semibold tracking-[0.08em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-green-700 hover:shadow-xl hover:shadow-green-900/15 active:translate-y-0"
          >
            <FaWhatsapp className="text-xl transition-transform duration-300 group-hover:scale-110" />
            WhatsApp
          </a>
        </div>

        {/* Bottom detail */}
        <div className="mt-12 flex items-center gap-4">
          <span className="h-px w-12 bg-black/15" />

          <span className="text-[9px] uppercase tracking-[0.3em] text-black/40 sm:text-[10px]">
            Doray Reklam · Ankara
          </span>

          <span className="h-px w-12 bg-black/15" />
        </div>
      </div>
    </section>
  );
}

export default Ara;