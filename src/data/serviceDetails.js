const serviceDetails = {
  "joy-ride": {
    tagline: "See the city from a few thousand feet",
    overview:
      "A short helicopter flight over your city, coastline or hills. Ideal for birthdays, anniversaries, first-time flyers and families.",
    benefits: [
      "Window seat views on every flight",
      "Safety briefing before take-off",
      "Photo-friendly flight paths",
      "Easy rescheduling for weather",
    ],
    packagesTitle: "Ride packages",
    packages: [
      { name: "Quick Spin", duration: "10 minutes", detail: "A short loop near the helipad.", locations: "Pune, Mumbai, Goa" },
      { name: "City Sights", duration: "20 minutes", detail: "Landmarks and skyline views.", locations: "Mumbai, Bengaluru, Hyderabad" },
      { name: "Grand Tour", duration: "30 minutes", detail: "A longer scenic route.", locations: "Goa, Pune, Chennai" },
    ],
    faqs: [
      { q: "How many people can fly together?", a: "A helicopter usually seats up to 5 passengers. We confirm the exact number when you enquire." },
      { q: "What if the weather is bad?", a: "Flights depend on weather. If conditions are unsafe, we reschedule to the next suitable slot." },
    ],
    related: ["shirdi-darshan", "flower-showering", "wedding-arrival"],
  },
  "air-ambulance": {
    tagline: "Medical transport enquiries, handled with care",
    overview:
      "Our team helps you understand air medical transport options and arrange the right aircraft and medical support for a patient transfer.",
    benefits: [
      "Support for planned patient transfers",
      "Coordination with hospitals at both ends",
      "Options with medical staff on board",
      "Quick response to enquiries",
    ],
    packagesTitle: "Transport options",
    packages: [
      { name: "Helicopter Transfer", duration: "Short distance", detail: "Hospital-to-hospital transfers within a region.", locations: "Major cities" },
      { name: "Fixed-Wing Transfer", duration: "Long distance", detail: "Intercity patient transport by aircraft.", locations: "Pan-India" },
    ],
    emergencyNote:
      "This page is for enquiries only and is not an emergency dispatch service. In a medical emergency, call your local emergency number (112 in India) first.",
    faqs: [
      { q: "How do I enquire about an air ambulance?", a: "Fill in the enquiry form with pickup and destination locations, patient details and your contact number. Our team will call you back." },
      { q: "Is medical staff included?", a: "Options vary. Tell us the patient's condition in the form and we will suggest suitable arrangements." },
    ],
    related: ["private-jets", "joy-ride"],
  },
  "private-jets": {
    tagline: "Your schedule, your aircraft",
    overview:
      "Charter a private jet for business or personal travel. Choose the cabin size that fits your group and get a quote for your route.",
    benefits: [
      "Flexible departure times",
      "Choice of aircraft categories",
      "Comfortable cabins and privacy",
      "Quote for your exact route",
    ],
    packagesTitle: "Aircraft categories",
    packages: [
      { name: "Light Jet", duration: "Up to 6 passengers", detail: "Efficient for short hops and quick business trips.", image: "/images/private-jets.jpg" },
      { name: "Mid-size Jet", duration: "Up to 8 passengers", detail: "More cabin room for medium-range flights.", image: "/images/private-jets.jpg" },
      { name: "Heavy Jet", duration: "Up to 14 passengers", detail: "Long-range comfort for larger groups.", image: "/images/private-jets.jpg" },
    ],
    faqs: [
      { q: "How can I book a private jet?", a: "Use Request a Quote with your route, dates and passenger count. We reply with options and pricing." },
      { q: "Can I book a return trip?", a: "Yes. Add a return date in the form and we will quote both legs." },
    ],
    related: ["wedding-arrival", "air-ambulance"],
  },
  "shirdi-darshan": {
    tagline: "Reach Shirdi in under an hour",
    overview:
      "Helicopter pilgrimage packages that save hours of road travel. Good for elderly family members and groups who want a comfortable darshan trip.",
    benefits: [
      "Short flight time",
      "Comfortable for senior travellers",
      "Group and family bookings",
      "Pickup and drop coordination",
    ],
    packagesTitle: "Pilgrimage packages",
    packages: [
      { name: "Shirdi Express", duration: "About 40 minutes each way", detail: "Direct flight from Pune with a ground transfer.", locations: "Pune" },
      { name: "Shirdi from Mumbai", duration: "About 1 hour each way", detail: "Flight with a ground transfer to the temple.", locations: "Mumbai" },
    ],
    faqs: [
      { q: "Are pilgrimage packages available for Shirdi?", a: "Yes. Send an enquiry with your date and passenger count and we will share the available packages." },
      { q: "Can I take my parents?", a: "Yes. Tell us about any mobility needs in the form so we can plan the ground support." },
    ],
    related: ["tirupati-darshan", "joy-ride"],
  },
  "tirupati-darshan": {
    tagline: "A smoother way to the hills",
    overview:
      "Helicopter travel for families visiting Tirumala. We share pickup and drop details and help plan your travel day.",
    benefits: [
      "Travel details shared in advance",
      "Family and group packages",
      "Pickup and drop options",
      "Less time on the road",
    ],
    packagesTitle: "Travel packages",
    packages: [
      { name: "Tirupati Day Trip", duration: "Same-day return", detail: "Fly in, complete your darshan and return.", locations: "Chennai, Bengaluru, Hyderabad" },
      { name: "Family Package", duration: "Flexible schedule", detail: "Larger group arrangements with ground support.", locations: "On request" },
    ],
    faqs: [
      { q: "How can I enquire about Tirupati Darshan?", a: "Fill in the enquiry form with your preferred date, number of passengers and starting city." },
      { q: "Are pickup and drop included?", a: "Pickup and drop options vary by package. We confirm details when we respond." },
    ],
    related: ["shirdi-darshan", "joy-ride"],
  },
  "flower-showering": {
    tagline: "Petals from the sky for your special moment",
    overview:
      "Aerial flower showering for weddings, temple functions, inaugurations and celebrations. We coordinate timing and safe flight paths with the venue.",
    benefits: [
      "Suitable for religious and festive events",
      "Duration tailored to your programme",
      "Venue and timing coordination",
      "Safe, planned flight paths",
    ],
    packagesTitle: "Event packages",
    packages: [
      { name: "Single Pass", duration: "5 to 10 minutes", detail: "A short showering for a key moment.", locations: "Event venue" },
      { name: "Extended Showering", duration: "15 to 20 minutes", detail: "Longer coverage for processions and large events.", locations: "Event venue" },
    ],
    faqs: [
      { q: "How can I arrange flower showering?", a: "Send us the event date, location, type of event and the duration you need. We will confirm feasibility and pricing." },
      { q: "Which events are supported?", a: "Weddings, temple functions, inaugurations and other celebrations, subject to venue and permissions." },
    ],
    related: ["wedding-arrival", "shirdi-darshan"],
  },
  "wedding-arrival": {
    tagline: "A grand entry for the groom",
    overview:
      "Arrive at your wedding by helicopter or private aircraft. We coordinate with the venue so the entry runs on time and looks the way you imagined.",
    benefits: [
      "Helicopter or jet options",
      "Venue coordination",
      "Arrival time planned around your ceremony",
      "Custom requests welcome",
    ],
    packagesTitle: "Arrival packages",
    packages: [
      { name: "Helicopter Arrival", duration: "Flexible timing", detail: "A landing at or near the wedding venue.", locations: "Venue dependent" },
      { name: "Private Aircraft Arrival", duration: "Flexible timing", detail: "For destination weddings with longer travel.", locations: "Pan-India" },
    ],
    faqs: [
      { q: "Can I book a helicopter for a wedding?", a: "Yes. Share your wedding date, venue and arrival time preference and request a quote." },
      { q: "Do you handle venue permissions?", a: "We guide you through what is needed and coordinate with the venue team." },
    ],
    related: ["flower-showering", "private-jets"],
  },
};

export default serviceDetails;