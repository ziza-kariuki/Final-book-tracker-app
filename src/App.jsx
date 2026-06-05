import { useEffect, useState } from 'react';
import BookList from './components/BookList';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Header from './components/Header';
import './App.css';

function App() {
  //A state to hold book data:
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/books")
      .then((response) =>response.json())
      .then((data) => setBooks(data))
      .catch((error) =>console.error("Error fetching books:" + error));
  }, []);

  return (
    <div className="app-container">
      <Header/>
      <Navbar />
      <main>
        <BookList books={books} />
      </main>
      <Footer />
    </div>
  );


}

export default App
