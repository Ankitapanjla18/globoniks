/**
 * Open roles, shown on /careers/ and posted as JobPosting structured data.
 * Added 2026-12-25 at the owner's request: interns, and a social media
 * manager with 2-3 years' experience.
 *
 * Only what the owner has stated is written as fact. Work mode (on-site or
 * hybrid), stipend, salary range, internship length and the internship
 * fields are not confirmed yet -- see NEEDS-INPUT.md 2.1l -- so they are
 * left out rather than guessed. Close a role by deleting it here; the page
 * and the schema follow.
 */
export type Role = {
  slug: string;
  title: string;
  /** schema.org employmentType */
  employmentType: "FULL_TIME" | "INTERN";
  experience: string;
  summary: string;
  responsibilities: string[];
  lookingFor: string[];
  /** ISO date the role went up; JobPosting needs it. */
  datePosted: string;
};

export const roles: Role[] = [
  {
    slug: "social-media-manager",
    title: "Social Media Manager",
    employmentType: "FULL_TIME",
    experience: "2–3 years",
    summary:
      "Own the social channels for Globoniks and the brands we work with: what goes out, when, and whether it worked.",
    responsibilities: [
      "Plan and run a monthly content calendar across Instagram and LinkedIn",
      "Write captions and brief designs and short videos, working with the team that builds the products",
      "Turn live projects into posts people want to read, without overclaiming",
      "Reply to comments and messages, and pass real enquiries to the founder",
      "Report each month on what grew, what didn't, and what to change",
    ],
    lookingFor: [
      "2–3 years managing social media for a brand, agency or startup",
      "Accounts you have run that you can show us, with numbers",
      "Clear written English; Hindi or Punjabi helps",
      "Comfortable with scheduling and analytics tools, and basic design or video editing",
    ],
    datePosted: "2026-12-25",
  },
  {
    slug: "internship",
    title: "Internships",
    employmentType: "INTERN",
    experience: "Students and recent graduates",
    summary:
      "Work on live products alongside the people who built them, with your work reviewed before it ships.",
    responsibilities: [
      "Take real tasks on products that are live, not practice projects",
      "Have your work reviewed and learn why changes are asked for",
      "Join the daily work of a small studio: planning, building, testing and shipping",
    ],
    lookingFor: [
      "Something you have built, written or designed that you can show us",
      "Curiosity, and the habit of finishing what you start",
      "Tell us which area you want to work in when you apply",
    ],
    datePosted: "2026-12-25",
  },
];
