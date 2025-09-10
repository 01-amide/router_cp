import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage";
import MovieDetails from "./components/MovieDetails";
import { useState } from "react";
import moviesData from "./data/movies";


function App() {
  const [allMovies, setAllMovies] = useState(moviesData);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/movies/:id" element={ <MovieDetails movies={allMovies} /> } />
      </Routes>
    </Router>
  );
}

// Export the App component as the default export
export default App;
