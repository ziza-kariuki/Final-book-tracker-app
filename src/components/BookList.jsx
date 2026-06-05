import React from "react";
import BookCard from "./BookCard";

function BookList({books}){
return(
    <div className="BookList">
        {books.map((book) =>(
            <BookCard key={book.id} book={book}/>
        ))}
    </div>
)

}

export default BookList;