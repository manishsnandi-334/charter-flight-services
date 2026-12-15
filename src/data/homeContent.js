import { FiShield, FiClock, FiAward, FiHeadphones } from "react-icons/fi";

export const reasons = [
  { id: 1, icon: FiShield, title: "Safety first", text: "Certified pilots, regularly maintained aircraft and strict pre-flight checks on every trip." },
  { id: 2, icon: FiClock, title: "Saves hours", text: "Replace a 5-hour road journey with a short flight, and arrive fresh." },
  { id: 3, icon: FiAward, title: "Premium comfort", text: "Well-kept cabins and a ground team that looks after you from pickup to landing." },
  { id: 4, icon: FiHeadphones, title: "Quick responses", text: "Send an enquiry and our team replies with options and a quote, usually the same day." },
];

export const promos = [
  {
    id: 1,
    title: "Pune to Shirdi in about 40 minutes",
    text: "Pilgrimage packages for families and groups.",
    image: "/images/shirdi-darshan.jpg",
    link: "/services/shirdi-darshan",
    button: "See Package",
  },
  {
    id: 2,
    title: "Make the groom's entry unforgettable",
    text: "Helicopter or jet arrivals planned with your venue.",
    image: "/images/wedding-arrival.jpg",
    link: "/services/wedding-arrival",
    button: "Request a Quote",
  },
];

export const stats = [
  { id: 1, value: "12+", label: "Years of experience" },
  { id: 2, value: "5,000+", label: "Flights arranged" },
  { id: 3, value: "8", label: "Destinations covered" },
  { id: 4, value: "24/7", label: "Enquiry support" },
];