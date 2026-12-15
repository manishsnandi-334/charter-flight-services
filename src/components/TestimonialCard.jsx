export default function TestimonialCard({ testimonial }) {
  return (
    <figure className="testimonial">
      <blockquote>“{testimonial.text}”</blockquote>
      <figcaption>
        <strong>{testimonial.name}</strong>
        <span>{testimonial.place}</span>
      </figcaption>
    </figure>
  );
}