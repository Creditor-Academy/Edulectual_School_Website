import { Link } from "react-router-dom";

function LegalLayout({ title, updated, children }) {
  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
        Edulectual K12 Online School
      </p>
      <h1 className="mt-2 text-3xl font-extrabold text-[#172554] sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 text-sm text-slate-500">Last updated: {updated}</p>
      <div className="mt-8 space-y-6 text-[15px] leading-7 text-slate-700">
        {children}
      </div>
      <p className="mt-10 text-sm text-slate-500">
        Questions about this page?{" "}
        <Link to="/contact" className="font-bold text-[#1d4ed8]">
          Contact admissions
        </Link>
        .
      </p>
    </article>
  );
}

function Section({ heading, children }) {
  return (
    <section>
      <h2 className="text-lg font-extrabold text-[#172554]">{heading}</h2>
      <div className="mt-2 space-y-3">{children}</div>
    </section>
  );
}

export function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy policy" updated="17 December 2026">
      <Section heading="What we collect">
        <p>
          When you enquire, book a trial, or apply, we collect the name, phone
          number, email address, country, and the message you send. If you
          continue an application we also collect the learner’s name, age or
          grade, and the pathway you are considering.
        </p>
      </Section>
      <Section heading="How we use it">
        <p>
          We use these details to reply about admission, class timings, fees,
          and the free trial. We do not sell personal information. Staff who
          handle admissions can see an enquiry so they can follow up.
        </p>
      </Section>
      <Section heading="How long we keep it">
        <p>
          Enquiry records are kept while your family is in conversation with
          the school and for a short period afterwards so we can answer a
          follow-up. You can ask us to delete an enquiry by writing to the
          address on the contact page.
        </p>
      </Section>
      <Section heading="Cookies">
        <p>
          The website uses the storage a browser needs to remember a page and
          to keep the site working. We do not use that storage to build an
          advertising profile.
        </p>
      </Section>
    </LegalLayout>
  );
}

export function TermsOfUse() {
  return (
    <LegalLayout title="Terms of use" updated="17 December 2026">
      <Section heading="Using this website">
        <p>
          This website explains Edulectual K12 Online School programmes,
          fees, and how to apply. Information on a page can change as the
          2027–28 academic year is confirmed. The fees page is the current
          source for tuition.
        </p>
      </Section>
      <Section heading="Enquiries and applications">
        <p>
          Sending an enquiry or booking a trial does not reserve a place. A
          place is offered only after the school confirms the application and
          any fee that applies has been paid.
        </p>
      </Section>
      <Section heading="Qualifications">
        <p>
          Pearson Edexcel and NIOS award their own qualifications. Completing
          a programme with the school does not by itself award those
          certificates. Exam registration follows the rules of the awarding
          organisation.
        </p>
      </Section>
    </LegalLayout>
  );
}

export function RefundsPolicy() {
  return (
    <LegalLayout title="Refunds" updated="17 December 2026">
      <Section heading="Trial">
        <p>
          The launch trial is offered without the registration fee shown on
          the website. If a paid trial is introduced later, the fee for that
          trial will be stated before you pay.
        </p>
      </Section>
      <Section heading="Tuition">
        <p>
          Annual tuition is billed by grade, pathway, and country. A refund
          of tuition that has already been paid is considered when a family
          withdraws before teaching for that period has started. Once classes
          for the paid period have begun, that period is not refunded.
        </p>
        <p>
          Write to admissions with the learner’s name and the payment
          reference. We reply with the amount, if any, that can be returned
          and how it will be sent.
        </p>
      </Section>
    </LegalLayout>
  );
}

export function SafeguardingPolicy() {
  return (
    <LegalLayout title="Safeguarding" updated="17 December 2026">
      <Section heading="Online classes">
        <p>
          Lessons are live and taught by teachers appointed by the school.
          Learners join from home. A parent or guardian is responsible for
          the device, the internet connection, and who is in the room.
        </p>
      </Section>
      <Section heading="What we expect">
        <p>
          Teachers, learners, and parents speak to one another with respect.
          Recording a lesson, sharing a class link, or contacting a teacher
          outside the school’s channels is not allowed unless the school has
          agreed to it.
        </p>
      </Section>
      <Section heading="Raising a concern">
        <p>
          If you are worried about a learner’s safety in class, contact the
          school through the contact page and mark the message as
          safeguarding. We treat that message as urgent and limit who can
          read it to the people who need to respond.
        </p>
      </Section>
    </LegalLayout>
  );
}
