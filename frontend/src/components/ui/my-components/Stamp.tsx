import { type ReactNode } from "react";

interface StampProps {
  children: ReactNode;
}

function Stamp({ children }: StampProps) {
  return (
    <button className="rounded-full w-max bg-zinc-100 py-1 px-2 text-[10px]">
      {children}
    </button>
  );
}

export default Stamp;
