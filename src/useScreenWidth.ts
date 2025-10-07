import { useEffect, useState } from "react";
export const useScreenWidth = () => {
  const [sw, setSW] = useState(0);
  useEffect(() => {
    const handler = () => setSW(window.innerWidth);
    handler();

    window.addEventListener("resize", handler);

    return () => {
      window.removeEventListener("resize", handler);
    };
  }, []);
  return sw;
};
