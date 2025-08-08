import Card from '@/app/components/Card';

export default function MoviesGrid({ movies, loading }) {
  return (
    <div>
      {
        <div className="grid grid-cols-6">
          {movies.map((movie) => (
          <Card key={movie.id} movie={movie} />
        ))}
        </div>
      }
    </div>
  );
}

