import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addMovie } from '../slices/addMovieSlice';

export default function AddMovieForm() {
  const dispatch = useDispatch();
  const { loading, error, success } = useSelector((state) => state.addMovie);

  // Local state inputs tracking the parameters required by your backend
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [releaseDate, setReleaseDate] = useState('');
  const [type, setType] = useState('Trending'); // Default fallback category matching your slice structure

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Constructing the body exactly how your backend code checks it: req.body
    const payload = {
      title,
      author,
      release_date: releaseDate,
      type,
    };

    dispatch(addMovie(payload))
      .unwrap()
      .then(() => {
        // Clear inputs on success
        setTitle('');
        setAuthor('');
        setReleaseDate('');
        alert('Movie added successfully!');
      })
      .catch((err) => console.error("Redux dispatch failed:", err));
  };

  return (
    <div style={{ margin: '20px 0', padding: '15px', border: '1px solid #ccc', borderRadius: '5px' }}>
      <h3>Add New Movie (Redux Toolkit Task)</h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '350px' }}>
        
        <input 
          type="text" 
          placeholder="Movie Title" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          required 
        />
        
        <input 
          type="text" 
          placeholder="Author / Director" 
          value={author} 
          onChange={(e) => setAuthor(e.target.value)} 
          required 
        />
        
        <input 
          type="date" 
          value={releaseDate} 
          onChange={(e) => setReleaseDate(e.target.value)} 
          required 
        />
        
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="Trending">Trending</option>
          <option value="Top Rated">Top Rated</option>
          <option value="Comedy">Comedy</option>
          <option value="Horror">Horror</option>
          <option value="Documentaries">Documentaries</option>
          <option value="Netflix Originals">Netflix Originals</option>
        </select>

        <button type="submit" disabled={loading}>
          {loading ? 'Adding to DB...' : 'Add Movie'}
        </button>

        {success && <p style={{ color: 'green' }}>Success! Database updated.</p>}
        {error && <p style={{ color: 'red' }}>Error: {JSON.stringify(error)}</p>}
      </form>
    </div>
  );
}