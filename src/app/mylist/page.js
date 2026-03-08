"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar/Navbar";
import styles from "../home/home.module.css";
import rowStyles from "@/components/MovieRow/MovieRow.module.css";

export default function MyListPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [myList, setMyList] = useState([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedUser = localStorage.getItem("userInfo");
      if (!savedUser) {
        router.push("/");
      } else {
        setUser(JSON.parse(savedUser));
      }

      const savedList = JSON.parse(localStorage.getItem("myList") || "[]");
      setMyList(savedList);
    }
  }, [router]);

  const removeFromList = (id) => {
    const newList = myList.filter((item) => item.id !== id);
    setMyList(newList);
    localStorage.setItem("myList", JSON.stringify(newList));
  };

  if (!user) return <div style={{ backgroundColor: "#141414", height: "100vh" }} />;

  return (
    <div className={styles.container}>
      <Navbar active="mylist" />

      <main style={{ padding: '100px 4% 0', minHeight: '100vh', backgroundColor: '#141414' }}>
        <h1 style={{ fontSize: '2vw', marginBottom: '4vw', color: '#fff' }}>My List</h1>
        
        {myList.length === 0 ? (
          <div style={{ color: '#808080', fontSize: '1.2vw', textAlign: 'center', marginTop: '100px' }}>
            You haven't added anything to your list yet.
            <div style={{ marginTop: '20px' }}>
              <Link href="/home" style={{ color: '#fff', textDecoration: 'underline' }}>Browse movies now</Link>
            </div>
          </div>
        ) : (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(16vw, 1fr))', 
            gap: '3vw 0.5vw',
            paddingBottom: '100px'
          }}>
            {myList.map((movie) => (
              <div key={movie.id} className={rowStyles.posterWrapper} style={{ width: '16vw' }}>
                <Image
                  src={movie.poster}
                  alt={movie.title}
                  width={250}
                  height={141}
                  unoptimized
                  className={rowStyles.poster}
                />
                <div className={rowStyles.metadata}>
                  <div className={rowStyles.metaIcons}>
                    <div className={rowStyles.icon}>▶</div>
                    <div 
                      className={rowStyles.icon} 
                      onClick={() => removeFromList(movie.id)}
                      title="Remove from My List"
                    >
                      ✕
                    </div>
                    <div className={rowStyles.icon}>👍</div>
                  </div>
                  <div className={rowStyles.metaInfo}>
                    <span>{movie.match}</span>
                    <span className={rowStyles.metaRating}>{movie.rating}</span>
                    <span>{movie.duration}</span>
                  </div>
                  <div style={{ marginTop: '8px', fontSize: '0.7vw', color: '#fff' }}>
                    {movie.title}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
