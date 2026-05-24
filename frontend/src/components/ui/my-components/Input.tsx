import { forwardRef, type InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: boolean;
  errorMessage?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, className, error, errorMessage, ...props }, ref) => {
    return (
      <div>
        {label && <p className="text-sm">{label}</p>}
        <input
          className={`${className} ${error ? "border-red-500" : "border-zinc-400"} py-1 px-2 rounded-sm w-full border focus:outline-none`}
          ref={ref}
          {...props}
        ></input>
        {errorMessage && <p className="text-red-500 text-sm">{errorMessage}</p>}
      </div>
    );
  },
);

export default Input;
