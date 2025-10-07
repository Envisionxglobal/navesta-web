import { FC, InputHTMLAttributes, useState } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalidMsg?: string;
};

export const Input: FC<InputProps> = ({ invalidMsg, ...props}) => {
  const [invalid, setInvalid] = useState(false);

  return (
    <div className="relative">
      <input
        {...props}
        className={`input w-full ${invalid ? "invalid": ""}`}
        onKeyUp={(e: any) => {
          if (props.pattern && e.target.value) {
            if (new RegExp(props.pattern).test(e.target.value)) {
              setInvalid(false);
            } else {
              setInvalid(true);
            }
          }

          if (e.target.value == " ") {
            setInvalid(true);
          }

          if (!e.target.value && invalid) {
            setInvalid(false);
          }
        }}
        onInvalid={(v) => {
          setInvalid(true);
        }}
      />
      {invalid && invalidMsg && (
        <p className="text-xs text-[#eb5757] pt-1 md:absolute md:top-full">{invalidMsg}</p>
      )}
    </div>
  )
};
