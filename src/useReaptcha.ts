import Reaptcha from "reaptcha";
import { useRef, useState } from "react";

export const useReaptcha = () => {
  const [RCToken, setRCToken] = useState<string | null>(null);
  const captchaRef = useRef<Reaptcha>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const verifyReCAPTCHA = async () => {
    if (!captchaRef.current) return;
    const res = await captchaRef.current.getResponse();
    if (res) {
      setRCToken(res);
    }
  };

  return {
    verifyReCAPTCHA,
    loading,
    setLoading,
    error,
    success,
    setSuccess,
    RCToken,
    setRCToken,
    setError,
    captchaRef,
  };
};
