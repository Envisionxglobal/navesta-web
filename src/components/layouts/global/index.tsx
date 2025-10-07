import { useRouter } from "next/router";
import { FC, ReactNode, useEffect, useState } from "react";
import { Bg } from "./Bg";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Menu } from "./Menu";
import { MenuButton } from "./MenuButton";
import { ScrollTopButton } from "./ScrollTopButton";

export const GlobalLayout: FC<{ children?: ReactNode; className?: string }> = ({
  children,
  className = "",
}) => {
  const [showingMenu, setShowingMenu] = useState(false);
  const { pathname } = useRouter();
  useEffect(() => {
    setShowingMenu(false);
  }, [pathname]);
  useEffect(() => {
    if (showingMenu) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  }, [showingMenu]);
  return (
    <>
      <Menu showing={showingMenu} />
      <MenuButton
        showing={showingMenu}
        onClick={() => setShowingMenu((os) => !os)}
      />
      {pathname === "/about" ? (
        <div className="w-full absolute z-0 left-0 bg-[#f2f2f2] h-[615px] lg:block hidden top-0"></div>
      ) : (
        ""
      )}
      {pathname === "/" ? (
        ""
      ) : (
        <Bg className="fixed z-0 left-0 top-0 w-screen h-screen" />
      )}
      <Header />
      <main
        className={`${className} page-space relative pt-[30px] md:pt-[60px] flex flex-col`}
      >
        {children}
        <ScrollTopButton />
      </main>
      <Footer />
    </>
  );
};
