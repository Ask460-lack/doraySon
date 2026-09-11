"use client";

import React from "react";
import Logo from "./components/Logo2.jpeg";
import Image from "next/image";
import Link from "next/link";

function Header() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-black/5 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-4 md:px-8 lg:px-12 lg:py-5">
        
        <Link
          href="/"
          className="group flex items-center gap-4 lg:gap-6"
          aria-label="Doray Reklam Ana Sayfa"
        >
          {/* Logo */}
          <div className="relative flex shrink-0 items-center justify-center">
            <Image
              src={Logo}
              alt="Doray Reklam"
              priority
              className="h-16 w-16 object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03] md:h-20 md:w-20 lg:h-24 lg:w-24"
            />
          </div>

          {/* Brand */}
          <div className="flex flex-col">
            <h2 className="relative w-fit text-[15px] font-bold uppercase leading-tight tracking-[0.08em] text-black sm:text-lg md:text-xl lg:text-2xl">
              <span className="text-red-700">Tabela</span>

              <span className="mx-2 font-normal text-black">
                ve
              </span>

              <span className="text-red-700">
                Dijital Baskı
              </span>

              <span className="absolute -bottom-2 left-0 h-[2px] w-12 bg-red-700 transition-all duration-500 ease-out group-hover:w-full" />
            </h2>

            <span className="mt-4 text-[10px] font-light tracking-[0.26em] text-black/55 sm:text-xs md:text-sm">
              www.dorayreklam.com
            </span>
          </div>
        </Link>

        {/* Tagline */}
        <div className="hidden items-center lg:flex">
          <div className="h-px w-12 bg-black/15 xl:w-20" />

          <p className="ml-5 whitespace-nowrap text-base font-light tracking-[0.18em] text-black/70 xl:text-lg">
            Markanıza değer katar
          </p>
        </div>
      </div>

      {/* Mobile tagline */}
      <div className="border-t border-black/5 px-5 py-2 text-center lg:hidden">
        <p className="text-[11px] font-light tracking-[0.2em] text-black/55 sm:text-xs">
          Markanıza değer katar
        </p>
      </div>
    </header>
  );
}

export default Header;