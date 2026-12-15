/**
 * Company details used across the site.
 *
 * Anything marked `confirm: true` is a placeholder carried over from the
 * previous website and must be replaced with real company details before
 * launch. See CONTENT_REVIEW.md for the full list.
 */
export const site = {
  name: "StackBergAI",
  tagline: "One Technology Partner. Everything Your Business Needs.",
  description:
    "Business management software, IT hardware, infrastructure, CCTV and technical support — planned, delivered and supported by one team.",
  phone: { display: "+91 90000 00000", href: "tel:+919000000000", confirm: true },
  email: { display: "info@yourcompany.com", href: "mailto:info@yourcompany.com", confirm: true },
  location: { display: "Bengaluru, Karnataka, India", confirm: true },
  hours: { display: "Monday – Saturday, 9:30 AM – 7:00 PM", confirm: true },
};

export const mainNav = [
  {
    label: "Software",
    to: "/software",
    kind: "software",
    intro: {
      title: "Business Software Solutions",
      text: "Management systems that simplify daily operations for your teams.",
    },
  },
  {
    label: "IT Products",
    to: "/it-products",
    kind: "hardware",
    intro: {
      title: "IT Products & Infrastructure",
      text: "Hardware and infrastructure supplied, installed and supported.",
    },
  },
  { label: "IT Services", to: "/it-services" },
  { label: "Industries", to: "/industries" },
  { label: "About", to: "/about" },
];
