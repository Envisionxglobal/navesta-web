import { FC, ReactNode, useState } from "react";
import { motion } from "framer-motion";
import { useScreenWidth } from "@/useScreenWidth";
const TabButton: FC<{
  children: string;
  onClick: () => void;
  className?: string;
  disabled?: boolean;
}> = ({ children, onClick, className, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${
        className || ""
      } border-y-[2px] flex-auto text-center justify-center items-center flex py-[14px] disabled:bg-red disabled:text-white transition-colors duration-1000 border-red px-[54px] text-[18px] leading-[27px] uppercase font-semibold text-red`}
    >
      {children}
    </button>
  );
};

const DesktopVersion: FC<{
  data: { title: string; content: ReactNode }[];
  activeTab: number;
  changeActive: (val: number) => void;
}> = ({ data, activeTab, changeActive }) => {
  return (
    <div className="flex flex-col">
      <div className="flex">
        {data.map(({ title }, i) => (
          <TabButton
            key={i}
            className={`${
              i === 0
                ? "rounded-tl-[24px] border-x-[2px]"
                : i === data.length - 1
                ? "rounded-tr-[24px] border-r-[2px]"
                : "border-r-[2px]"
            }`}
            disabled={activeTab === i}
            onClick={() => changeActive(i)}
          >
            {title}
          </TabButton>
        ))}
      </div>
      <div className="border-x-[2px] border-b-[2px] border-red rounded-b-[24px] overflow-hidden flex">
        <motion.div
          style={{
            width: `${data.length * 100}%`,
          }}
          animate={{ x: `-${(activeTab * 100) / data.length}%` }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="flex flex-shrink-0"
        >
          {data.map(({ content }, i) => (
            <motion.p
              initial={{ opacity: 0 }}
              animate={activeTab === i ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              style={{
                width: `${100 / data.length}%`,
              }}
              className="flex-shrink-0 w-full p-[40px] h-[355px] overflow-auto sb"
              key={i}
            >
              {content}
            </motion.p>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

const MobileVersion: FC<{
  data: {
    title: string;
    content: ReactNode;
  }[];
  activeTab: number;
  changeActive: (val: number) => void;
}> = ({ data, activeTab, changeActive }) => {
  return (
    <div className="flex flex-col">
      <div className="flex flex-col">
        <div className="bg-red text-white text-[14px] md:text-[16px] leading-[21px] text-center break-words rounded-t-[24px] uppercase font-semibold">
          <motion.div
            style={{
              width: `${data.length * 100}%`,
            }}
            animate={{ x: `-${(activeTab * 100) / data.length}%` }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="flex flex-shrink-0"
          >
            {data.map(({ title }, i) => (
              <motion.span
                initial={{ opacity: 0 }}
                animate={activeTab === i ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 1, ease: "easeInOut" }}
                style={{
                  width: `${100 / data.length}%`,
                }}
                className="flex-shrink-0 w-full p-[16px] sb"
                key={i}
              >
                {title}
              </motion.span>
            ))}
          </motion.div>
        </div>
        <div className="border-x-[2px] border-b-[2px] border-red rounded-b-[24px] overflow-hidden">
          <motion.div
            style={{
              width: `${data.length * 100}%`,
            }}
            animate={{ x: `-${(activeTab * 100) / data.length}%` }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="flex flex-shrink-0"
          >
            {data.map(({ content }, i) => (
              <motion.p
                initial={{ opacity: 0 }}
                animate={activeTab === i ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 2, ease: "easeInOut" }}
                style={{
                  width: `${100 / data.length}%`,
                }}
                className="flex-shrink-0 w-full p-[12px] md:p-[20px] max-h-[500px] overflow-auto sb"
                key={i}
              >
                {content}
              </motion.p>
            ))}
          </motion.div>
        </div>
        <div className="flex items-center justify-center flex-wrap space-x-[7px] mt-[17px]">
          {Array(data.length)
            .fill(0)
            .map((_, i) => (
              <button
                key={i}
                onClick={() => changeActive(i)}
                disabled={activeTab === i}
                className="w-[8px] h-[8px] disabled:w-[34px] rounded-full transition-all duration-300 disabled:bg-red bg-gray-828282"
              ></button>
            ))}
        </div>
      </div>
    </div>
  );
};

export const ProductionFacilities: FC<{
  data: { title: string; content: ReactNode }[];
}> = ({ data }) => {
  const [activeTab, setActiveTab] = useState(0);
  const sw = useScreenWidth();
  return (
    <section className="flex flex-col mt-[80px] md:mt-[167px]">
      <h1 className="subtitle mb-[24px]">
        Production <span className="text-red">facilities</span>
      </h1>
      {sw > 1024 ? (
        <DesktopVersion
          activeTab={activeTab}
          changeActive={setActiveTab}
          data={data}
        />
      ) : (
        <MobileVersion
          activeTab={activeTab}
          changeActive={setActiveTab}
          data={data}
        />
      )}
    </section>
  );
};
