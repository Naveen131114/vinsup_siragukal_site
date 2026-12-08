/* =====================================================================
   EDIT THIS FILE ONLY — every name, photo, link and video lives here.
   Photos go in /public/images/...  (e.g. /images/guests/it-1.jpg)
   If a photo file is missing, the site shows an elegant monogram instead.
   ===================================================================== */

export const site = {
  anniversary: "4th",
  tagline: "Four Years of Building Careers & Crafting Style",
  date: "Saturday, 12 December 2026",
  // Countdown target (Indian Standard Time)
  countdownTo: "2026-12-12T10:00:00+05:30",
  venue: {
    name: "Vinsup Infotech Pvt Ltd & Vinsup Fashion Academy",
    address: "Your full venue address, Madurai, Tamil Nadu", // ← edit
    mapUrl: "https://maps.google.com/?q=Vinsup+Infotech+Madurai", // ← paste your Google Maps link
  },
  contact: {
    phone: "+91 00000 00000", // ← edit
    email: "info@vinsup.in", // ← edit
    instagram: "https://www.instagram.com/", // ← your Instagram page
  },
};

export const organisations = [
  {
    name: "Vinsup Infotech Pvt Ltd",
    short: "Vinsup Infotech",
    logo: "/images/logos/vinsup-infotech.png",
  },
  {
    name: "Vinsup Fashion Academy",
    short: "Vinsup Fashion Academy",
    logo: "/images/logos/vinsup-fashion-academy.png",
  },
];

/* ---------------- MORNING : IT CAREER GUIDANCE ---------------- */
export const careerEvent = {
  title: "Career Guidance Programme",
  kicker: "Morning Session · IT",
  time: "10:00 AM – 12:00 PM",
  description:
    "An inspiring morning with industry leaders who will map out today's most rewarding IT careers — what skills companies are hiring for, how to build a standout portfolio, and how to take your first confident step into the tech industry.",
  highlights: [
    "Emerging IT career paths & in-demand skills",
    "Live Q&A with industry experts",
    "Roadmap from student to professional",
    "Open to students, graduates & career switchers",
  ],
  invitation: "/images/invite-career.jpg", // your designed invitation (optional)
  guests: [
    { name: "Chief Guest Name", designation: "Designation, Organisation", photo: "/images/guests/it-1.jpg" },
    { name: "Chief Guest Name", designation: "Designation, Organisation", photo: "/images/guests/it-2.jpg" },
    { name: "Chief Guest Name", designation: "Designation, Organisation", photo: "/images/guests/it-3.jpg" },
  ],
};

/* ---------------- AFTERNOON : RUNWAY SPARKS ---------------- */
export const runwayEvent = {
  title: "Runway Sparks",
  subtitle: "Fashion Show",
  kicker: "Afternoon Session · Fashion",
  time: "02:00 PM – 06:00 PM",
  entryFee: "₹499",
  description:
    "Lights, music and pure style. Runway Sparks brings original collections from Vinsup Fashion Academy designers to life on the ramp — walked by talented models, styled by skilled makeup artists and judged by a panel of distinguished guests.",
  highlights: [
    "Designer collections on the runway",
    "Model walk & makeup artistry showcase",
    "Celebrity chief guests & jury",
    "Photo moments, music & celebration",
  ],
  invitations: ["/images/invite-runway-details.jpg", "/images/invite-runway-guests.jpg"],
  guests: [
    { name: "Chief Guest Name", designation: "Designation", photo: "/images/guests/runway-1.jpg" },
    { name: "Chief Guest Name", designation: "Designation", photo: "/images/guests/runway-2.jpg" },
    { name: "Chief Guest Name", designation: "Designation", photo: "/images/guests/runway-3.jpg" },
    { name: "Chief Guest Name", designation: "Designation", photo: "/images/guests/runway-4.jpg" },
    { name: "Chief Guest Name", designation: "Designation", photo: "/images/guests/runway-5.jpg" },
  ],
};

/* ---------------- GOOGLE FORMS ----------------
   url   : the normal form link (https://forms.gle/... or docs.google.com/forms/...)
   embed : optional — Google Form ➜ Send ➜ <> ➜ copy the src="..." link.
           If set, the form opens inside the website in a pop-up.          */
export const registrations = [
  {
    id: "models",
    title: "Runway Models",
    text: "Walk the ramp at Runway Sparks. Register to audition as a model for the designer collections.",
    url: "https://forms.gle/your-models-form",
    embed: "",
    icon: "model",
  },
  {
    id: "makeup",
    title: "Makeup Artists",
    text: "Showcase your artistry backstage. Register to style the models for the show.",
    url: "https://forms.gle/your-makeup-form",
    embed: "",
    icon: "makeup",
  },
  {
    id: "viewers",
    title: "Viewers & Participants",
    text: "Book your seat for the show. Entry ₹499 — limited seats available.",
    url: "https://forms.gle/your-viewers-form",
    embed: "",
    icon: "ticket",
    featured: true,
  },
];

/* ---------------- INSTAGRAM TESTIMONIALS ----------------
   Paste the full link of each Instagram Reel/Post.
   e.g. https://www.instagram.com/reel/C1a2B3c4D5e/                       */
export const testimonials = [
  { url: "https://www.instagram.com/reel/REPLACE_ID_1/", name: "Testimonial 1" },
  { url: "https://www.instagram.com/reel/REPLACE_ID_2/", name: "Testimonial 2" },
  { url: "https://www.instagram.com/reel/REPLACE_ID_3/", name: "Testimonial 3" },
  { url: "https://www.instagram.com/reel/REPLACE_ID_4/", name: "Testimonial 4" },
  { url: "https://www.instagram.com/reel/REPLACE_ID_5/", name: "Testimonial 5" },
];
