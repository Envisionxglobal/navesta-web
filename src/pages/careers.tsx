import { FC, FormEvent, useState } from "react";
import Marquee from "react-fast-marquee";
import { motion } from "framer-motion";
import Image from "next/image";
import { Submit } from "@/components/common/InquiryForm";
import { PortableText } from "@portabletext/react";
import { GetStaticProps, NextPage } from "next";
import { getCareers } from "@/lib/get-careers";
import { CareerProps } from "types";
import { SEO } from "@/components/common/SEO";
import { useReaptcha } from "@/useReaptcha";
import { useScreenWidth } from "@/useScreenWidth";
import axios from "axios";
import emailjs from "@emailjs/browser";
import { Input } from "@/components/common/Input";

const Slide: FC<{ src: string; i: number }> = ({ src, i }) => {
  const m = i % 2;
  return (
    <div className="relative mx-[8px] py-[20px]">
      <motion.div
        initial={{ y: m ? 20 : -20 }}
        animate={{
          y: m ? [20, -20] : [-20, 20],
        }}
        transition={{ repeat: Infinity, duration: 2, repeatType: "mirror" }}
        className="relative w-[140px] md:w-[285px] h-[196px] md:h-[399px]"
      >
        <Image
          src={src}
          fill
          sizes="100%"
          quality={100}
          alt="Slide"
          className="object-cover object-center rounded-[24px] bg-gray-F0F0F0"
        />
      </motion.div>
    </div>
  );
};

const RichDescription: FC<{ content: any }> = ({ content }) => {
  return (
    <div className="flex flex-col mt-[8px] md:mt-[18px]">
      <PortableText
        value={content}
        components={{
          marks: {
            link: ({ value, text }: any) => {
              return (
                <a
                  href={value.href}
                  target={value.blank ? "_blank" : "_self"}
                  className="underline hover:text-red transition-colors duration-300"
                  rel="noreferrer"
                  title={value.title}
                >
                  {text}
                </a>
              );
            },
          },
        }}
      />
    </div>
  );
};

const Vacancy: FC<
  CareerProps & {
    active: boolean;
    onClick: () => void;
  }
> = ({ description, qualifications, title, active, onClick }) => {
  return (
    <div className="flex flex-col rounded-[24px] border border-red bg-white">
      <button
        onClick={onClick}
        className="flex items-center justify-between md:px-[43px] md:py-[43px] py-[18px] px-[16px] rounded-[24px]"
      >
        <h3>{title}</h3>
        <svg
          width="18"
          height="10"
          viewBox="0 0 18 10"
          className={`transition-transform duration-500 ${
            !active ? "rotate-180" : ""
          }`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0.999999 9L9 1L17 9"
            stroke="#33B5F1"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <motion.div
        initial={{ height: "0" }}
        animate={active ? { height: "auto" } : { height: "0" }}
        className={`overflow-hidden`}
      >
        <div className="flex flex-col md:px-[43px] md:pb-[40px] pb-[43px] px-[16px] pt-[6px]">
          <span className="text-[14px] md:text-[22px] leading-[33px] font-medium">
            Job description
          </span>

          <RichDescription content={description} />
          <span className="text-[14px] md:text-[22px] leading-[33px] font-medium mt-[40px] md:mt-[64px]">
            Qualifications
          </span>
          <ul className="mt-[8px] md:mt-[18px] list-disc space-y-[6px] pl-[20px]">
            {qualifications.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
};

const Page: NextPage<{ careers: CareerProps[] }> = ({ careers }) => {
  const IMAGES = [
    "/careers/s-1.png",
    "/careers/s-2.png",
    "/careers/s-3.png",
    "/careers/s-4.png",
    "/careers/s-5.png",
    "/careers/s-6.png",
  ];

  const [activeVacancy, setActiveVacancy] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [accepted, setAccepted] = useState(false);
  const {
    RCToken,
    error,
    loading,
    setError,
    setLoading,
    setRCToken,
    setSuccess,
    success,
    verifyReCAPTCHA,
    captchaRef,
  } = useReaptcha();
  const sw = useScreenWidth();

  const [S, setS] = useState({
    name: "",
    email: "",
    message: "",
    subject: "",
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    // remove file upload - attachments not supported on EmailJS free plan
    /* if (!selectedFile) {
      alert("Please upload a valid file");
      return;
    } */
    if (!captchaRef.current) return;
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.get(`/api/verify-form?token=${RCToken}`);
      const data = res.data;
      if (data.success) {
        captchaRef.current.reset();

        emailjs
          .send("Navesta - Careers", "template_9s2iz97", S, "QBRu8dd_9hoJH_Ny7")
          .then(
            (result) => {
              setSuccess(true);
              setLoading(false);
            },
            (error) => {
              setError(true);
              setLoading(false);
            }
          );
      } else {
        throw Error("reCAPTCHA failed!!!");
      }
    } catch (error) {
      setSuccess(false);
      setError(true);
      setLoading(false);
      captchaRef.current.reset();
      setRCToken(null);
    }
  };
  return (
    <>
      <SEO pageKey="careers" />
      <section className="text-center flex flex-col items-center">
        <h5>
          job <span className="text-red">vacancies</span>
        </h5>
        <h1 className="title mt-[12px] md:mt-[20px]">
          Careers at <span className="text-red">Navesta</span>
        </h1>
        <p className="mt-[14px] md:mt-[24px] max-w-[727px]">
          Navesta Pharmaceuticals places great importance on its workforce,
          recognizing that every employee plays a crucial role in the company&apos;s
          success and growth. We value the contributions of every individual and
          believe that together, we can shape a bright future for the
          organization.
        </p>
      </section>
      <section className="without-space mt-[66px]">
        <Marquee gradient={false}>
          {[...IMAGES, ...IMAGES, ...IMAGES, ...IMAGES, ...IMAGES].map(
            (image, i) => (
              <Slide src={image} key={i} i={i} />
            )
          )}
        </Marquee>
      </section>
      <section className="flex flex-col mt-[76px] md:mt-[176px]">
        <h1 className="subtitle">Vacancies</h1>
        <div className="flex flex-col space-y-[24px] md:space-y-[40px] mt-[16px] md:mt-[25px]">
          {careers.map((c, i) => (
            <Vacancy
              {...c}
              key={i}
              active={activeVacancy === i + 1}
              onClick={() => {
                setActiveVacancy((ov) => (ov === i + 1 ? 0 : i + 1));
              }}
            />
          ))}
        </div>
      </section>
      <section className="mt-[93px] md:mt-[185px] flex flex-col items-start">
        <h1 className="subtitle">
          Work with <span className="text-red">us</span>
        </h1>
        <p className="mt-[7px] md:mt-[9px] max-w-[913px]">
          At Navesta Pharmaceuticals, we are always on the lookout for dedicated
          and passionate individuals to join our team. We believe that our
          employees are the backbone of our success and we strive to create a
          work environment where everyone can thrive and grow. If you are
          interested in a career with Navesta, we encourage you to explore our
          current job openings.
        </p>
        {/* <form
          onSubmit={handleSubmit}
          className="flex flex-row mt-[50px] md:mt-[57px] space-x-[22px]"
        >
          <div className="w-full md:w-1/2 lg:w-2/3 bg-white rounded-[24px] border border-black py-[32px] md:py-[49px] px-[21px] md:px-[40px]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-[20px] md:gap-y-[30px] lg:gap-y-[58px] gap-x-[82px]">
              <Input
                type="text"
                required
                placeholder="Name"
                value={S.name}
                pattern="^[a-zA-Z\s]+$"
                invalidMsg="Invalid name. Use only letters."
                onChange={(e) =>
                  setS((os) => ({ ...os, name: e.target.value }))
                }
              />
              <Input
                value={S.email}
                onChange={(e) =>
                  setS((os) => ({ ...os, email: e.target.value }))
                }
                type="email"
                className="input"
                required
                placeholder="Email"
                pattern="^[\w\-\.]+@([\w-]+\.)+[\w-]{2,4}$"
                invalidMsg="Invalid email address"
              />
              <input
                value={S.subject}
                onChange={(e) =>
                  setS((os) => ({ ...os, subject: e.target.value }))
                }
                type="text"
                className="input lg:col-span-2"
                placeholder="Subject"
                required
              />
              <textarea
                value={S.message}
                onChange={(e) =>
                  setS((os) => ({ ...os, message: e.target.value }))
                }
                className="input lg:col-span-2 min-h-[140px]"
                placeholder="Message"
                required
              />
              <label className="flex flex-col text-[16px] md:text-[18px] leading-[28px] font-medium text-[#bdbdbd] cursor-pointer">
                <span>Upload file</span>
                <input
                  required
                  onChange={(e) => {
                    if (!e.target.files) return;
                    const f = e.target.files[0];
                    if (f !== null) setSelectedFile(f);
                  }}
                  type="file"
                  accept=".jpg,.pdf"
                  className="hidden"
                />
                {!selectedFile ? (
                  <div className="flex items-center mt-[12px] md:mt-[16px]">
                    <div className="border-[2px] mr-[14px] border-black py-[13px] px-[24px] font-medium text-black text-center w-max max-w-full">
                      Choose file
                    </div>
                    <span className="">No file chosen</span>
                  </div>
                ) : (
                  <span
                    title="Selected"
                    className="text-black mt-[12px] md:mt-[16px] border-[2px] border-black py-[13px] px-[24px]"
                  >
                    📁 {selectedFile.name}
                  </span>
                )}
                <span className="mt-2 text-xs">
                  Supported file types are JPG & PDF
                </span>
              </label>
            </div>
            <div className="flex flex-col mt-[40px] md:hidden">
              {sw < 768 ? (
                <Submit
                  {...{
                    ...{
                      accepted,
                      loading,
                      RCToken,
                      setAccepted,
                      verifyReCAPTCHA,
                      ref: captchaRef,
                    },
                  }}
                />
              ) : (
                ""
              )}
              {error ? (
                <span className="text-red font-medium mt-[20px]">
                  Something went wrong!!! Please try again later.
                </span>
              ) : null}
              {success ? (
                <span className="text-blue font-medium mt-[20px]">
                  😁 We got your request successfully.
                </span>
              ) : null}
            </div>
          </div>
          <div className="md:w-1/2 lg:w-[calc(33.33%-22px)] bg-white rounded-[24px] border border-black pt-[42px] pb-[20px] px-[20px] hidden md:flex flex-col">
            {sw >= 768 ? (
              <Submit
                {...{
                  ...{
                    accepted,
                    loading,
                    RCToken,
                    setAccepted,
                    verifyReCAPTCHA,
                    ref: captchaRef,
                  },
                }}
              />
            ) : (
              ""
            )}
            {error ? (
              <span className="text-red font-medium mt-[20px]">
                Something went wrong!!! Please try again later.
              </span>
            ) : null}
            {success ? (
              <span className="text-blue font-medium mt-[20px]">
                😁 We got your request successfully.
              </span>
            ) : null}
          </div>
        </form> */}
        <a
          href="mailto:careers@navesta.com"
          className="font-semibold text-blue text-[20px] mt-[30px] hover:underline"
        >
          careers@navesta.com
        </a>
      </section>
    </>
  );
};

export default Page;

export const getStaticProps: GetStaticProps = async () => {
  try {
    const careers = await getCareers();
    return {
      props: {
        careers,
      },
      revalidate: 60,
    };
  } catch (error) {
    return {
      redirect: {
        destination: "/500",
        permanent: false,
      },
      revalidate: 60,
    };
  }
};
