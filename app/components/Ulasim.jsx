import React from "react";

import { GrInstagram } from "react-icons/gr";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { MdOutlineEmail } from "react-icons/md";
import { FiArrowUpRight } from "react-icons/fi";

function Ulasim() {
  return (
    <section className="relative w-full overflow-hidden bg-red-950">
      <div className="grid min-h-[650px] w-full lg:grid-cols-2">

        {/* =====================================================
            MAP
        ====================================================== */}
        <div className="relative min-h-[420px] w-full lg:min-h-[650px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3058.7095456378925!2d32.657352575458745!3d39.94788618404233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d33762e8c9208b%3A0x4dc5a9313db4b565!2sKaz%C4%B1m%20Karabekir%2C%202061.%20Cad.%2C%2006794%20Etimesgut%2FAnkara!5e0!3m2!1str!2str!4v1768394371388!5m2!1str!2str"
            title="Doray Reklam Konum"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0"
          />

          {/* Map location label */}
          <div className="pointer-events-none absolute bottom-6 left-6 z-10 hidden sm:block">
            <div className="rounded-full bg-black/70 px-5 py-3 text-[10px] font-medium uppercase tracking-[0.25em] text-white backdrop-blur-md">
              Etimesgut · Ankara
            </div>
          </div>
        </div>

        {/* =====================================================
            CONTACT INFORMATION
        ====================================================== */}
        <div className="relative flex items-center overflow-hidden bg-gradient-to-br from-red-950 via-red-900 to-amber-50 px-6 py-20 md:px-12 lg:px-16 xl:px-20">

          {/* Decorative background text */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 top-10 select-none"
          >
            <span className="text-[9rem] font-bold uppercase leading-none tracking-[-0.06em] text-white/[0.035] lg:text-[12rem]">
              Doray
            </span>
          </div>

          <div className="relative z-10 w-full max-w-xl">

            {/* Section label */}
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-white/40" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-white/65 sm:text-xs">
                Bize Ulaşın
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
              Sizi
              <span className="block text-amber-100">
                bekliyoruz.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base font-light leading-7 text-white/65 sm:text-lg sm:leading-8">
              Projeleriniz, tasarım talepleriniz ve fiyat bilgisi için bizimle
              iletişime geçebilirsiniz.
            </p>

            {/* =================================================
                ADDRESS
            ================================================== */}
            <div className="mt-10 border-t border-white/15 pt-8">
              <div className="flex gap-5">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-xl text-amber-100">
                  <HiOutlineLocationMarker />
                </div>

                <div>
                  <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/45">
                    Adres
                  </span>

                  <p className="mt-2 max-w-md text-base font-light leading-7 text-white/80 sm:text-lg">
                    Kazım Karabekir Mahallesi 2061. Cadde No:8/C
                    <br />
                    Etimesgut / Ankara
                  </p>

                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Kazım+Karabekir+Mahallesi+2061.+Cadde+No:8%2FC+Etimesgut+Ankara"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-amber-100/80 transition-colors duration-300 hover:text-white"
                  >
                    Haritada Aç

                    <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                </div>
              </div>
            </div>

            {/* =================================================
                EMAIL
            ================================================== */}
            <div className="mt-8 border-t border-white/15 pt-8">
              <div className="flex gap-5">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-xl text-amber-100">
                  <MdOutlineEmail />
                </div>

                <div>
                  <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/45">
                    E-mail
                  </span>

                  <a
                    href="mailto:dorayreklam@gmail.com"
                    className="mt-2 block text-base font-light text-white/80 transition-colors duration-300 hover:text-white sm:text-lg"
                  >
                    dorayreklam@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* =================================================
                INSTAGRAM
            ================================================== */}
            <div className="mt-10 border-t border-white/15 pt-8">

              <span className="mb-4 block text-[10px] font-medium uppercase tracking-[0.3em] text-white/45">
                Sosyal Medya
              </span>

              <a
                href="https://www.instagram.com/dorayreklam/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Doray Reklam Instagram"
                className="group inline-flex items-center gap-4"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-lg text-white transition-all duration-300 group-hover:-translate-y-1 group-hover:border-white/50 group-hover:bg-white group-hover:text-red-900">
                  <GrInstagram />
                </span>

                <div className="flex flex-col text-left">
                  <span className="text-sm font-medium text-white">
                    Instagram
                  </span>

                  <span className="mt-1 text-xs tracking-[0.08em] text-white/45 transition-colors duration-300 group-hover:text-white/70">
                    @dorayreklam
                  </span>
                </div>

                <FiArrowUpRight className="ml-2 text-sm text-white/40 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white" />
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Ulasim;