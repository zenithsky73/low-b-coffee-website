"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[999] bg-black flex items-center justify-center">
      <div className="animate-pulse">
        <Image
          src="/logo.png"
          alt="LOW-B Logo"
          width={130}
          height={130}
          priority
        />
      </div>
    </div>
  );
}