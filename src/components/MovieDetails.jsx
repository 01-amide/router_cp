import { useParams, Link } from "react-router-dom";

function MovieDetails({ movies }) {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) return <p>Movie not found!</p>;

  return (
    <div className="p-6 text-center">
      <h1 className="text-3xl font-bold">{movie.title}</h1>
      <p className="mt-2 text-black-300">{movie.description}</p>
      <div className="mt-4 flex justify-center">
        <iframe
          width="560"
          height="315"
          src={movie.trailerUrl}
          title={movie.title}
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>
      <Link to="/" className="inline-block mt-6 px-4 py-2 bg-yellow-400 rounded-lg text-gray-900 font-bold">
        ⬅ Back to Home
      </Link>
    </div>
  );
}

export default MovieDetails;
