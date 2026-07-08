import type { Movie } from "../types";

interface MovieCardProps {
  movie: Movie;
}

const handleImageError = (
  event: React.SyntheticEvent<HTMLImageElement, Event>,
) => {
  event.currentTarget.src = "https://placehold.co/500x750?text=No+Image";
};
export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <>
      <h2>{movie.title}</h2>
      <img
        src={
          movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : ""
        }
        alt={movie.title}
        onError={handleImageError}
      ></img>
    </>
  );
}
