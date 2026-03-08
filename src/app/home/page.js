"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar/Navbar";
import MovieRow from "@/components/MovieRow/MovieRow";
import Hero from "@/components/Hero/Hero";
import styles from "./home.module.css";

import { ALL_MOVIES, shuffleArray } from "@/data/movies";

export default function HomePage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState(null);

  const [shuffledRows, setShuffledRows] = useState({
    trending: [],
    popular: [],
    picks: []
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
      trending: shuffleArray(ALL_MOVIES).slice(0, 10),
      popular: shuffleArray(ALL_MOVIES).slice(0, 10),
      picks: shuffleArray(ALL_MOVIES).slice(0, 10)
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
      <Navbar active="home" />

      <Hero 
        title={<>BOYFRIEND <br /> ON DEMAND</>}
        description="Seo Mi-rae is worn out by work. Love? It's the last thing on her mind. But a virtual dating service sparks feelings-- and maybe a real shot at romance."
        backgroundImage="/New&Popbg/AAAABWPhjklnGoLsC6ZHFgVIqVQRu2sz8-KJdhMc795oBYyKevgB-570nO9gFZxMIQFiqZSsXN7CWqjh_h8lcvl-vtk4VPa4DFeITVlR.webp"
        rating="12+"
      />

      <div className={styles.rowsContainer}>
        <MovieRow title="Trending Now" movies={shuffledRows.trending} />
        <MovieRow title="Popular on Netflix" movies={shuffledRows.popular} />
        <MovieRow title="Top Picks for You" movies={shuffledRows.picks} />
      </div>
    </div>
  );
}
