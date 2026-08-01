import { Mail } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import NewsletterForm from "@/components/forms/NewsletterForm";

export default function NewsletterSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-app flex flex-col items-center rounded-3xl border border-grey-light bg-background-soft px-6 py-14 text-center sm:px-16">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Mail className="h-5 w-5" aria-hidden />
        </span>
        <SectionHeading
          eyebrow="Stay In Touch"
          title="Get Sermons & Updates in Your Inbox"
          align="center"
          className="mx-auto mt-4"
        />
        <div className="mt-6 flex justify-center">
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
