"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SsoAuthorizePage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/login?mode=sso");
  }, [router]);

  return (
    <div className="min-h-screen bg-[#070d1e] text-white flex items-center justify-center text-xs font-semibold">
      Mengarahkan ke Single Sign-On (SSO) MahaLab UNS...
    </div>
  );
}
