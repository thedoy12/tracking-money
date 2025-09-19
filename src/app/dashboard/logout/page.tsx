"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    alert("Berhasil logout!");
    router.push("/login");
  }, [router]);

  return <p>Logout...</p>;
}
