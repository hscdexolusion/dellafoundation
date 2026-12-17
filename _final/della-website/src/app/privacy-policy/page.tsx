import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Della Foundation collects, uses, and protects personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy policy"
      sections={[
        {
          id: "information",
          heading: "Information we collect",
          paragraphs: [
            "When you send a message through the contact form, we collect your name, your email address, and the message you write.",
            "When you express interest in getting involved, we also collect the option you choose and any note you add. When you subscribe to updates, we collect your email address and the time you confirmed it.",
            "Our servers keep basic technical records, such as the time of a request and a keyed hash of your network address that is used only to prevent misuse. The website sets one cookie, della_consent, to remember your cookie choice.",
          ],
        },
        {
          id: "use",
          heading: "How we use it",
          paragraphs: [
            "We use these details only to reply to you, to act on your request to get involved, to send the updates you asked for, and to protect the website from misuse.",
            "We do not sell your details.",
          ],
        },
        {
          id: "sharing",
          heading: "Who we share it with",
          paragraphs: [
            "Your details are stored with our database provider. Our hosting provider and our email provider process them on our instructions. We share details beyond these providers only where the law requires it.",
          ],
        },
        {
          id: "retention",
          heading: "How long we keep it",
          paragraphs: [
            "[Retention periods to confirm with the legal adviser.] Contact messages and involvement requests are kept while they are needed to reply and to keep records of our work. A subscription that is not confirmed within 48 hours can no longer be confirmed and must be requested again.",
          ],
        },
        {
          id: "rights",
          heading: "Your rights",
          paragraphs: [
            "You can ask what details we hold about you, ask us to correct or delete them, and withdraw your consent to hear from us. To do this, contact us using the details on the contact page.",
          ],
        },
      ]}
    />
  );
}
