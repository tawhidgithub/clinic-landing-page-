import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHeader } from "@/components/ui/page-header";
import { clinic } from "@/config/clinic";
import { RelatedTreatments } from "@/features/treatments/components/related-treatments";
import { TreatmentArticle } from "@/features/treatments/components/treatment-article";
import { getTreatment, treatments } from "@/features/treatments/data";

type TreatmentPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return treatments.map((treatment) => ({ slug: treatment.slug }));
}

export async function generateMetadata({ params }: TreatmentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatment(slug);

  return {
    title: treatment?.name,
    description: treatment?.summary,
  };
}

export default async function TreatmentPage({ params }: TreatmentPageProps) {
  const { slug } = await params;
  const treatment = getTreatment(slug);

  if (!treatment) {
    notFound();
  }

  const tone = treatment.department === "dental" ? "pink" : "blue";

  return (
    <>
      <PageHeader title={treatment.name} text={treatment.summary} tone={tone}>
        <ButtonLink href={`/book?treatment=${treatment.slug}`}>Book a visit</ButtonLink>
        <ButtonLink href={clinic.phone.link} variant="outline">
          Call {clinic.phone.display}
        </ButtonLink>
      </PageHeader>
      <TreatmentArticle treatment={treatment} />
      <RelatedTreatments treatment={treatment} />
    </>
  );
}
