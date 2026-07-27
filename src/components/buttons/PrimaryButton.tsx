import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement>;

export default function PrimaryButton({
  className = "",
  ...props
}: Props) {
  return (
    <button
      {...props}
      className={`
        inline-flex
        items-center
        justify-center
        gap-3
        bg-[#C99845]
        text-[#061D34]
        font-semibold
        px-8
        py-4
        uppercase
        tracking-wide
        transition-all
        duration-300
        hover:bg-[#b78634]
        hover:text-[#061D34]
        focus:outline-none
        focus:ring-2
        focus:ring-[#C99845]
        focus:ring-offset-2
        ${className}
      `}
    />
  );
}