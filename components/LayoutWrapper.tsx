'use client';

import { usePathname } from 'next/navigation';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import SmoothScrolling from "@/components/SmoothScrolling";
import ClickSpark from "@/components/ClickSpark";
import CookieConsent from "@/components/CookieConsent";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isStudio = pathname?.startsWith('/studio');

  if (isStudio) {
    return <>{children}</>;
  }

  return (
    <>
      <ClickSpark sparkColor="#2B180A" sparkSize={10} sparkRadius={15} sparkCount={8} duration={400} />
      <SmoothScrolling />
      <Loader />
      <Navbar />
      {children}
      <Footer />
      <CookieConsent />
    </>
  );
}
