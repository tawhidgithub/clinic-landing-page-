import type { ReactNode } from "react";
import { classNames } from "@/lib/class-names";
import { Container } from "./container";

const tones = {
  blue: "bg-curtain-light",
  pink: "bg-lotus-light",
};

type PageHeaderProps = {
  title: string;
  text: string;
  tone?: keyof typeof tones;
  children?: ReactNode;
};

export function PageHeader({ title, text, tone = "blue", children }: PageHeaderProps) {
  return (
    <header className={classNames("pt-32 pb-14 md:pt-44 md:pb-20", tones[tone])}>
      <Container>
        <h1 className="display-1 max-w-5xl">{title}</h1>
        <p className="mt-7 max-w-2xl text-xl md:text-2xl">{text}</p>
        {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
      </Container>
    </header>
  );
}
