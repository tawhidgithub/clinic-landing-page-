import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { BookingForm } from "@/features/booking/components/booking-form";
import { clinic } from "@/config/clinic";

export const metadata: Metadata = {
  title: "Book a visit",
  description: "Book a physiotherapy or dental visit at Chowa, Gulshan 2, Dhaka.",
};

type BookPageProps = {
  searchParams: Promise<{
    treatment?: string;
    doctor?: string;
  }>;
};

export default async function BookPage({ searchParams }: BookPageProps) {
  const { treatment, doctor } = await searchParams;

  return (
    <section className="curtain min-h-svh pt-32 pb-20 md:pt-40">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <h1 className="display-2">Book your visit</h1>
          <p className="mt-6 max-w-md text-xl">
            We will write the WhatsApp message for you. Prefer to talk? Call{" "}
            <a
              href={clinic.phone.link}
              className="font-semibold underline underline-offset-4"
            >
              {clinic.phone.display}
            </a>
            .
          </p>
        </div>
        <div className="bg-white p-6 md:p-10">
          <BookingForm initialTreatment={treatment} initialDoctor={doctor} />
        </div>
      </Container>
    </section>
  );
}
