import Image from "next/image";
import Link from "next/link";
import { clinic } from "@/config/clinic";

type LogoProps = {
  color?: "green" | "white";
};

export function Logo({ color = "green" }: LogoProps) {
  return (
    <Link href="/" aria-label={`${clinic.name}, home`} className="shrink-0">
      <Image
        src={`/images/brand/logo-${color}.png`}
        alt=""
        width={700}
        height={203}
        loading="eager"
        className="h-auto w-32 md:w-40"
      />
    </Link>
  );
}
