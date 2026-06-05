import React, { useEffect, useState } from 'react';
import {Routes, Route, useNavigate} from 'react-router-dom';
import BookList from './components/BookList';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Header from './components/Header';
import './App.css';

// Quick, temporary placeholder components for Form and Details page
function AddBookPlaceholder() { return (<h2>Form to Add a New Book (Coming Soon!)</h2>);}
function BookDetailsPlaceholder() { return (<h2>Comprehensive Book Details (Coming Soon!)</h2>);}

function App() {
  //A state to hold book data:
  const [books, setBooks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:4000/books")
      .then((response) => response.json())
      .then((data) => setBooks(data))
      .catch((error) => console.error("Error fetching books:" + error));
  }, []);

   fetch("http://localhost:4000/books", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newBook)
   })
   .then((response) => response.json())
   .then

  return (
    <div className="App">
      <main>
        <Header />
        <Routes>
        /*Home Route: Displays main list of books*/
          <Route path = "/" element ={<BookList books={books} />} />
        
        /*Book Details Route: The page with a full description of the selected book */
        <Route path="/books/:id" element={<BookDetailsPlaceholder />} />

        /*Form Route: Where one can add a new book to the list */
        <Route path="/add-book" element={<AddBookPlaceholder />} />

        </Routes>
      </main>

    </div>
  );
}

export default App
