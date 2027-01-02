import * as React from "react";
import { testimonialsData } from "@/data/testimonials";
import { BreadcrumbSchema } from "@/components/seo/StructuredData";
import { TestimonialsShowcaseClient } from "@/components/testimonials/TestimonialsShowcaseClient";

export const metadata = {
  title: "Clients & Testimonials | Arav Innovations",
  description:
    "Read verified client reviews and feedback on Arav Innovations' enterprise engineering, strategy, digital growth, and staff augmentation partnerships.",
  alternates: {
    canonical: "https://www.aravinnovations.com/testimonials",
  },
  openGraph: {
    title: "Clients & Testimonials | Arav Innovations",
    description:
      "Verified feedback from CTOs and growth executives on Arav Innovations' engineering and digital consulting.",
    url: "https://www.aravinnovations.com/testimonials",
    siteName: "Arav Innovations",
  },
  twitter: {
    card: "summary_large_image",
    title: "Clients & Testimonials | Arav Innovations",
    description:
      "Verified feedback from CTOs and growth executives on Arav Innovations' engineering and digital consulting.",
  },
};

export default function TestimonialsPage() {
  return (
    <div className="pt-4 sm:pt-6 pb-10 sm:pb-14 bg-[#FEFAF5] dark:bg-[#16221d] transition-colors duration-300 overflow-x-hidden">
      <BreadcrumbSchema items={[{ name: "Testimonials & Reviews", url: "/testimonials" }]} />
      <div className="w-full px-4 sm:px-8 lg:px-10 xl:px-12">
        <TestimonialsShowcaseClient testimonials={testimonialsData} />
      </div>
    </div>
  );
}
