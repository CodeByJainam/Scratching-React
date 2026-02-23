import BookCard from "./BookCard";
import  fictionBooks  from "../__tests__/ficton.json";


export default function Fiction() {
  return (
    <div>
      <h2 className="font-bold text-xl mb-4 text-center">Fictional Books</h2>

      <div className="grid grid-cols-3 gap-4">
        {fictionBooks.map((book) => (
          <BookCard key={book.id} {...book} />
        ))}
      </div>
    </div>
  );
}
