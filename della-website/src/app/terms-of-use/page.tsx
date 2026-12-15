import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The rules for using the Della Foundation website.",
};

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms of use"
      sections={[
        {
          id: "using",
          heading: "Using the site",
          paragraphs: [
            "You may use this website for lawful purposes. Please do not attempt to disrupt the site, probe its security, or submit false or abusive information.",
          ],
        },
        {
          id: "content",
          heading: "Content and brand",
          paragraphs: [
            "The text, images, and logo on this website belong to Della Foundation. Do not reuse them without written permission.",
          ],
        },
        {
          id: "links",
          heading: "Third-party links",
          paragraphs: [
            "The website may link to other websites. We are not responsible for their content or practices.",
          ],
        },
        {
          id: "changes",
          heading: "Changes to these terms",
          paragraphs: [
            "We may update these terms from time to time. The date at the top of this page shows when they last changed. [Governing law and jurisdiction to confirm with the legal adviser.]",
          ],
        },
      ]}
    />
  );
}
