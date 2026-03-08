"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar/Navbar";
import MovieRow from "@/components/MovieRow/MovieRow";
import Hero from "@/components/Hero/Hero";
import styles from "../home/home.module.css";

import { ALL_MOVIES, shuffleArray } from "@/data/movies";

export default function MoviesPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState(null);

  const [shuffledRows, setShuffledRows] = useState({
    action: [],
    topRated: [],
    suggested: []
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

    setShuffledRows({
      action: shuffleArray(ALL_MOVIES).slice(0, 10),
      topRated: shuffleArray(ALL_MOVIES).slice(0, 10),
      suggested: shuffleArray(ALL_MOVIES).slice(0, 10)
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
      <Navbar active="movies" />

      <Hero 
        title="The Gray Man"
        description="When a shadowy CIA agent uncovers damning agency secrets, he’s hunted across the globe by a sociopathic rogue operative who’s put a bounty on his head."
        backgroundImage="/AAAABbPXSGkNDo3cQ2rBKviUt71o_aPhcLPIcfsm8c8d2E2xEiu8qcLlAkPdMGyf6qqVK7kunauLQe9n1saLPSD6fjq-YYtIuKNcMbtO.jpg"
        rating="16+"
      />

      <div className={styles.rowsContainer}>
        <MovieRow title="Action Blockbusters" movies={shuffledRows.action} />
        <MovieRow title="Top Rated Movies" movies={shuffledRows.topRated} />
        <MovieRow title="Movies You May Like" movies={shuffledRows.suggested} />
      </div>
    </div>
  );
}
