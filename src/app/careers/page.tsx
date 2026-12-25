import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { StructuredData } from "@/components/seo/StructuredData";
import { roles, type Role } from "@/data/careers";
import { BUSINESS, SITE_URL, pageMetadata, webPageSchema } from "@/lib/site";
import { CheckList, PageHeader, SectionTitle } from "@/components/ui/page";

const PAGE = {
  title: "Careers — work at a software studio in Mohali",
  description:
    "Globoniks is hiring a social media manager (2–3 years) and interns in Mohali, Punjab. Work on live products with the people who built them.",
  path: "/careers/",
};

export const metadata: Metadata = pageMetadata(PAGE);

/** Same no-backend approach as the contact form: compose into email. */
function applyHref(role: Role) {
  const body = [
    `Role: ${role.title}`,
    "Name:",
    "Phone:",
    "Link to your work (portfolio, accounts you ran, GitHub):",
    "",
    "A few lines about you:",
  ].join("\n");
  return `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
    `Application — ${role.title}`
  )}&body=${encodeURIComponent(body)}`;
}

/**
 * JobPosting per role. Salary, work mode and validThrough are omitted until
 * the owner confirms them (NEEDS-INPUT.md 2.1l): Google treats them as
 * recommended, and a wrong value is worse than none.
 */
function jobSchema(role: Role) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: role.title,
    description: `<p>${role.summary}</p><ul>${role.responsibilities
      .map((r) => `<li>${r}</li>`)
      .join("")}</ul><p>Looking for:</p><ul>${role.lookingFor.map((r) => `<li>${r}</li>`).join("")}</ul>`,
    datePosted: role.datePosted,
    employmentType: role.employmentType,
    hiringOrganization: { "@id": `${SITE_URL}/#organization` },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: BUSINESS.streetAddress,
        addressLocality: BUSINESS.localityOfficial,
        addressRegion: BUSINESS.region,
        postalCode: BUSINESS.postalCode,
        addressCountry: BUSINESS.country,
      },
    },
    url: `${SITE_URL}/careers/#${role.slug}`,
  };
}

/*
 * Careers (2026-12-25). Built from the same parts as every inner page. The
 * phone action bar is hidden here: "Start a project" is the wrong action
 * for someone looking for a job.
 */
export default function CareersPage() {
  return (
    <div className="min-h-screen pb-24 pt-32 md:pt-40">
      <StructuredData data={webPageSchema({ type: "WebPage", name: PAGE.title, ...PAGE })} />
      {roles.map((role) => (
        <StructuredData key={role.slug} data={jobSchema(role)} />
      ))}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader
          eyebrow={`Careers · ${BUSINESS.locality}`}
          title="Work on things"
          accent="that are live."
          lead="A small studio, so your work ships and people use it. You work next to the people who built the products on this site, and your work is reviewed, not just collected."
        />

        <div className="space-y-6">
          {roles.map((role) => (
            <section
              key={role.slug}
              id={role.slug}
              data-reveal=""
              aria-labelledby={`${role.slug}-title`}
              className="scroll-mt-28 rounded-3xl border rule bg-card/60 p-7 md:p-10"
            >
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="max-w-2xl">
                  <p className="eyebrow-accent mb-3">
                    {role.employmentType === "INTERN" ? "Internship" : "Full-time"} · {role.experience} ·{" "}
                    {BUSINESS.locality}
                  </p>
                  <SectionTitle id={`${role.slug}-title`} className="!mb-3">
                    {role.title}
                  </SectionTitle>
                  <p className="text-[15px] leading-relaxed text-muted-foreground md:text-base">{role.summary}</p>
                </div>
                <a
                  href={applyHref(role)}
                  className="brand-cta inline-flex shrink-0 items-center justify-center px-6 py-3 text-sm font-medium"
                >
                  Apply by email<span className="sr-only">: {role.title}</span>
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </a>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-10 border-t rule pt-8 md:grid-cols-2">
                <div>
                  <h3 className="eyebrow mb-4">What you&apos;ll do</h3>
                  <CheckList items={role.responsibilities} />
                </div>
                <div>
                  <h3 className="eyebrow mb-4">What we look for</h3>
                  <CheckList items={role.lookingFor} />
                </div>
              </div>
            </section>
          ))}
        </div>

        <p data-reveal="" className="mt-10 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Applying opens your email app with a short template — it reaches us
          when you hit send. No role that fits? Write to{" "}
          <a href={`mailto:${BUSINESS.email}`} className="text-violet-400 transition-colors hover:text-violet-300">
            {BUSINESS.email}
          </a>{" "}
          anyway and tell us what you would do here.
        </p>
      </div>
    </div>
  );
}
