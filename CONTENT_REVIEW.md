# Content review — items needing company confirmation

The redesign keeps only content that matches the confirmed business offering.
Anything unverified was either removed or replaced with a clear placeholder.
Please review the items below before launch.

## 1. Placeholders to replace (all in `src/data/site.js`)

| Item | Current value | Status |
|---|---|---|
| Company name | StackBergAI | Taken from the latest branding commit; the old header said "TechVista". Please confirm. |
| Phone | +91 90000 00000 | Placeholder from the previous site |
| Email | info@yourcompany.com | Placeholder from the previous site |
| Location | Bengaluru, Karnataka, India | Carried over; please confirm the full address |
| Working hours | Monday – Saturday, 9:30 AM – 7:00 PM | Carried over; please confirm |
| Logo | Simple layered mark in `src/components/ui/Logo.jsx` and `public/favicon.svg` | Replace with the official logo when available |

The About page also has a visible "Company story — to be added" panel
(`src/pages/About.jsx`). It's for the founding year, team size, locations,
certifications and client references once they are confirmed.

## 2. Removed from the previous site (unverified claims)

These appeared on the old site but could not be confirmed, so they are **not shown**:

- **Statistics:** "500+ Happy Clients", "99.9% System Uptime".
- **Partner/certification claims:** "Microsoft Partner", "Dell Authorized", "HP Partner", "Lenovo Partner", "Cisco Partner", "Fortinet Partner", "Sophos", "VMware", "Zoho Authorized". Brand logos for Microsoft, Dell, HP, Lenovo, Cisco, Fortinet, Sophos, HPE, VMware, Veeam, Zoho, Canon and Epson were also removed.
- **Testimonials:** three unattributed quotes.
- **Case studies:** six detailed projects (school, 80-bed hospital, retail chain, NBFC, logistics warehouse, startup office) with specific figures and outcomes.
- **Response-time promises:** "reply within 2 hours", "remote help in 30 minutes", "24/7 support / monitoring".
- **Social links:** these pointed to the LinkedIn, X, Facebook, Instagram and YouTube home pages, not company profiles.
- **Non-functional footer links:** Privacy Policy, Terms of Service, Cookie Policy and Sitemap. These were buttons that did nothing.

If any of these are real, send the details. They can be added back as proper sections, such as a client logo strip, testimonials or case studies.

## 3. Offerings on the old site that are outside the confirmed scope

These were listed before but are not part of the confirmed offering, so they are not presented as products or services:

- Cybersecurity products (firewalls, EDR/antivirus, MFA, email security)
- Cloud services (Azure, AWS, Google Cloud migration and backup)
- Software licensing (Microsoft 365, Windows, ERP, CRM, POS)
- Power infrastructure (UPS, PDUs, data-centre builds)
- Drones, robotics and IoT/embedded systems
- Managed IT, 24/7 monitoring and helpdesk-as-a-service
- Industries: banking/finance, government, IT/startups, logistics

Please confirm which of these you actually offer. Each can be added as a new
category in `src/data/itProducts.js`, a service in `src/data/company.js`, or an
industry in `src/data/company.js`.

## 4. Product details to confirm

- **Software features** (`src/data/software.js`) list only the modules you named.
  Also worth confirming: deployment model (cloud or on-premises), mobile access,
  integrations, pricing model, and whether the products share data with each other.
- **Software previews** are coded interface mock-ups with sample data, labelled
  "Interface preview with sample data". Replace them with real screenshots if you prefer.
- **IT products:** no brands or models are named. Add the brands you supply once
  supplier relationships are confirmed.

## 5. Enquiry forms

Forms post to the existing `actions` endpoint (`src/lib/api.js`), using the
collections from the old site:

- `quote_requests`: software demo, IT product quote, general enquiry
- `support_requests`: IT support
- `partner_requests`: partnership

Each record includes an `enquiry` field with the type. If the endpoint is
unavailable, visitors are offered an email fallback and the phone number.
