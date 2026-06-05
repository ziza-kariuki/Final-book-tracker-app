import React from "react";

function BookCard({ book }) {
    return (
        <div className="BookCard">
            <h2>{book.title}</h2>
            {book.image && <img src={book.image} alt={book.title} style={{ width: "200px", height: "250px" }}/>}

            <p><strong>Description:</strong> {book.description}</p>
            <p><strong>Author:</strong> {book.author}</p>
            <p><strong>Genre:</strong> {book.category}</p>

            <p>Status:{book.status}</p>
        </div>
    )
}

export default BookCard;