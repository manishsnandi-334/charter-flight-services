# Charter Flight Services

A responsive aviation and luxury air travel booking platform built with React.
Customers can explore helicopter and private jet services, read service details,
and submit service-specific enquiries.

> Built as a frontend assignment. All company details, testimonials and numbers are sample content.

## Features

- 7 services rendered from structured data: Joy Ride, Air Ambulance, Private Luxury Jets, Shirdi Darshan, Tirupati Darshan, Flower Showering, Groom Wedding Arrival
- A reusable service details template (packages, FAQs, related services)
- A configuration-driven enquiry form that changes fields per service
- Validation with inline errors (required fields, email, Indian mobile numbers, dates, passenger limits)
- Enquiries and contact messages stored in LocalStorage
- Destinations, a gallery with category filter and lightbox, About, Contact, FAQ accordion
- A 404 page, loading and empty states
- Responsive from 360px phones to desktops

## Tech stack

React 19, Vite, React Router DOM, Context API, React Icons, Axios (installed for future API use), custom CSS, LocalStorage.

## Getting started

Requirements: Node.js 20 or newer.

```bash
git clone https://github.com/manishsnandi-334/charter-flight-services.git
cd charter-flight-services
npm install
npm run dev
```

Open http://localhost:5173

Other commands:

```bash
npm run build     # production build
npm run preview   # preview the build
npm run lint      # check code quality
```

## Project structure

```
public/images        photos used by the site
src/components       reusable UI (Navbar, ServiceCard, FormField, EnquiryForm, Lightbox ...)
src/pages            one file per route
src/data             all content as data (services, destinations, faqs, form config ...)
src/context          AppContext: enquiries and messages state
src/hooks            useLocalStorage, useForm, useApp, usePageTitle
src/utils            validators
src/styles           CSS files by area
```

## How to add a new service

1. Add an object to `src/data/services.js` (id, title, slug, description, image, features, isActive).
2. Optional: add its long content in `src/data/serviceDetails.js` using the same slug.
3. Optional: add its form fields in `src/data/enquiryConfig.js`. Without this, a default set of fields is used.

The service then appears in the services list, footer, enquiry dropdown and gets its own page at `/services/<slug>`.

## Routes

`/` `/about` `/services` `/services/:slug` `/destinations` `/gallery` `/contact` `/faq` `/enquiry` and a 404 fallback.

## Viewing saved data

Submitted enquiries are saved in the browser. In DevTools → Console:

```js
JSON.parse(localStorage.getItem("cfs_enquiries"))
JSON.parse(localStorage.getItem("cfs_messages"))
```

## Screenshots

| Home | Services |
|---|---|
| ![Home](screenshots/home.png) | ![Services](screenshots/services.png) |
| Service details | Enquiry form (validation) |
| ![Details](screenshots/service-details.png) | ![Enquiry](screenshots/enquiry-errors.png) |
| Gallery lightbox | Mobile view |
| ![Gallery](screenshots/gallery.png) | ![Mobile](screenshots/mobile.png) |

## Notes

- Backend integration is not included. Data is stored in LocalStorage for demonstration.
- Air Ambulance is an enquiry interface only, not an emergency dispatch system.
- Images are from free stock libraries. YOUR: add photo credits here.

## Author

Manish S Nandi