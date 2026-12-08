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
    address: "PM Tower, Kalavasal Signal, Madurai, Tamil Nadu", // ← edit
    mapUrl: "https://maps.app.goo.gl/FiMNet1F9Y5kvcMm6", // ← paste your Google Maps link
  },
  contact: {
    phone: "+91 74184 15755", // ← edit
    email: "vinsupinfotech@gmail.com", // ← edit
    instagram: "https://www.instagram.com/vinsupinfotech/", // ← your Instagram page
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
  invitation: "/images/invite-career.png", // your designed invitation (optional)
  guests: [
    { name: "Ms.Mathumathi V", designation: "SDE 2 - Infra & DevOps, M2P Fintech", photo: "/images/guests/it-1.jpeg" },
    { name: "Ms.Deepthi S", designation: "HR Executive, WeAlwin Technologies", photo: "/images/guests/it-2.jpeg" },
    { name: "Mrs.Divya R ", designation: "Senior Social Media Marketer, WeAlwin Technologies", photo: "/images/guests/it-3.jpeg" },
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
  invitations: ["/images/invite-runway-details.jpeg", "/images/invite-runway-guests.png"],
  guests: [
    { name: "Mrs.LAKSHMI ASHOK M.K", designation: "Founder of KaBi Jewellery, KaBi Jewellery Rental, YuBi Designer & Bridal Studio", photo: "/images/guests/runway-1.jpeg" },
    { name: "Ms.Sangeetha subbaiah BA, MSW", designation: "Lifestyle and Fashion Creator", photo: "/images/guests/runway-2.jpeg" },
    { name: "Dr. S.Abinaya ", designation: "ITC Tamilnadu General Secretary", photo: "/images/guests/runway-3.jpeg" },
    { name: "Dr. RajaRajeshwari ", designation: "President Indian Women Entrepreneurs Federation Tamilnadu", photo: "/images/guests/runway-4.jpeg" },
    { name: "S.Jansirani M.sc.,", designation: "ITC Madurai Joint Secretary", photo: "/images/guests/runway-5.jpeg" },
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
    url: "https://docs.google.com/forms/d/e/1FAIpQLSdffPwW36kXoAnykc1wiW0ceOzaVBjhuPCM9_SjxPrrGLIWYg/viewform",
    embed: "",
    icon: "model",
  },
  {
    id: "makeup",
    title: "Makeup Artists",
    text: "Showcase your artistry backstage. Register to style the models for the show.",
    url: "https://forms.gle/heesPFFifQJ75Asq6",
    embed: "",
    icon: "makeup",
  },
  {
    id: "Participants",
    title: "Viewers & Participants",
    text: "Book your seat for the show. Entry ₹499 — limited seats available.",
    url: "https://forms.gle/1FSrPcx6EZRQ1Qti9",
    embed: "",
    icon: "ticket",
    featured: true,
  },
];

/* ---------------- INSTAGRAM TESTIMONIALS ----------------
   Paste the full link of each Instagram Reel/Post.
   e.g. https://www.instagram.com/reel/C1a2B3c4D5e/                       */
export const testimonials = [
  { url: "https://www.instagram.com/reel/DglwnJthSHy/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==", name: "Testimonial 1" },
  { url: "https://www.instagram.com/reel/DghtUp1hvUg/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==", name: "Testimonial 2" },
  { url: "https://www.instagram.com/reel/DgU0CvADOpL/?utm_source=ig_web_copy_link&bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==", name: "Testimonial 3" },
  { url: "https://www.instagram.com/reel/Dgg1aFHDZNW/?utm_source=ig_web_copy_link&knvt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==", name: "Testimonial 4" },
  { url: "https://www.instagram.com/reel/DgKnvjagPrr/?utm_source=ig_web_copy_link&fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==", name: "Testimonial 5" },
];
