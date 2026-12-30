import type { ReactNode } from "react";
import { classNames } from "@/lib/class-names";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export function Container({ children, className }: ContainerProps) {
  return (
    <div className={classNames("mx-auto w-full max-w-[84rem] px-5 md:px-10", className)}>
      {children}
    </div>
  );
}
