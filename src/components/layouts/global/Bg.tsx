import { FC, useEffect, useState } from "react";
const generateRandomNumber = (v = 100) => Math.random() * v;

const Blob: FC<{ bg: string; blur: number }> = ({ bg, blur = 250 }) => {
  const [size, setSize] = useState(0);
  const [borderRadius, setBorderRadius] = useState<
    [number, number, number, number, number, number, number, number]
  >([10, 20, 50, 40, 30, 20, 10, 50]);
  const [position, setPosition] = useState([0, 0]);

  useEffect(() => {
    const tl = setInterval(() => {
      setPosition([
        generateRandomNumber(window.innerWidth),
        generateRandomNumber(window.innerHeight),
      ]);
      setBorderRadius([
        generateRandomNumber(),
        generateRandomNumber(),
        generateRandomNumber(),
        generateRandomNumber(),
        generateRandomNumber(),
        generateRandomNumber(),
        generateRandomNumber(),
        generateRandomNumber(),
      ]);
    }, 12000);
    setSize((Math.random() + 0.5) * 300);
    setPosition([
      generateRandomNumber(window.innerWidth),
      generateRandomNumber(window.innerHeight),
    ]);
    setBorderRadius([
      generateRandomNumber(),
      generateRandomNumber(),
      generateRandomNumber(),
      generateRandomNumber(),
      generateRandomNumber(),
      generateRandomNumber(),
      generateRandomNumber(),
      generateRandomNumber(),
    ]);

    return () => {
      clearInterval(tl);
    };
  }, []);

  return (
    <div
      className="absolute bg-red rounded-full transition-all duration-[10s]"
      style={{
        background: bg,
        filter: `blur(${blur}px)`,
        width: size,
        height: size,
        borderRadius: `${borderRadius[0]}% ${borderRadius[1]}% ${borderRadius[2]}% ${borderRadius[3]}% / ${borderRadius[4]}% ${borderRadius[5]}% ${borderRadius[6]}% ${borderRadius[6]}%`,
        transform: `translate(${position[0]}px, ${position[1]}px)`,
      }}
    ></div>
  );
};

export const Bg: FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={className}>
      <Blob
        blur={100}
        bg="linear-gradient(67.52deg, rgba(108, 172, 228, 0.5) 0%, rgba(108, 172, 228, 0.5) 6.16%, rgba(109, 173, 228, 0.5) 12.31%, rgba(111, 174, 229, 0.5) 18.47%, rgba(114, 176, 229, 0.5) 24.63%, rgba(117, 179, 230, 0.5) 30.79%, rgba(121, 182, 231, 0.5) 36.94%, rgba(125, 185, 232, 0.5) 43.1%, rgba(130, 189, 234, 0.5) 49.26%, rgba(134, 192, 235, 0.5) 55.42%, rgba(138, 195, 236, 0.5) 61.57%, rgba(141, 198, 237, 0.5) 67.73%, rgba(144, 200, 237, 0.5) 73.89%, rgba(146, 201, 238, 0.5) 80.05%, rgba(147, 202, 238, 0.5) 86.2%, rgba(147, 202, 238, 0.5) 92.36%)"
      />
      <Blob
        blur={150}
        bg="linear-gradient(47.23deg, rgba(176, 50, 94, 0.5) 3.53%, rgba(250, 166, 129, 0.5) 95.41%)"
      />
    </div>
  );
};
