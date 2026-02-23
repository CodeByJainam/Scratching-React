export default function BookCard({ img, title, author, price }) {
  return (
    <div data-testid="book-card" className="border p-4 rounded shadow-md w-90 text-center">
      <img src={img} alt={title} className="mx-auto  h-60 w-40 object-cover" />

      <b>
        <div data-testid="book-card-title" className="font-bold">{title}</div>
      </b>

      <div data-testid="book-card-author" className="font-semibold">{author}</div>
      <div data-testid="book-card-price" className="font-semibold">Price ₹{price}</div>
    </div>
  );
}
