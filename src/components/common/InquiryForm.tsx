import Link from "next/link";
import {
  Dispatch,
  FC,
  FormEvent,
  forwardRef,
  SetStateAction,
  useState,
} from "react";
import { ArrowButton } from "./ArrowButton";
import Reaptcha from "reaptcha";
import axios from "axios";
import emailjs from "@emailjs/browser";
import { RECAPTHA_SITE_KEY } from "config";
import { useScreenWidth } from "@/useScreenWidth";
import { useReaptcha } from "@/useReaptcha";
import { Input } from "./Input";
export const Submit = forwardRef<
  Reaptcha,
  {
    accepted: boolean;
    setAccepted: Dispatch<SetStateAction<boolean>>;
    verifyReCAPTCHA: () => void;
    RCToken: string | null;
    loading: boolean;
  }
>(({ accepted, setAccepted, verifyReCAPTCHA, RCToken, loading }, ref) => {
  return (
    <>
      <p>
        By submitting the form, you agree to our Terms and that you have read
        our{" "}
        <Link
          target={"_blank"}
          href="/privacy-policy"
          className="underline hover:text-red transition-colors duration-300"
        >
          Privacy Policy
        </Link>
        , including our Cookie Use
      </p>
      <button
        onClick={(e) => {
          e.preventDefault();
          setAccepted((oa) => !oa);
        }}
        className="w-full max-w-[400px] mb-auto grid grid-cols-2 rounded-full relative bg-gray-F0F0F0 mt-[24px] text-[18px] leading-[28px] select-none uppercase font-bold"
      >
        <div
          className={`absolute bg-blue  top-[2.5px] w-[calc(50%-5px)] rounded-full h-[calc(100%-5px)] transition-all duration-300 ${
            accepted ? "left-[2.5px]" : "left-[calc(50%+2.5px)]"
          }`}
        ></div>
        <div
          className={`p-[16px] relative ${
            accepted ? "text-white" : ""
          } transition-colors duration-300`}
        >
          yes
        </div>
        <div
          className={`p-[16px] ${
            !accepted ? "text-white" : ""
          } relative transition-colors duration-300`}
        >
          no
        </div>
      </button>
      <div className="mt-[60px] pt-[60px] md:pt-[84px] border-t border-gray-F0F0F0">
        {/* TODO: RECAPTHA */}
        <Reaptcha
          sitekey={RECAPTHA_SITE_KEY}
          ref={ref}
          onVerify={verifyReCAPTCHA}
          className="w-full max-w-full overflow-auto"
        />
      </div>
      <ArrowButton
        disabled={!accepted || !RCToken || loading}
        className="w-max md:w-full md:mx-auto max-w-full mt-[40px] md:mt-[24px]"
      >
        {loading ? "Loading..." : "Submit"}
      </ArrowButton>
    </>
  );
});

Submit.displayName = "Submit";

export const InquiryForm: FC<{ className?: string }> = ({ className }) => {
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
    department: "",
    mobile: "",
    landline: "",
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    if (!captchaRef.current) return;
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.get(`/api/verify-form?token=${RCToken}`);
      const data = res.data;
      if (data.success) {
        captchaRef.current.reset();

        setSuccess(true);

        emailjs
          .send("Navesta-Info", "template_00n8hrv", S, "QBRu8dd_9hoJH_Ny7")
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

        setS({
          name: "",
          email: "",
          department: "",
          landline: "",
          message: "",
          mobile: "",
        });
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
    <section className={`${className || ""} flex flex-col`}>
      <div className="flex flex-col text-center md:text-left">
        <h5>
          <span className="text-red">Write</span> to us
        </h5>
        <h1 className="md:leading-[62.5px] md:text-[50px] mt-[20px] md:mt-[12px] md:font-medium">
          Have <span className="text-red">an inquiry</span>?
        </h1>
        <p className="mt-[14px] md:mt-[26px] max-w-[791.7px]">
          Navesta is headquartered in Colombo, Sri Lanka. All administrative
          operations are handled from the Colombo office, while all
          manufacturing and supply chain operations are handled from the Horana
          facility.
        </p>
      </div>
      <form
        onSubmit={handleSubmit}
        className="flex flex-row mt-[50px] md:mt-[57px] space-x-[22px]"
      >
        <div className="w-full md:w-1/2 lg:w-2/3 bg-white rounded-[24px] border border-black py-[32px] md:py-[49px] px-[21px] md:px-[40px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-[20px] md:gap-y-[30px] lg:gap-y-[58px] gap-x-[82px]">
            <Input
              value={S.name}
              onChange={(e) => setS((os) => ({ ...os, name: e.target.value }))}
              type="text"
              required
              className="input"
              placeholder="Name*"
              pattern="^[a-zA-Z\s]+$"
              invalidMsg="Invalid name. Use only letters."
            />
            <Input
              value={S.email}
              onChange={(e) => setS((os) => ({ ...os, email: e.target.value }))}
              type="email"
              required
              className="input"
              placeholder="Email*"
              pattern="^[\w\-\.]+@([\w-]+\.)+[\w-]{2,4}$"
              invalidMsg="Invalid email address"
            />
            <Input
              value={S.landline}
              onChange={(e) =>
                setS((os) => ({ ...os, landline: e.target.value }))
              }
              type="tel"
              pattern="^[0-9\s]+$"
              className="input"
              placeholder="Landline"
              invalidMsg="Invalid number"
            />
            <Input
              value={S.mobile}
              onChange={(e) =>
                setS((os) => ({ ...os, mobile: e.target.value }))
              }
              type="tel"
              pattern="^[0-9\s]+$"
              className="input"
              placeholder="Mobile"
              invalidMsg="Invalid number"
            />
            <select
              value={S.department}
              onChange={(e) =>
                setS((os) => ({ ...os, department: e.target.value }))
              }
              required
              className={`input lg:col-span-2 bg-white ${
                S.department ? "" : "text-gray-828282"
              }`}
            >
              <option value="" disabled>
                Select department you would like to contact*
              </option>
              <option value="administration">Administration Department</option>
              <option value="manufacturing">Manufacturing Department</option>
            </select>
            <textarea
              value={S.message}
              onChange={(e) =>
                setS((os) => ({ ...os, message: e.target.value }))
              }
              required
              className="input lg:col-span-2 min-h-[140px]"
              placeholder="Let us know what you would like to inquire about*"
              maxLength={650}
            />
          </div>
          <div className="flex flex-col mt-[40px] md:hidden">
            {sw < 768 ? (
              <Submit
                ref={captchaRef}
                accepted={accepted}
                setAccepted={setAccepted}
                verifyReCAPTCHA={verifyReCAPTCHA}
                RCToken={RCToken}
                loading={loading}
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
                😁 We got your message successfully.
              </span>
            ) : null}
          </div>
        </div>
        <div className="md:w-1/2 lg:w-[calc(33.33%-22px)] bg-white rounded-[24px] border border-black pt-[42px] pb-[20px] px-[20px] hidden md:flex flex-col">
          {sw >= 768 ? (
            <Submit
              ref={captchaRef}
              accepted={accepted}
              setAccepted={setAccepted}
              verifyReCAPTCHA={verifyReCAPTCHA}
              RCToken={RCToken}
              loading={loading}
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
              😁 We got your message successfully.
            </span>
          ) : null}
        </div>
      </form>
    </section>
  );
};
