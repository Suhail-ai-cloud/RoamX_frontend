export default function DetailsTab({ pkg }) {
  return (
    <div>
      <p>{pkg.description}</p>
      <p>Location: {pkg.location}</p>
      <p>Price per Person: ₹{pkg.price_per_person}</p>
      <p>Price per Family: ₹{pkg.price_per_family}</p>
    </div>
  );
}
