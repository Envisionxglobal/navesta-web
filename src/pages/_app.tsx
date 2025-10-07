import { GlobalLayout } from "@/components/layouts/global";
import { PageLoader } from "@/components/PageLoader";
import "@/styles/globals.css";
import "@/styles/typography.css";
import type { AppProps } from "next/app";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function App({ Component, pageProps }: AppProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const startLoading = () => setLoading(true);
    const stopLoading = () => setLoading(false);

    router.events.on("routeChangeStart", startLoading);
    router.events.on("routeChangeComplete", stopLoading);
    router.events.on("routeChangeError", stopLoading);

    return () => {
      router.events.off("routeChangeStart", startLoading);
      router.events.off("routeChangeComplete", stopLoading);
      router.events.off("routeChangeError", stopLoading);
    };
  }, [router.events]);
  return !loading ? (
    <GlobalLayout>
      <Component {...pageProps} />
    </GlobalLayout>
  ) : (
    <PageLoader />
  );
}
