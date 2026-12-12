import { Seo } from '@/components/Seo';
import { CosmicBackground } from '@/components/decor';
import { SITE } from '@/data/site';
import type { ReactNode } from 'react';

function LegalShell({
  title,
  updated,
  children,
  path,
}: {
  title: string;
  updated: string;
  children: ReactNode;
  path: string;
}) {
  return (
    <section className="relative overflow-hidden pb-20 pt-36 sm:pt-44">
      <CosmicBackground variant="plain" />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        <Seo title={`${title} | Psychic Veera`} description={`${title} for Psychic Veera — astrology and spiritual consultation.`} path={path} />
        <h1 className="font-serif text-4xl font-semibold text-ivory sm:text-5xl">{title}</h1>
        <div className="mt-4 flex justify-center">
          <span className="font-serif text-2xl text-gold-400">✦</span>
        </div>
        <p className="mt-4 text-center text-xs uppercase tracking-[0.2em] text-ivory/40">Last updated: {updated}</p>
        <div className="mt-12 space-y-8 leading-relaxed text-ivory/75">{children}</div>
      </div>
    </section>
  );
}

function H2({ children }: { children: ReactNode }) {
  return <h2 className="font-serif text-2xl font-semibold text-gold-300">{children}</h2>;
}

export function PrivacyPolicyPage() {
  return (
    <LegalShell title="Privacy Policy" updated="December 2026" path="/privacy-policy">
      <div className="space-y-4">
        <p>
          Psychic Veera ("we", "us") respects your privacy. This policy explains how information
          shared through this website is handled.
        </p>
        <h2>Enquiries Through the Website</h2>
        <p>
          The enquiry form on the Contact page does not send information to this website. Instead, it
          composes a message and opens WhatsApp for you to review and send yourself. Your name, phone
          number, email address, selected service and message go directly to Psychic Veera's WhatsApp
          account, where they are used solely to respond to your enquiry.
        </p>
        <h2>Client Reviews</h2>
        <p>
          If you submit a review through the Client Reviews page, the name or anonymous label, rating
          and comments you provide are stored securely. Reviews are not displayed publicly until they
          have been reviewed and approved. You may ask at any time for your review to be edited or
          removed.
        </p>
        <h2>Confidentiality of Consultations</h2>
        <p>
          Everything discussed during a consultation is treated as private and is never shared with
          third parties.
        </p>
        <h2>Your Rights</h2>
        <p>
          Under the UK GDPR and Data Protection Act 2018 you may request access to, correction of, or
          deletion of any personal information held about you. To exercise these rights, contact us by
          telephone at {SITE.phoneDisplay} or via WhatsApp at {SITE.whatsapp}.
        </p>
        <h2>Cookies</h2>
        <p>
          This website does not use advertising or tracking cookies. Essential technical cookies may
          be set by the hosting platform to keep the website available.
        </p>
      </div>
    </LegalShell>
  );
}

export function TermsPage() {
  return (
    <LegalShell title="Terms and Conditions" updated="December 2026" path="/terms-and-conditions">
      <div className="space-y-4">
        <h2>Use of This Website</h2>
        <p>
          This website is provided for information about the astrology and spiritual consultation
          services of Psychic Veera. Content may not be reproduced without permission.
        </p>
        <h2>Bookings and Enquiries</h2>
        <p>
          An enquiry submitted through this website, WhatsApp or telephone is an expression of
          interest, not a confirmed booking. Consultations are arranged and confirmed directly with
          Psychic Veera.
        </p>
        <h2>Nature of Services</h2>
        <p>
          Consultations are offered for guidance, reflection and personal support. No guaranteed
          outcome of any kind is offered — including love reunions, protection from harm, removal of
          misfortune, health cures, addiction recovery or legal results. If you are dissatisfied with
          a consultation, please raise this directly so it can be addressed.
        </p>
        <h2>Not Professional Advice</h2>
        <p>
          Spiritual consultation does not constitute medical, psychological, financial or legal
          advice. For such matters, please consult an appropriately qualified professional. Never
          change or stop medical treatment except on the advice of your doctor.
        </p>
        <h2>Eligibility</h2>
        <p>
          Enquiries and consultations are available to persons aged 18 or over.
        </p>
        <h2>Liability</h2>
        <p>
          To the fullest extent permitted by law, Psychic Veera accepts no liability for decisions
          taken or actions arising from information shared during a consultation, which is offered for
          personal reflection.
        </p>
      </div>
    </LegalShell>
  );
}

export function DisclaimerPage() {
  return (
    <LegalShell title="Disclaimer" updated="December 2026" path="/disclaimer">
      <div className="space-y-4">
        <p>
          The services offered by Psychic Veera are provided for guidance, reflection, comfort and
          personal exploration. Please read the following carefully before making an enquiry.
        </p>
        <h2>No Guaranteed Outcomes</h2>
        <p>
          Nothing offered through this website constitutes a promise of any result. In particular, no
          reunion of lovers, reconciliation, protection from harm, removal of misfortune, or change in
          another person's will is guaranteed. Anyone promising such guarantees should be treated with
          caution.
        </p>
        <h2>Health and Medical Matters</h2>
        <p>
          Consultations relating to health concerns do not replace qualified medical care. No medical
          diagnosis, treatment or cure is offered. Always seek advice from a doctor or other
          qualified health provider with any questions regarding a medical condition, and never
          disregard or delay seeking medical advice because of something discussed in a consultation.
        </p>
        <h2>Addiction and Mental Health</h2>
        <p>
          Support relating to addiction or emotional distress complements — and never replaces —
          professional treatment. In the UK, contact your GP, NHS 111, or call the Samaritans free on
          116 123 at any time. In an emergency, call 999.
        </p>
        <h2>Legal Matters</h2>
        <p>
          No prediction of legal outcomes is offered, and consultation does not replace advice from a
          qualified solicitor.
        </p>
        <h2>Personal Responsibility</h2>
        <p>
          Decisions made and actions taken remain at all times your own responsibility. Readings and
          spiritual services are offered in the traditional sense, as a aid to reflection.
        </p>
      </div>
    </LegalShell>
  );
}
