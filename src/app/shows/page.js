"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar/Navbar";
import MovieRow from "@/components/MovieRow/MovieRow";
import Hero from "@/components/Hero/Hero";
import styles from "../home/home.module.css";

import { ALL_MOVIES, shuffleArray } from "@/data/movies";

export default function ShowsPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState(null);

  const [shuffledRows, setShuffledRows] = useState({
    trending: [],
    popular: [],
    bingeworthy: []
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const savedUser = localStorage.getItem("userInfo");
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
      } catch (e) {
        console.error("Error parsing user:", e);
        router.push("/");
      }
    } else {
      router.push("/");
    }
    
    // Shuffle movies on mount
    setShuffledRows({
      trending: shuffleArray(ALL_MOVIES).slice(0, 10),
      popular: shuffleArray(ALL_MOVIES).slice(0, 10),
      bingeworthy: shuffleArray(ALL_MOVIES).slice(0, 10)
    });
  }, [mounted, router]);

  if (!mounted) {
    return (
      <div style={{ backgroundColor: "#141414", height: "100vh", width: "100vw" }} />
    );
  }

  if (!user) {
    return (
      <div style={{ backgroundColor: "#141414", height: "100vh", width: "100vw" }} />
    );
  }

  return (
    <div className={styles.container}>
      <Navbar active="shows" />

      <Hero 
        title="The Great Indian Kapil Show"
        description="Comedian Kapil Sharma hosts this laugh-out-loud variety talk show featuring celebrity guests, hilarious antics and his signature supporting cast."
        backgroundImage="/Showsbg/AAAABdwK6dA_j3upyXMk7o59IRqGBghWxU7E6fdb_a-ccPBrPc4yKMIz0yJ59wgy4klJ9a8Rl5s82-lL2Sujvm1DAnamm53B1FJo8q33.webp"
        rating="U/A 16+"
      />

      <div className={styles.rowsContainer} style={{ marginTop: '-8vw' }}>
        <MovieRow title="Trending TV Shows" movies={shuffledRows.trending} />
        <MovieRow title="Popular on Netflix" movies={shuffledRows.popular} />
        <MovieRow title="Bingeworthy TV Dramas" movies={shuffledRows.bingeworthy} />
      </div>
    </div>
  );
}
