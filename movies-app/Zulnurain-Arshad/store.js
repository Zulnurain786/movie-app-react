import { configureStore } from "@reduxjs/toolkit";
import movieReducer from "../slices/movieSlice";
import addMovieReducer from "../slices/addMovieSlice"; 

export const store = configureStore({
  reducer: {
    movies: movieReducer,    
    addMovie: addMovieReducer, 
  },
});