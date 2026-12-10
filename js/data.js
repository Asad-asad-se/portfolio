/*
  All the lists on the site live here. To add something, copy an entry,
  paste it in the right list, and change the text. No other file needs editing.
  See README.md for a step by step guide.
*/
window.SITE = {

  /* Round logo buttons in the Contact section. `id` picks the logo
     (whatsapp, email, linkedin, github). `label` is only for screen readers
     and the hover tooltip. */
  contacts: [
    { id: "whatsapp", label: "WhatsApp", href: "https://wa.me/923042409964" },
    { id: "email",    label: "Email",    href: "mailto:asadbhutta539@gmail.com" },
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/muhammad-asad-ullah-dentadesk" },
    { id: "github",   label: "GitHub",   href: "https://github.com/Asad-asad-se" }
  ],

  /*
    Projects and websites.
      type:    "project" shows under Projects, "website" shows under Websites
      title:   name shown on the page
      summary: one or two plain sentences
      stack:   optional list, shown as "Built with ..."
      media:   optional. One of:
                 { image: "images/projects/x.jpg", alt: "what the picture shows" }
                 { video: "videos/x.mp4", poster: "images/projects/x.png", portrait: true, alt: "..." }
      links:   optional. Any of: live, github, linkedin, video (full URLs).
               Leave a link out and its button does not appear.
    Projects that have media get a large row. Projects without media go into
    the compact list. Order here is the order on the page.
  */
  projects: [
    {
      type: "project",
      title: "Al Baqr WhatsApp bot",
      summary: "A booking bot for Al Baqr, an AC repair and maintenance business. It talks to customers on WhatsApp, collects the service type, address and issue, flags urgent or unsafe faults so they get answered first, and confirms the booking in the same chat.",
      stack: ["Node.js", "WhatsApp Business API"],
      media: { video: "videos/albaqr-chatbot-demo.mp4", poster: "images/projects/albaqr-poster.png", portrait: true, alt: "Demo of the Al Baqr booking bot in a WhatsApp chat" },
      links: { github: "" }
    },
    {
      type: "project",
      title: "Amaiba Collection",
      summary: "An online store for a women's suits brand. Customers browse 2-piece and 3-piece suits, check the size guide, fill a cart and order with cash on delivery or on WhatsApp. The owner gets an admin panel for suits, orders, sales and settings. The site supports more than one language and is set up for search engines.",
      stack: ["Next.js", "React", "Tailwind CSS", "Firebase", "Cloudinary"],
      media: { image: "images/projects/amaiba.jpg", alt: "The Amaiba Collection home page: timeless suits, delivered to your door" },
      links: { live: "https://amaiba.vercel.app/", github: "https://github.com/Asad-asad-se/amaiba" }
    },
    {
      type: "project",
      title: "Inventory Management System",
      summary: "A warehouse inventory database with a web app on top, built for my Database Systems course. It has 15 normalised tables, and stock can never go below zero. Orders are received and shipped through stored procedures that lock the rows involved, so two people cannot sell the same units. Every change goes into an audit log, and there are separate roles for staff, managers and admins.",
      stack: ["MySQL", "Python", "Flask"],
      media: { image: "images/projects/inventory-system.jpg", alt: "The inventory dashboard showing units in stock, stock value, low stock items and pending orders" },
      links: { github: "https://github.com/Asad-asad-se/inventory-management-system" }
    },
    {
      type: "project",
      title: "ApniBike",
      summary: "A bike rental service I run for NUST students in Islamabad. A student picks an hourly, daily or monthly plan, fills a form with their documents and confirms on WhatsApp. Plans start at 150 PKR per hour, and I confirm bookings myself.",
      media: { image: "images/projects/apnibike.png", alt: "The ApniBike home page: need a bike, take one" },
      links: { live: "https://apnibike.netlify.app/" }
    },
    {
      type: "project",
      title: "WhatsApp Chat Summariser",
      summary: "Paste a chat or upload an exported .txt file, pick how many recent messages to include, and get the main topics and the important messages, written by Claude. It installs on a phone like an app.",
      stack: ["JavaScript", "Tailwind CSS", "Anthropic API"],
      links: { github: "https://github.com/Asad-asad-se/Chat-Summariser" }
    },
    {
      type: "project",
      title: "Pharmacy Billing System",
      summary: "A console program for a pharmacy counter. It lists the medicines with price and stock, takes an order, refuses quantities that are not in stock, and prints the final bill with a 5% or 10% discount on large orders and 8% tax.",
      stack: ["C++"],
      links: { github: "https://github.com/Asad-asad-se/PharmacyProject" }
    },
    {
      type: "project",
      title: "Tower Blaster",
      summary: "An Android strategy game with a local two-player mode and a single-player mode against the computer. I wrote the game logic, the turn rules and the number-arranging system.",
      stack: ["Java", "Android"],
      links: { github: "" }
    },

    /* ---- Ready to fill in later. Remove the comment marks around one and edit it. ----
    {
      type: "project",
      title: "2nd Year Streak",
      summary: "",
      stack: [],
      media: { image: "images/projects/2nd-year-streak.jpg", alt: "" },
      links: { live: "", github: "" }
    },
    ------------------------------------------------------------------------------------ */

    {
      type: "website",
      title: "Jazeera Foods",
      summary: "A website for a food brand that shows the products and makes the business look established online.",
      stack: ["HTML", "CSS"],
      media: { image: "images/projects/jazeera-foods.jpg", alt: "The Jazeera Foods home page: pure pantry staples, straight from the farm" },
      links: { live: "" }
    },
    {
      type: "website",
      title: "Apna Tutor for NET",
      summary: "The website for the NET and NUST admissions mentorship I run. It explains the plan and how it works, and lets students book a free call or message on WhatsApp. 27 of our 36 mentees have secured admission in their target engineering university.",
      media: { image: "images/projects/apnatutor.jpg", alt: "The Apna Tutor home page: get into NUST with a mentor who just did it" },
      links: { live: "", linkedin: "https://www.linkedin.com/company/146701753/" }
    },
    {
      type: "website",
      title: "Asad Dental Clinic",
      summary: "A website for a dental clinic with its treatments, timings and an easy way for patients to book or message on WhatsApp.",
      media: { image: "images/projects/asad-dental-clinic.jpg", alt: "The Asad Dental Clinic home page: healthy teeth, zero fear" },
      links: { live: "" }
    },
    {
      type: "website",
      title: "GreenLeaf Dental",
      summary: "A dental clinic website with a built-in chatbot. It answers questions about hours, location and treatments, and books appointments from the chat.",
      media: { image: "images/projects/greenleaf-dental.jpg", alt: "The GreenLeaf Dental website with its FAQ chat window open" },
      links: { live: "" }
    }
  ],

  /* Quotes. `by` is the name, `about` is who they are. */
  testimonials: [
    {
      quote: "We've been using DentaDesk for a while now and it really solved our daily paperwork problem. Everything sits in one place and the software is very smooth to use.",
      by: "Habib Dental Clinic",
      about: "Fatehpur, Layyah. DentaDesk client."
    },
    {
      quote: "Asad explained concepts I'd been stuck on for months in a way that finally clicked. His study plan kept me on track the whole way to NET.",
      by: "Hamza",
      about: "NET aspirant and mentee."
    },
    {
      quote: "He doesn't just teach, he builds systems to keep you accountable. That completely changed how consistently I study.",
      by: "Areeba",
      about: "Mentee preparing for NUST."
    }
  ],

  /* Skills: a label and a list. */
  skills: [
    { label: "Languages",        items: ["C++", "Java", "JavaScript", "HTML", "CSS"] },
    { label: "Web and cloud",    items: ["Firebase (Firestore, Auth, Hosting)", "multi-tenant design", "database design", "responsive layouts", "deployment"] },
    { label: "Computer science", items: ["OOP", "data structures", "computer architecture", "digital logic"] },
    { label: "Tools",            items: ["Git", "VS Code", "Figma", "Canva"] },
    { label: "Speaks",           items: ["Urdu (native)", "English (professional)", "Punjabi", "Saraiki", "Sindhi (basic)"] }
  ]
};
