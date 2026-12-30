import type { Metadata } from "next";

import { LegalPage } from "@/components/shared/legal-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses and protects your personal information.`,
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage name="Privacy Policy" href="/privacy" updated="December 2026">
      <section className="border-l-2 border-gold bg-card p-5 sm:p-7">
          <h2 className="font-heading text-xl text-charcoal">Information We Collect</h2>
          <p className="mt-3 text-muted-foreground">
            When you submit a quote request or contact form, we collect your name, email
            address, phone number and any details you provide about your project. We do not
            collect payment information, as {siteConfig.name} does not currently process
            payments online.
          </p>
        </section>
      <section className="border-l-2 border-gold bg-card p-5 sm:p-7">
          <h2 className="font-heading text-xl text-charcoal">How We Use Your Information</h2>
          <p className="mt-3 text-muted-foreground">
            We use the information you provide to respond to quote requests and enquiries, and
            to communicate with you about your order. We do not sell your personal information
            to third parties.
          </p>
        </section>
      <section className="border-l-2 border-gold bg-card p-5 sm:p-7">
          <h2 className="font-heading text-xl text-charcoal">Data Storage &amp; Security</h2>
          <p className="mt-3 text-muted-foreground">
            Form submissions are sent to our team by email through Brevo, a transactional
            email provider, and retained only as long as necessary to respond to your request
            and maintain our business records. If you contact us on WhatsApp, that conversation
            is handled through WhatsApp under its own terms.
          </p>
          <p className="mt-3 text-muted-foreground">
            What you enter in <strong>Build your piece</strong> and the <strong>Room planner</strong>{" "}
            stays in your browser. We only receive it if you send the quote form or a WhatsApp
            message.
          </p>
        </section>
      <section className="border-l-2 border-gold bg-card p-5 sm:p-7">
          <h2 id="analytics" className="scroll-mt-24 font-heading text-xl text-charcoal">
            Analytics and cookies
          </h2>
          <p className="mt-3 text-muted-foreground">
            With your permission, we use Microsoft Clarity to understand how visitors use this
            website, for example which pages are viewed and how people move through them.
            Clarity sets cookies and records interactions such as clicks and scrolling; by
            default it masks text typed into form fields. This information helps us improve the
            site and is not used to identify you.
          </p>
          <p className="mt-3 text-muted-foreground">
            Clarity is only loaded after you choose <strong>Accept</strong> in the cookie banner.
            If you choose <strong>Decline</strong>, or make no choice, it is not loaded and no
            analytics cookies are set. Your choice is saved in your browser&apos;s local storage
            so we don&apos;t ask on every visit. You can change it at any time with{" "}
            <strong>Cookie settings</strong> at the bottom of every page. We don&apos;t use
            advertising cookies.
          </p>
          <p className="mt-3 text-muted-foreground">
            The map on our showroom page comes from Google, which receives your IP address and
            may set its own cookies when that page loads the map.
          </p>
        </section>
      <section className="border-l-2 border-gold bg-card p-5 sm:p-7">
          <h2 className="font-heading text-xl text-charcoal">Your Rights</h2>
          <p className="mt-3 text-muted-foreground">
            Under the Protection of Personal Information Act (POPIA), you may request access
            to, correction of, or deletion of your personal information at any time by
            contacting us at{" "}
            <a href={`mailto:${siteConfig.contact.email}`} className="text-walnut underline underline-offset-4 hover:text-charcoal">
              {siteConfig.contact.email}
            </a>
            . If you are unhappy with how we handled it, you may complain to the{" "}
            <a
              href="https://inforegulator.org.za/complaints/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-walnut underline underline-offset-4 hover:text-charcoal"
            >
              Information Regulator
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </p>
        </section>
      <section className="border-l-2 border-gold bg-card p-5 sm:p-7">
          <h2 className="font-heading text-xl text-charcoal">Contact Us</h2>
          <p className="mt-3 text-muted-foreground">
            Questions about this policy can be directed to{" "}
            <a href={`mailto:${siteConfig.contact.email}`} className="text-walnut underline underline-offset-4 hover:text-charcoal">
              {siteConfig.contact.email}
            </a>
            .
          </p>
        </section>
    </LegalPage>
  );
}
