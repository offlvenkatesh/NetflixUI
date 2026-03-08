"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Navbar.module.css";

const Navbar = ({ active = "home" }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.navbarScrolled : ""}`}>
      <div className={styles.navLeft}>
        <Link href="/home">
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
            alt="Netflix"
            width={103}
            height={28}
            unoptimized
            className={styles.logo}
          />
        </Link>
        <ul className={styles.navLinks}>
          <li className={active === "home" ? styles.active : ""}>
            <Link href="/home">Home</Link>
          </li>
          <li className={active === "shows" ? styles.active : ""}>
            <Link href="/shows">Shows</Link>
          </li>
          <li className={active === "movies" ? styles.active : ""}>
            <Link href="/movies">Movies</Link>
          </li>
          <li className={active === "popular" ? styles.active : ""}>
            <Link href="/popular">New & Popular</Link>
          </li>
          <li className={active === "mylist" ? styles.active : ""}>
            <Link href="/mylist">My List</Link>
          </li>
        </ul>
      </div>
      <div className={styles.navRight}>
        <div className={styles.navIcon}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="white">
            <path d="M11 2a9 9 0 016.36 15.36l4.93 4.93-1.42 1.42-4.93-4.93A9 9 0 1111 2zm0 2a7 7 0 100 14 7 7 0 000-14z"/>
          </svg>
        </div>
        <div className={styles.navIcon} style={{ position: "relative" }}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="white">
            <path d="M12 2a6 6 0 016 6v5.33l1.34 2.01A1 1 0 0118.5 17h-13a1 1 0 01-.84-1.66L6 13.33V8a6 6 0 016-6zm0 18a2 2 0 01-2-2h4a2 2 0 01-2 2z"/>
          </svg>
          <span className={styles.notificationBadge}>5</span>
        </div>
        <div className={styles.profileIcon}>
          <Image
            src="/Profilelogo/netflix-profile-pictures-1000-x-1000-qo9h82134t9nv0j0.jpg"
            alt="Profile"
            width={35}
            height={35}
            className={styles.profileImg}
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
