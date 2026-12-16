export const contactFields = [
  { name: "fullName", label: "Full Name", type: "text", required: true, minLength: 2, placeholder: "Your full name" },
  { name: "email", label: "Email Address", type: "email", required: true, placeholder: "you@example.com" },
  { name: "phone", label: "Phone Number", type: "tel", required: true, placeholder: "98765 43210" },
  { name: "subject", label: "Subject", type: "text", required: true, minLength: 3, full: true, placeholder: "What is this about?" },
  { name: "message", label: "Message", type: "textarea", required: true, minLength: 10, placeholder: "Write your message here" },
];

// Sample company details
export const contactInfo = {
  phone: "+91 98765 43210",
  email: "enquiry@charterflightservices.example",
  address: "Hangar 4, Airport Road, Pune, Maharashtra 411014",
  hours: "Mon to Sat, 9:00 am to 7:00 pm",
};