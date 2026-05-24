import { motion } from "motion/react";
import { forwardRef, type ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "danger" | "good";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  buttonVariant?: ButtonVariant;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ buttonVariant = "primary", className, children, ...props }, ref) => {
    const variantStyles = {
      primary: "bg-[#002366] text-white py-1.5 px-5 rounded-sm",
      secondary: "border py-1.5 px-5 rounded-sm border-zinc-300 bg-zinc-100",
      danger: "bg-red-500 text-white py-1.5 px-5 rounded-sm",
      good: "bg-green-500 text-white py-1.5 px-5 rounded-sm",
    };
    return (
      <motion.button
        ref={ref}
        className={`${className} w-full grid
        ${buttonVariant === "primary" && variantStyles.primary} 
        ${buttonVariant === "secondary" && variantStyles.secondary} 
        ${buttonVariant === "danger" && variantStyles.danger}
        ${buttonVariant === "good" && variantStyles.good}`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        {...(props as any)}
      >
            <div className="place-self-center">{children}</div>
      </motion.button>
    );
  },
);
