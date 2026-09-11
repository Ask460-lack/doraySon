import React from "react";

import Photos from "./components/Photos";
import Doray from "./components/Doray";
import Hakkimizda from "./components/Hakkımızda";
import Ara from "./components/Ara";
import Ulasim from "./components/Ulasim";

export default function HomePage() {
  return (
    <>
      <Photos />
      <Doray />
      <Hakkimizda />
      <Ara />
      <Ulasim />
    </>
  );
}