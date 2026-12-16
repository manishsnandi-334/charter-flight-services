const galleryItems = [
  { id: 1, title: "Helicopter on the helipad", category: "Helicopters", src: "/images/gallery/helicopter-1.jpg" },
  { id: 2, title: "Helicopter in flight", category: "Helicopters", src: "/images/gallery/helicopter-2.jpg" },
  { id: 3, title: "Light jet on the apron", category: "Private Jets", src: "/images/gallery/jet-1.jpg" },
  { id: 4, title: "Jet at sunset", category: "Private Jets", src: "/images/gallery/jet-2.jpg" },
  { id: 5, title: "Leather seating cabin", category: "Interiors", src: "/images/gallery/interior-1.jpg" },
  { id: 6, title: "Executive cabin", category: "Interiors", src: "/images/gallery/interior-2.jpg" },
  { id: 7, title: "Groom's helicopter entry", category: "Weddings", src: "/images/gallery/wedding-1.jpg" },
  { id: 8, title: "Wedding venue landing", category: "Weddings", src: "/images/gallery/wedding-2.jpg" },
  { id: 9, title: "Petals over the crowd", category: "Flower Showering", src: "/images/gallery/flowers-1.jpg" },
  { id: 10, title: "Temple function showering", category: "Flower Showering", src: "/images/gallery/flowers-2.jpg" },
  { id: 11, title: "Coastal joy ride", category: "Joy Rides", src: "/images/gallery/joyride-1.jpg" },
  { id: 12, title: "City skyline ride", category: "Joy Rides", src: "/images/gallery/joyride-2.jpg" },
  { id: 13, title: "Flight to the temple town", category: "Pilgrimage", src: "/images/gallery/pilgrimage-1.jpg" },
  { id: 14, title: "Family on a darshan trip", category: "Pilgrimage", src: "/images/gallery/pilgrimage-2.jpg" },
];

export const galleryCategories = ["All", ...new Set(galleryItems.map((i) => i.category))];

export default galleryItems;