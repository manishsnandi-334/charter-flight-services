// Fields every enquiry needs
export const commonFields = [
  { name: "fullName", label: "Full Name", type: "text", required: true, minLength: 2, placeholder: "Your full name" },
  { name: "email", label: "Email Address", type: "email", required: true, placeholder: "you@example.com" },
  { name: "mobile", label: "Mobile Number", type: "tel", required: true, placeholder: "98765 43210" },
];

// Added to the end of the form unless the service defines its own
export const closingField = {
  name: "additionalRequirements",
  label: "Additional Requirements",
  type: "textarea",
  required: false,
  placeholder: "Anything else we should know?",
};

const passengers = (max = 20) => ({
  name: "passengers", label: "Number of Passengers", type: "number",
  required: true, min: 1, max, placeholder: "e.g. 4",
});

// Fields for each service, keyed by slug
const serviceFields = {
  "private-jets": [
    { name: "departure", label: "Departure Location", type: "text", required: true, placeholder: "City or airport" },
    { name: "destination", label: "Destination", type: "text", required: true, placeholder: "City or airport" },
    { name: "departureDate", label: "Departure Date", type: "date", required: true },
    { name: "returnDate", label: "Return Date (if applicable)", type: "date", required: false, after: "departureDate", afterMessage: "Return date cannot be before the departure date" },
    passengers(19),
    { name: "aircraftPreference", label: "Aircraft Preference", type: "select", required: false, options: ["Light Jet", "Mid-size Jet", "Heavy Jet", "No preference"] },
  ],

  "wedding-arrival": [
    { name: "weddingDate", label: "Wedding Date", type: "date", required: true },
    { name: "venue", label: "Venue", type: "text", required: true, placeholder: "Venue name and city" },
    { name: "eventType", label: "Event Type", type: "select", required: true, options: ["Wedding", "Reception", "Engagement", "Other"] },
    { name: "arrivalTime", label: "Arrival Time Preference", type: "time", required: false },
    { name: "additionalRequirements", label: "Special Requirements", type: "textarea", required: false, placeholder: "Aircraft choice, landing space, music, etc." },
  ],

  "flower-showering": [
    { name: "eventDate", label: "Event Date", type: "date", required: true },
    { name: "eventLocation", label: "Event Location", type: "text", required: true, placeholder: "Venue name and city" },
    { name: "eventType", label: "Event Type", type: "select", required: true, options: ["Wedding", "Temple function", "Inauguration", "Festival", "Other"] },
    { name: "duration", label: "Estimated Duration", type: "select", required: true, options: ["5 to 10 minutes", "15 to 20 minutes", "Not sure yet"] },
    { name: "additionalRequirements", label: "Special Requirements", type: "textarea", required: false, placeholder: "Type of petals, timing, open ground size, etc." },
  ],

  "joy-ride": [
    { name: "location", label: "Preferred Location", type: "text", required: true, placeholder: "e.g. Mumbai, Goa" },
    { name: "rideDate", label: "Ride Date", type: "date", required: true },
    passengers(12),
    { name: "packagePreference", label: "Package Preference", type: "select", required: false, options: ["Quick Spin (10 min)", "City Sights (20 min)", "Grand Tour (30 min)", "Not sure yet"] },
  ],

  "shirdi-darshan": [
    { name: "departureLocation", label: "Departure Location", type: "text", required: true, placeholder: "e.g. Pune, Mumbai" },
    { name: "travelDate", label: "Preferred Date", type: "date", required: true },
    passengers(30),
    { name: "packagePreference", label: "Package Preference", type: "select", required: false, options: ["Shirdi Express (from Pune)", "Shirdi from Mumbai", "Not sure yet"] },
  ],

  "tirupati-darshan": [
    { name: "departureLocation", label: "Departure Location", type: "text", required: true, placeholder: "e.g. Chennai, Bengaluru" },
    { name: "travelDate", label: "Preferred Date", type: "date", required: true },
    passengers(30),
    { name: "packagePreference", label: "Package Preference", type: "select", required: false, options: ["Tirupati Day Trip", "Family Package", "Not sure yet"] },
  ],

  "air-ambulance": [
    { name: "pickup", label: "Pickup Location", type: "text", required: true, placeholder: "Hospital or city" },
    { name: "destination", label: "Destination", type: "text", required: true, placeholder: "Hospital or city" },
    { name: "patientName", label: "Patient Name", type: "text", required: true, minLength: 2 },
    { name: "patientCondition", label: "Patient Condition / Medical Details", type: "textarea", required: true, placeholder: "Brief details so our team can suggest suitable arrangements" },
    { name: "transportType", label: "Transportation Requirement", type: "select", required: false, options: ["Helicopter transfer", "Fixed-wing transfer", "Not sure, please advise"] },
  ],
};

// Used for any service added later that has no entry above
const fallbackFields = [
  { name: "preferredDate", label: "Preferred Date", type: "date", required: true },
  passengers(20),
  { name: "location", label: "Location / Pickup", type: "text", required: false, placeholder: "Where should we start?" },
];

export const getServiceFields = (slug) => serviceFields[slug] || fallbackFields;

export const serviceNotices = {
  "air-ambulance":
    "This form is an enquiry only and is not an emergency dispatch service. In a medical emergency, call 112 first.",
};

export const submitLabels = {
  "private-jets": "Request a Quote",
  "wedding-arrival": "Request a Quote",
};