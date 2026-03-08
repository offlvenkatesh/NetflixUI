"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar/Navbar";
import MovieRow from "@/components/MovieRow/MovieRow";
import Hero from "@/components/Hero/Hero";
import styles from "../home/home.module.css";

import { ALL_MOVIES, shuffleArray } from "@/data/movies";

export default function PopularPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState(null);

  const [shuffledRows, setShuffledRows] = useState({
    new: [],
    trending: [],
    popular: []
  });

  // Separate effect for mounting
  useEffect(() => {
    setMounted(true);
  }, []);

  // Separate effect for user and data initialization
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
      new: shuffleArray(ALL_MOVIES).slice(0, 10),
      trending: shuffleArray(ALL_MOVIES).slice(0, 10),
      popular: shuffleArray(ALL_MOVIES).slice(0, 10)
    });
  }, [mounted, router]);

  // Always return a matching structure for initial hydration
  if (!mounted) {
    return (
      <div style={{ backgroundColor: "#141414", height: "100vh", width: "100vw" }} />
    );
  }

  // Once mounted, if no user, keep the black screen (redirecting)
  if (!user) {
    return (
      <div style={{ backgroundColor: "#141414", height: "100vh", width: "100vw" }} />
    );
  }

  return (
    <div className={styles.container}>
      <Navbar active="popular" />

      <Hero 
        title="War Machine"
        description="An elite special forces unit led by Alan Ritchson is deployed to neutralize a rogue autonomous weapon, only to uncover a global conspiracy that turns their mission into a fight for survival."
        backgroundImage="/Homebg/AAAABX-z8ozKj_aKirlP59kiAi7YasctCBqYf_C9tQbcjmMddpAq9DTIlJivdozGrEnl6n1unNfZ4lJsPk-vb3XtC4KviviQE4oZFCJV.webp"
        rating="18+"
      />

      <div className={styles.rowsContainer}>
        <MovieRow title="New Releases" movies={shuffledRows.new} />
        <MovieRow title="Trending Now" movies={shuffledRows.trending} />
        <MovieRow title="Most Popular" movies={shuffledRows.popular} />
      </div>
    </div>
  );
}
