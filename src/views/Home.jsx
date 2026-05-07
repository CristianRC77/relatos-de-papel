import React from 'react'
import '../styles/global.css';
import Navbar from '../components/Navbar';
import BookCard from '../components/BookCard';
import libros from '../data/booksMock';

function Home() {
  return (
    <>
        <Navbar />
        <main className='home'>
            <section className='featured-books'>
                <h2 className='h2'>Libros Destacados</h2>
                <p>Explora nuestra colección de libros más destacados, descubre nuevas historias y autores fascinantes, y sumérgete en el placer de la lectura en cada página.</p>
                
                {/* Grid de libros */}
                <div className='books-grid'>
                  {libros.map((book) => (
                    <BookCard key={book.id} book={book} />
                  ))}
                </div>
            </section>
        </main> 
    </>
  )
}

export default Home