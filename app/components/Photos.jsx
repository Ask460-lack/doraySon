import React from "react";
import Image from "next/image";

import p1 from "./Img1.jpeg";
import p2 from "./Img2.jpeg";
import p3 from "./Img3.jpeg";
import p4 from "./Img4.jpeg";
import p5 from "./Img5.jpeg";
import p6 from "./Img6.jpeg";
import p7 from "./Img7.jpeg";
import p8 from "./Img8.jpeg";

const images = [p1, p2, p3, p4, p5, p6, p7, p8];

function Photos() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-amber-50 via-amber-50 to-red-900 pt-36 lg:pt-44">
      <div className="mx-auto w-full max-w-[1500px] px-5 pb-20 md:px-8 lg:px-12 lg:pb-28">
        
        <div className="mb-10 max-w-2xl lg:mb-14">
          <span className="mb-4 block text-xs font-medium uppercase tracking-[0.35em] text-red-800/70">
            Doray Reklam
          </span>

          <h1 className="text-3xl font-semibold leading-tight tracking-[-0.03em] text-black sm:text-4xl lg:text-5xl xl:text-6xl">
            Uygulamalarımızdan
            <span className="block text-red-800">seçili çalışmalar</span>
          </h1>

          <div className="mt-6 h-px w-20 bg-red-800/60" />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {images.map((image, index) => {
            const layouts = [
              "lg:col-span-7 lg:row-span-2",
              "lg:col-span-5",
              "lg:col-span-5",
              "lg:col-span-4",
              "lg:col-span-4",
              "lg:col-span-4",
              "lg:col-span-6",
              "lg:col-span-6",
            ];

            const heights = [
              "h-[320px] sm:h-[420px] lg:h-[620px]",
              "h-[280px] sm:h-[320px] lg:h-[300px]",
              "h-[280px] sm:h-[320px] lg:h-[300px]",
              "h-[280px] lg:h-[320px]",
              "h-[280px] lg:h-[320px]",
              "h-[280px] lg:h-[320px]",
              "h-[300px] lg:h-[380px]",
              "h-[300px] lg:h-[380px]",
            ];

            return (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-[24px] bg-black/5 ${layouts[index]} ${heights[index]}`}
              >
                <Image
                  src={image}
                  alt={`Doray Reklam çalışma ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />

                <div className="absolute bottom-4 left-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/20 text-xs font-medium text-white backdrop-blur-md">
                  {String(index + 1).padStart(2, "0")}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Photos;