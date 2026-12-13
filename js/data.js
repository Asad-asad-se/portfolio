/*
  All the lists on the site live here. To add something, copy an entry,
  paste it in the right list, and change the text. No other file needs editing.
  See README.md for a step by step guide.
*/
window.SITE = {

  /* Round logo buttons in the Contact section. `id` picks the logo
     (whatsapp, email, linkedin, github). */
  contacts: [
    { id: "whatsapp", label: "WhatsApp", href: "https://wa.me/923042409964" },
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/muhammad-asad-ullah-dentadesk" },
    { id: "github",   label: "GitHub",   href: "https://github.com/Asad-asad-se" },
    { id: "email",    label: "Email",    href: "mailto:asadbhutta539@gmail.com" }
  ],

  /*
    Recent work. Keep this to your 4 best pieces.
      kind:    the label above the title, e.g. "Online store"
      title:   name shown on the page
      summary: ONE short sentence
      image:   screenshot in images/projects/ (the top of it shows)
      alt:     what the screenshot shows
      links:   any of live, video. Leave one out and its button does not appear.
    Coursework and small programs stay on GitHub, not here.
  */
  work: [
    {
      kind: "Online store",
      title: "Amaiba Collection",
      summary: "A clothing store with cart, cash on delivery, WhatsApp orders and an admin panel for the owner.",
      image: "images/projects/amaiba.jpg",
      alt: "The Amaiba Collection home page: timeless suits, delivered to your door",
      links: { live: "https://amaiba.vercel.app/" }
    },
    {
      kind: "Custom software",
      title: "DentaDesk",
      summary: "Clinic software for patient records, billing, appointments and WhatsApp reminders. In use at a dental clinic in Layyah.",
      image: "images/projects/dentadesk-dashboard.jpg",
      alt: "The DentaDesk dashboard with billing, dues and patient counts",
      links: { live: "https://asad-dental-clinic.web.app/", video: "videos/dentadesk-demo.mp4" }
    },
    {
      kind: "Booking website",
      title: "ApniBike",
      summary: "A bike rental site for NUST students. Pick a plan, fill a form, confirm on WhatsApp.",
      image: "images/projects/apnibike.png",
      alt: "The ApniBike plans page with hourly, daily and monthly prices",
      links: { live: "https://apnibike.netlify.app/" }
    },
    {
      kind: "Business website",
      title: "Jazeera Foods",
      summary: "A product website that makes a food brand look established online.",
      image: "images/projects/jazeera-foods.jpg",
      alt: "The Jazeera Foods home page: pure pantry staples, straight from the farm",
      links: { live: "" }
    }
  ],

  /* Quotes from clients. Only real ones, with their permission.
     `by` is the name, `about` is who they are. */
  testimonials: [
    {
      quote: "We've been using DentaDesk for a while now and it really solved our daily paperwork problem. Everything sits in one place and the software is very smooth to use.",
      by: "Habib Dental Clinic",
      about: "Fatehpur, Layyah"
    }
  ]
};
