"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const images = [
  "/images/img1.png",
  "/images/img2.png",
  "/images/img3.png",
];

export default function ImageSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Image
      src={images[index]}
      alt="slider"
      width={350}
      height={350}
      className="rounded-xl transition-all duration-700"
    />
  );
}
