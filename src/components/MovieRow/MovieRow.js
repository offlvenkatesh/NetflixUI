"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import styles from "./MovieRow.module.css";

const MovieRow = ({ title, movies }) => {
  const [myList, setMyList] = useState([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedList = JSON.parse(localStorage.getItem("myList") || "[]");
      setMyList(savedList);
    }
  }, []);

  const toggleMyList = (movie) => {
    if (typeof window !== "undefined") {
      const currentList = JSON.parse(localStorage.getItem("myList") || "[]");
      const isAlreadyInList = currentList.find((item) => item.id === movie.id);

      let newList;
      if (isAlreadyInList) {
        newList = currentList.filter((item) => item.id !== movie.id);
      } else {
        newList = [...currentList, movie];
      }
      
      localStorage.setItem("myList", JSON.stringify(newList));
      setMyList(newList);
    }
  };

  const isInList = (movieId) => {
    return myList.some((item) => item.id === movieId);
  };

  return (
    <div className={styles.movieRow}>
      <h2 className={styles.rowTitle}>{title}</h2>
      <div className={styles.rowPosters}>
        {movies.map((movie) => {
          const inList = isInList(movie.id);
          return (
            <div key={movie.id} className={styles.posterWrapper}>
              <Image
                src={movie.poster}
                alt={movie.title}
                width={300}
                height={169}
                unoptimized
                className={styles.poster}
              />
              <div className={styles.metadata}>
                <div className={styles.metaIcons}>
                  <div className={styles.icon}>▶</div>
                  <div 
                    className={styles.icon} 
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleMyList(movie);
                    }}
                    title={inList ? "Remove from My List" : "Add to My List"}
                  >
                    {inList ? "✕" : "✚"}
                  </div>
                  <div className={styles.icon}>👍</div>
                </div>
                <div className={styles.metaInfo}>
                  <span>{movie.match}</span>
                  <span className={styles.metaRating}>{movie.rating}</span>
                  <span>{movie.duration}</span>
                </div>
                <div style={{ marginTop: '8px', fontSize: '0.7vw', color: '#fff' }}>
                  {movie.title}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MovieRow;
