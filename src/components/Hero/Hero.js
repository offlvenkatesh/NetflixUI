"use client";

import styles from "./Hero.module.css";

const Hero = ({ title, description, backgroundImage, rating, backgroundPosition = "center" }) => {
  return (
    <header 
      className={styles.hero}
      style={{
        backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.8) 10%, rgba(0,0,0,0) 80%), url("${backgroundImage}")`,
        backgroundPosition: backgroundPosition
      }}
    >
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>{title}</h1>
        <p className={styles.heroDesc}>
          {description}
        </p>
        <div className={styles.heroBtns}>
          <button className={styles.btnPlay}><span>▶</span> Play</button>
          <button className={styles.btnInfo}><span>ⓘ</span> More Info</button>
        </div>
      </div>
      <div className={styles.heroFadeBottom} />
      <div className={styles.heroRating}>
        {rating}
      </div>
    </header>
  );
};

export default Hero;
