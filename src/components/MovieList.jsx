import { Link } from "react-router-dom";
import MovieCard from "./MovieCard";

/**
 * MovieList Component
 * Renders a responsive grid of MovieCards.
 *
 * @param {Array} movies - Array of movie objects
 */
const MovieList = ({ movies }) => {
    return (
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        {movies.map((movie, index) => (
            <Link key={index} to={`/movies/${index + 1}`}>
            <MovieCard {...movie} />
            </Link>
        ))}
        </div>
    );
};

export default MovieList;
