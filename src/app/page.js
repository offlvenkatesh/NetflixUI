"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.css";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [language, setLanguage] = useState("English");
  const [showRecaptchaInfo, setShowRecaptchaInfo] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Please enter a valid email address or phone number.";
    }

    if (!password) {
      newErrors.password = "Your password must contain between 4 and 60 characters.";
    } else if (password.length < 4 || password.length > 60) {
      newErrors.password = "Your password must contain between 4 and 60 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    if (typeof window !== "undefined") {
      const user = { email: email.trim() };
      window.localStorage.setItem("userInfo", JSON.stringify(user));
    }

    router.push("/home");
  };

  return (
    <div className={styles.container}>
      <div className={styles.overlay} />
      
      <header className={styles.header}>
        <div className={styles.logoWrapper}>
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
            alt="Netflix"
            width={167}
            height={45}
            priority
            unoptimized
            className={styles.logo}
          />
        </div>
        <div className={styles.headerRight}>
          <div className={styles.headerLangSelector}>
            <div className={styles.headerLangIcon}>
              <svg viewBox="0 0 24 24" width="14" height="14" fill="white">
                <path d="M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z"/>
              </svg>
            </div>
            <select 
              className={styles.headerSelect} 
              value={language} 
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="English">English</option>
              <option value="Hindi">हिन्दी</option>
            </select>
          </div>
          <Link href="#" className={styles.headerLink}>
            Sign Up
          </Link>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.loginBox}>
          <h1 className={styles.title}>Sign In</h1>

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.fieldGroup}>
              <input
                type="text"
                id="email"
                placeholder=" "
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.input}
                autoComplete="email"
              />
              <label htmlFor="email" className={styles.label}>
                Email or mobile number
              </label>
              {errors.email && <p className={styles.error}>{errors.email}</p>}
            </div>

            <div className={styles.fieldGroup}>
              <input
                type="password"
                id="password"
                placeholder=" "
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={styles.input}
                autoComplete="current-password"
              />
              <label htmlFor="password" className={styles.label}>
                Password
              </label>
              {errors.password && (
                <p className={styles.error}>{errors.password}</p>
              )}
            </div>

            <button type="submit" className={styles.submitButton}>
              Sign In
            </button>

            <Link href="#" className={styles.forgotLink}>
              Forgot password?
            </Link>

            <div className={styles.formHelp}>
              <div className={styles.rememberMe}>
                <input type="checkbox" className={styles.checkbox} id="remember" defaultChecked />
                <label htmlFor="remember">Remember me</label>
              </div>
            </div>
          </form>

          <div className={styles.loginFooter}>
            <p className={styles.signupNow}>
              New to Netflix?{" "}
              <Link href="#" className={styles.signupLink}>
                Sign up now
              </Link>
              .
            </p>
          </div>
        </div>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerWrapper}>
          <p className={styles.footerTitle}>Questions? Call 000-800-919-1743 (Toll-Free)</p>
          <ul className={styles.footerLinks}>
            <li>FAQ</li>
            <li>Help Center</li>
            <li>Terms of Use</li>
            <li>Privacy</li>
            <li>Cookie Preferences</li>
            <li>Corporate Information</li>
          </ul>

          <div className={styles.langSelector}>
            <div className={styles.langIcon}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="white">
                <path d="M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z"/>
              </svg>
            </div>
            <select 
              className={styles.select} 
              value={language} 
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="English">English</option>
              <option value="Hindi">हिन्दी</option>
            </select>
          </div>

          <p className={styles.footerLocation}>Netflix India</p>

          <div className={styles.recaptcha}>
            <p className={styles.recaptchaText}>
              This page is protected by Google reCAPTCHA to ensure you're not a bot.{" "}
              {!showRecaptchaInfo && (
                <button
                  className={styles.learnMoreBtn}
                  onClick={() => setShowRecaptchaInfo(true)}
                >
                  Learn more.
                </button>
              )}
            </p>
            {showRecaptchaInfo && (
              <div className={styles.recaptchaInfo}>
                The information collected by Google reCAPTCHA is subject to the{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.blueLink}
                >
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a
                  href="https://policies.google.com/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.blueLink}
                >
                  Terms of Service
                </a>
                , and is used for providing, maintaining, and service and for <br /> general security purposes (it
                is not used for personalised advertising by Google).
              </div>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
