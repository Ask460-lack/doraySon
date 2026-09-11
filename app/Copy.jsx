import React from "react";

function Copy() {
  return (
    <div className="w-full bg-black px-5 py-6 md:px-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-center border-t border-white/10 pt-6">
        <p className="text-center text-[10px] font-light tracking-[0.18em] text-amber-100/60 sm:text-xs">
          Copyright &copy; 2026 by{" "}
          <span className="font-medium text-amber-100/90">
            Selçuk KOYUNCU
          </span>
        </p>
      </div>
    </div>
  );
}

export default Copy;