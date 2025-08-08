'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import Image from 'next/image';
import Link from 'next/link';

export default function MovieDetail({ id }) {
  const [movieDetail, setMovieDetail] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const API_URL = `https://api.themoviedb.org/3/movie/${id}?api_key=eb7e3fd7272143562cec959061b5eb32`;

  useEffect(() => {
    const fetchMovieDetail = async () => {
      setLoading(true);
      try {
        const response = await axios.get(API_URL);
        setMovieDetail(response.data);
        setLoading(false);
      } catch {
        setError(true);
        setLoading(false);
      }
    };
    fetchMovieDetail();
  }, []);

  return (
    <div className='grid'>
      <div className='col_6 flex justify-center p-10'>
        <div className='relative w-[500px] h-[500px]'>
          <h1>{movieDetail.title}</h1>
          {movieDetail.backdrop_path && (
            <Image
              src={`https://image.tmdb.org/t/p/original/${movieDetail.backdrop_path}`}
              fill={true}
              alt={movieDetail.title}
            />
          )}
        </div>
      </div>
      
      <div className='col_6 flex flex-col justify-center p-10'>
        <h1 className='text-2xl font-bold mb-8'>{movieDetail.title}</h1>
        <p className='mb-10'>{movieDetail.overview}</p>
      
        <ul className="generos mb-10">
          {movieDetail.genres?.map((genero) => (
            <li key={genero.id}>{genero.name}</li>
          ))}
        </ul>

        <div className='flex gap-5'>
          <Link
            href='/'
          >
            Back
          </Link>
        </div>
      </div>
    </div>
  );
}