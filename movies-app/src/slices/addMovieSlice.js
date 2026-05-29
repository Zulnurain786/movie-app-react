import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { movieApi } from "../constants/axios"
import { movieRequests } from "../constants/requests"

export const addMovie = createAsyncThunk(
  "addMovie/submit",
  async (movieData, { rejectWithValue }) => {
    try {
      const response = await movieApi.post(`${movieRequests.fetchAllMovies}/add`, movieData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message)
    }
  }
)

const addMovieSlice = createSlice({
  name: "addMovie",
  initialState: {
    loading: false,
    success: false,
    error: null,
  },
  reducers: {
    resetStatus: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(addMovie.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(addMovie.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to add movie";
        state.success = false;
      })
      .addCase(addMovie.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
        state.error = null;
      })
  }
})

export const { resetStatus } = addMovieSlice.actions
export default addMovieSlice.reducer