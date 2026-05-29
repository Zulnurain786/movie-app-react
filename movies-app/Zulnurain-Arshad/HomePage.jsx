import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Banner from '../components/Banner'
import Navbar from '../components/Navbar'
import Row from '../components/Row'
import { getMovies, getMoviesStatus, selectAllMovies } from '../slices/movieSlice'
import { movieRequests } from '../constants/requests'
import { addMovie } from '../slices/addMovieSlice'
import useFetchData from '../hooks/useFetchData'

const HomePage = () => {
  const dispatch = useDispatch()
  const status = useSelector(getMoviesStatus)
  const movies = useSelector(selectAllMovies)

  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [releaseDate, setReleaseDate] = useState('')
  const [type, setType] = useState('Trending')

  const { loading: isAdding, error: addError } = useSelector(
    (state) => state.addMovie || { loading: false, error: null }
  )

  const { data: hookData, loading: hookLoading, error: hookError } = useFetchData(
    movieRequests.fetchAllMovies
  )

  useEffect(() => {
    if (status === "idle") {
      dispatch(getMovies())
    }
  }, [status, dispatch])

  const handleAddMovieSubmit = (e) => {
    e.preventDefault()
    
    const payload = {
      title,
      author,
      release_date: releaseDate,
      type
    }

    dispatch(addMovie(payload))
      .unwrap()
      .then(() => {
        setTitle('')
        setAuthor('')
        setReleaseDate('')
        alert('Movie successfully created inside DB through Redux!')
        dispatch(getMovies()) 
      })
      .catch((err) => console.error("Redux form submission failed: ", err))
  }

  return (
    <div className='page' style={{ backgroundColor: "#111", overflow: "hidden", color: "#fff" }}>
      <Navbar />
      <Banner />

      {Object.keys(movies).map((category) => (
        <Row key={category} title={category} movies={movies[category]} />
      ))}

      <div style={{ padding: '40px', background: '#222', marginTop: '40px', borderRadius: '10px' }}>
        
        <div style={{ display: 'flex', gap: '50px', flexWrap: 'wrap' }}>
          
          <div style={{ flex: '1', minWidth: '300px' }}>
            <h3>1. Add Movie via Redux</h3>
            <form onSubmit={handleAddMovieSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '15px' }}>
              <input 
                type="text" placeholder="Movie Title" value={title} 
                onChange={(e) => setTitle(e.target.value)} required 
                style={{ padding: '8px', borderRadius: '4px', border: 'none', color: '#000' }}
              />
              <input 
                type="text" placeholder="Director / Author" value={author} 
                onChange={(e) => setAuthor(e.target.value)} required 
                style={{ padding: '8px', borderRadius: '4px', border: 'none', color: '#000' }}
              />
              <input 
                type="date" value={releaseDate} 
                onChange={(e) => setReleaseDate(e.target.value)} required 
                style={{ padding: '8px', borderRadius: '4px', border: 'none', color: '#000' }}
              />
              <select 
                value={type} onChange={(e) => setType(e.target.value)}
                style={{ padding: '8px', borderRadius: '4px', border: 'none', color: '#000' }}
              >
                <option value="Trending">Trending</option>
                <option value="Top Rated">Top Rated</option>
                <option value="Comedy">Comedy</option>
                <option value="Horror">Horror</option>
                <option value="Documentaries">Documentaries</option>
                <option value="Netflix Originals">Netflix Originals</option>
              </select>
              
              <button 
                type="submit" 
                disabled={isAdding} 
                style={{ backgroundColor: '#E50914', color: '#fff', border: 'none', padding: '10px', borderRadius: '4px', cursor: 'pointer' }}
              >
                {isAdding ? 'Adding to DB...' : 'Add Movie'}
              </button>
              
              {addError && <p style={{ color: 'red', fontSize: '14px' }}>Error: {JSON.stringify(addError)}</p>}
            </form>
          </div>

          <div style={{ flex: '1', minWidth: '300px' }}>
            <h3>2. Fetched via Custom Hook</h3>
            
            <div style={{ marginTop: '15px' }}>
              {hookLoading && <p style={{ color: '#aaa' }}>Loading custom hook pipeline data...</p>}
              {hookError && <p style={{ color: 'red' }}>Error: {hookError}</p>}
              
              <div style={{ maxHeight: '250px', overflowY: 'auto', background: '#333', padding: '15px', borderRadius: '4px' }}>
                <ul style={{ listStyleType: 'square', paddingLeft: '20px', margin: '0' }}>
                  {hookData && hookData.movies && Object.keys(hookData.movies).map((cat) => 
                    hookData.movies[cat].map((mv) => (
                      <li key={mv.movie_id} style={{ marginBottom: '8px', fontSize: '15px' }}>
                        <span style={{ color: '#E50914' }}>■</span> <strong>{mv.title}</strong> 
                        <span style={{ color: '#aaa', fontSize: '13px' }}> — Dir: {mv.author} ({cat})</span>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default HomePage