Newly Created Files

I just created a simple form for add movie in home page.

File 1: The Custom Query Hook
File Path: src/hooks/useFetchData.js
Implementation Details: Uses React's useState and useEffect to manage data, loading, and error states. It imports the project's custom movieApi Axios instance so that the logged-in user's JWT authorization headers are automatically attached to the request metadata.
File 2: The Redux Submission Slice
File Path: src/slices/addMovieSlice.js
Implementation Details: Exposes an asynchronous thunk action named addMovie that transmits form payloads to the backend /movies/add route. It implements extraReducers to cleanly transition global lifecycle states (pending, fulfilled, and rejected).
2. Integrated Modifications to Existing Files
File 3: Central Store Registry Changes
File Path: src/store/store.js
Change Made: Imported the new addMovieReducer from your submission slice and registered it directly into the application's root configure tree.
