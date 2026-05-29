import { useEffect, useState, useContext } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Banner from '../components/Banner'
import Navbar from '../components/Navbar'
import Row from '../components/Row'
import { getMovies, getMoviesStatus, selectAllMovies } from '../slices/movieSlice'
import { movieRequests } from '../constants/requests'
import { addMovie } from '../slices/addMovieSlice'
import useFetchData from '../hooks/useFetchData'
import { ThemeContext } from '../context/ThemeProvider' 
import DynamicForm from '../components/DynamicForm'

// --- IMPORT YOUR SKELETON LOADER GRAPHIC ---
import SkeletonCard from '../components/SkeletonCard'

const HomePage = () => {
  const dispatch = useDispatch()
  const status = useSelector(getMoviesStatus)
  const movies = useSelector(selectAllMovies)
  const { theme, toggleTheme } = useContext(ThemeContext)
  const isDark = theme === "dark"

  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [releaseDate, setReleaseDate] = useState('')
  const [type, setType] = useState('Trending')

  // 1. Define your blueprint blueprint array contract
  const movieFormStructure = [
    { name: 'title', label: 'Movie Title', type: 'text', placeholder: 'Enter movie title...', required: true },
    { name: 'author', label: 'Director / Author', type: 'text', placeholder: 'Enter director name...', required: true },
    { name: 'overview', label: 'Movie Summary', type: 'textarea', placeholder: 'Write a brief description of the film...', required: false }
  ]
  const handleFormSubmission = (submittedData) => {
    console.log("Dynamic Form Payload Captured successfully!:", submittedData)
    
    // Example payload output structure received here:
    // { title: "Inception", author: "Christopher Nolan", overview: "A thief who steals corporate secrets..." }
    
    alert(`Submitting: ${submittedData.title} by ${submittedData.author}`)
    
    // You can safely plug this data directly into your dispatch(addMovie(submittedData)) hooks right here!
  }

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
    const payload = { title, author, release_date: releaseDate, type }
    dispatch(addMovie(payload))
      .unwrap()
      .then(() => {
        setTitle('')
        setAuthor('')
        setReleaseDate('')
        alert('Movie successfully created inside DB through Redux!')
        dispatch(getMovies()) 
      })
      .catch((err) => console.error(err))
  }

  return (
    <div className='page' style={{ 
      backgroundColor: isDark ? "#111" : "#fff", 
      color: isDark ? "#fff" : "#000",
      transition: "all 0.3s ease", 
      minHeight: "100vh"
    }}>
      <Navbar />
      
      <div style={{ padding: "20px", display: "flex", justifyContent: "flex-end", position: "relative", zIndex: 100 }}>
        <button onClick={toggleTheme} style={{ backgroundColor: isDark ? "#fff" : "#111", color: isDark ? "#111" : "#fff", border: "none", padding: "10px 20px", borderRadius: "20px", cursor: "pointer", fontWeight: "bold" }}>
          Switch to {isDark ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      <Banner />

      {/* ==================================================================== */}
      {/* CONDITIONAL LOADING LAYER SWITCH: REDUX MAIN ROWS CONTAINER          */}
      {/* ==================================================================== */}
      {status === "loading" ? (
        // Render 3 simulated row lines with 6 skeleton placeholder boxes each
        [1, 2, 3].map((rowInstance) => (
          <div key={rowInstance} style={{ padding: '20px' }}>
            <div className="skeleton-box" style={{ width: '150px', height: '24px', marginBottom: '15px' }} />
            <div style={{ display: 'flex', gap: '20px', overflowX: 'hidden' }}>
              {[1, 2, 3, 4, 5, 6].map((cardInstance) => (
                <SkeletonCard key={cardInstance} />
              ))}
            </div>
          </div>
        ))
      ) : (
        // Standard full execution once data array is loaded successfully
        Object.keys(movies).map((category) => (
          <Row key={category} title={category} movies={movies[category]} />
        ))
      )}

      {/* Assignment Section Layout Workspace */}
      <div style={{ padding: '40px', background: isDark ? '#222' : '#f0f0f0', marginTop: '40px', borderRadius: '10px', color: isDark ? '#fff' : '#000', transition: "all 0.3s ease" }}>
        <h2 style={{ color: '#E50914', marginBottom: '20px' }}>Assignment Section</h2>
        <div style={{ display: 'flex', gap: '50px', flexWrap: 'wrap' }}>
          <div style={{ flex: '1', minWidth: '300px' }}>
            <h3>1. Add Movie via Redux Toolkit</h3>
            <form onSubmit={handleAddMovieSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '15px' }}>
              <input type="text" placeholder="Movie Title" value={title} onChange={(e) => setTitle(e.target.value)} required style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', color: '#000' }}/>
              <input type="text" placeholder="Director / Author" value={author} onChange={(e) => setAuthor(e.target.value)} required style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', color: '#000' }}/>
              <input type="date" value={releaseDate} onChange={(e) => setReleaseDate(e.target.value)} required style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', color: '#000' }}/>
              <select value={type} onChange={(e) => setType(e.target.value)} style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', color: '#000' }}>
                <option value="Trending">Trending</option>
                <option value="Top Rated">Top Rated</option>
                <option value="Comedy">Comedy</option>
                <option value="Horror">Horror</option>
                <option value="Documentaries">Documentaries</option>
                <option value="Netflix Originals">Netflix Originals</option>
              </select>
              <button type="submit" disabled={isAdding} style={{ backgroundColor: '#E50914', color: '#fff', border: 'none', padding: '10px', borderRadius: '4px', cursor: 'pointer' }}>
                {isAdding ? 'Adding to DB...' : 'Add Movie'}
              </button>
              {addError && <p style={{ color: 'red', fontSize: '14px' }}>Error: {JSON.stringify(addError)}</p>}
            </form>
          </div>
          <div style={{ flex: '1', minWidth: '300px' }}>
            <h3>2. Fetched via Custom Hook</h3>
            <div style={{ marginTop: '15px' }}>
              
              {/* ==================================================================== */}
              {/* CONDITIONAL LOADING LAYER SWITCH: HOOK DATA CONTAINER               */}
              {/* ==================================================================== */}
              {hookLoading ? (
                <div style={{ display: 'flex', gap: '15px', overflowX: 'hidden', padding: '15px', background: isDark ? '#333' : '#e0e0e0', borderRadius: '4px' }}>
                  {[1, 2, 3].map((instance) => (
                    <div key={instance} className="skeleton-box" style={{ width: '100px', height: '40px' }} />
                  ))}
                </div>
              ) : hookError ? (
                <p style={{ color: 'red' }}>Error: {hookError}</p>
              ) : (
                <div style={{ maxHeight: '250px', overflowY: 'auto', background: isDark ? '#333' : '#e0e0e0', padding: '15px', borderRadius: '4px' }}>
                  <ul style={{ listStyleType: 'square', paddingLeft: '20px', margin: '0' }}>
                    {hookData && hookData.movies && Object.keys(hookData.movies).map((cat) => 
                      hookData.movies[cat].map((mv) => (
                        <li key={mv.movie_id} style={{ marginBottom: '8px', fontSize: '15px' }}>
                          <span style={{ color: '#E50914' }}>■</span> <strong>{mv.title}</strong> 
                          <span style={{ color: isDark ? '#aaa' : '#555', fontSize: '13px' }}> — Dir: {mv.author} ({cat})</span>
                        </li>
                      ))
                    )}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>


      <div style={{ padding: '40px' }}>
      <h2>Dynamic Movie Creation Workspace</h2>
      
      <div style={{ maxWidth: '400px', background: '#222', padding: '25px', borderRadius: '8px', color: '#fff' }}>
        
        {/* 3. Call your component and map the props variables cleanly */}
        <DynamicForm 
          fieldsConfig={movieFormStructure} 
          buttonText="Save Movie to DB" 
          onSubmitAction={handleFormSubmission} 
        />

      </div>
    </div>
    </div>
  )
}

export default HomePage