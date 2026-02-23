import BookCard from "./BookCard";

import nonFictionBooks from "../__tests__/nonFiction.json";

export default function NonFiction() {
  return (
    <div>
      <h2 className="font-bold text-xl mb-4 text-center">Non-Fiction Books</h2>

      <div className="grid grid-cols-3 gap-4 ">
        {nonFictionBooks.map((book) => (
          <BookCard key={book.id} {...book} />
        ))}
      </div>
    </div>
  );
}
