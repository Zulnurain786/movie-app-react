import React, { useEffect, useState } from 'react'
import { movieApi } from '../constants/axios'
import { movieRequests } from '../constants/requests'
import movieTrailer from 'movie-trailer'
import '../styles/Banner.css'
import YouTube from 'react-youtube'

const opts = {
  height: "400",
  width: "100%",
  playerVars: {
    autoplay: 1
  }
}

const Banner = ({ selectedMovie }) => {
  const [movie, setMovie] = useState(null) // 1. Start as null to easily check if data is loading
  const [trailerUrl, setTrailerUrl] = useState("")
  const [loading, setLoading] = useState(true) // 2. Add a loading state tracker

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const request = await movieApi.get(movieRequests.fetchNetflixOriginals)
        setMovie(
          request.data.movies[
            Math.floor(Math.random() * request.data.movies.length)
          ]
        )
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false) // Stop loading whether it succeeds or fails
      }
    }

    // If a movie was passed down as a prop, use it directly instead of fetching
    if (selectedMovie) {
      setMovie(selectedMovie)
      setLoading(false)
    } else {
      fetchData()
    }

  }, [selectedMovie])

  const truncate = (str, limit) => {
    return str?.length > limit ? str.substr(0, limit - 1) + "..." : str;
  }

  const handlePlayClick = (event) => {
    event.preventDefault()

    if (trailerUrl) {
      setTrailerUrl("")
    } else {
      movieTrailer(movie?.title || "").then((url) => {
        console.log(url, movie?.title)
        const urlParams = new URLSearchParams(new URL(url).search)
        setTrailerUrl(urlParams.get("v"))
      }).catch((error) => console.log(error))
    }
  }

  // ====================================================================
  // 3. THE MATCHING HERO BANNER SKELETON HTML STRUCTURE
  // ====================================================================
  if (loading || !movie) {
    return (
      <header className="banner skeleton-box" style={{ height: "450px" }}>
        {/* We reuse your exact .banner_contents class for perfect layout matching */}
        <div className="banner_contents" style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          
          {/* Shimmer Placeholder for banner_title */}
          <div className="skeleton-box" style={{ width: "40%", height: "45px", marginBottom: "20px", borderRadius: "6px" }} />
          
          {/* Shimmer Placeholders for banner_buttons */}
          <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "20px" }}>
            <div className="skeleton-box" style={{ width: "80px", height: "35px", borderRadius: "4px" }} />
            <div className="skeleton-box" style={{ width: "80px", height: "35px", borderRadius: "4px" }} />
            {/* Shimmer Placeholder for banner_release_date */}
            <div className="skeleton-box" style={{ width: "90px", height: "20px", marginLeft: "10px", borderRadius: "4px" }} />
          </div>
          
          {/* Shimmer Placeholders for banner_description paragraph lines */}
          <div className="skeleton-box" style={{ width: "100%", height: "100px", marginBottom: "8px", borderRadius: "4px" }} />
          <div className="skeleton-box" style={{ width: "100%", height: "100px", marginBottom: "8px", borderRadius: "4px" }} />
          <div className="skeleton-box" style={{ width: "100%", height: "100px", borderRadius: "4px" }} />
        </div>
      </header>
    )
  }

  // ====================================================================
  // 4. REAL RENDER (Runs automatically once loading is false)
  // ====================================================================
  return (
    <div>
      <header
        className="banner"
        style={{
          backgroundImage: `url("${movie.backdrop_poster}")`,
          backgroundSize: "cover",
          backgroundPosition: "center center",
        }}
      >
        <div className="banner_contents">
          <h1 className="banner_title">{movie.title}</h1>
          <div className="banner_buttons">
            <button
              className="banner_button"
              onClick={(event) => handlePlayClick(event)}
            >
              Play
            </button>
            <button className="banner_button">My List</button>
            <span className="banner_release_date">
              {movie.release_date
                ? new Date(movie?.release_date).toISOString().split("T")[0]
                : ""}
            </span>
            <p className="banner_description">
              {truncate(movie.overview, 150)}
            </p>
          </div>
        </div>
      </header>
      {trailerUrl && (
        <YouTube
          videoId={trailerUrl}
          opts={opts}
        />
      )}
    </div>
  )
}

export default Banner