"use client";
import "./style.scss";
import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";
import logo from "./tipmelogo 3.png";
import Image from "next/image";

const Header = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollPos, setLastScrollPos] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenModalDropdown, setIsOpenModalDropdown] = useState(false);

  const toggleDropdownModal = () => {
    setIsOpen(!isOpen);
  };

  const closeMenuModal = () => {
    setIsOpen(false);
    setMenuOpen(false);
  };

  const handleMouseEnter = () => {
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;

      if (currentScrollPos > lastScrollPos && currentScrollPos > 50) {
        setMenuOpen(false);
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollPos(currentScrollPos);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollPos]);

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const toggleMenu = () => {
    setMenuOpen((prevState) => !prevState);
  };
  const closeMenu = () => {
    setMenuOpen(false);
  };
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        closeMenu();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <div
        className="header"
        style={{
          top: isVisible ? 0 : "-100px",
          transition: "top 0.3s ease-in-out",
        }}
      >
        <div className="logo">
          <Link href="/">
            <Image src={logo} alt="logo" width={50} height={50} />
          </Link>
        </div>
        <div className="navbar">
          <div
            className="dropdown"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{ position: "relative", display: "inline-block" }}
          >
            <a href="#" style={{ textDecoration: "none" }}>
              Вакансии
            </a>

            {isOpen && (
              <div
                className="dropdown-content"
                style={{
                  position: "absolute",
                  backgroundColor: "#e1e1e1",
                  minWidth: "250px",
                  boxShadow: "0px 8px 16px 0px rgba(0,0,0,0.2)",
                  marginLeft: "-55px",
                  zIndex: 1,
                  borderRadius: "10px",
                }}
              >
                <Link
                  href="/model"
                  style={{
                    display: "block",
                    padding: "6px 12px",
                    textDecoration: "none",
                    color: "black",
                  }}
                >
                  Модель
                </Link>
                <Link
                  href="/skaut"
                  style={{
                    display: "block",
                    padding: "6px 12px",
                    textDecoration: "none",
                    color: "black",
                  }}
                >
                  Скаут
                </Link>
                <Link
                  href="/sexter"
                  style={{
                    display: "block",
                    padding: "6px 12px",
                    textDecoration: "none",
                    color: "black",
                  }}
                >
                  Секстер
                </Link>
                <Link
                  href="/admin"
                  style={{
                    display: "block",
                    padding: "6px 12px",
                    textDecoration: "none",
                    color: "black",
                  }}
                >
                  Администратор
                </Link>
              </div>
            )}
          </div>
          <Link href="/city">Города</Link>
          <Link href="/sochi">Сочи</Link>
          <Link href="/blog">Блог</Link>
          <Link href="/studio-life">Жизнь студии</Link>
          <Link href="/contacts">Контакты</Link>
        </div>
        <div className="contacts">
          <a href="tel:+79951621740" style={{ color: "black" }}>
            +7 (995) 162-17-40
          </a>
          <div className="social">
            <Link href="https://t.me/tipmestudio">
              <svg
                width="40"
                height="40"
                viewBox="0 0 60 60"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M30 0C13.44 0 0 13.44 0 30C0 46.56 13.44 60 30 60C46.56 60 60 46.56 60 30C60 13.44 46.56 0 30 0ZM43.92 20.4C43.47 25.14 41.52 36.66 40.53 41.97C40.11 44.22 39.27 44.97 38.49 45.06C36.75 45.21 35.43 43.92 33.75 42.81C31.11 41.07 29.61 39.99 27.06 38.31C24.09 36.36 26.01 35.28 27.72 33.54C28.17 33.09 35.85 26.1 36 25.47C36.0208 25.3746 36.0181 25.2755 35.9919 25.1814C35.9658 25.0873 35.9171 25.001 35.85 24.93C35.67 24.78 35.43 24.84 35.22 24.87C34.95 24.93 30.75 27.72 22.56 33.24C21.36 34.05 20.28 34.47 19.32 34.44C18.24 34.41 16.2 33.84 14.67 33.33C12.78 32.73 11.31 32.4 11.43 31.35C11.49 30.81 12.24 30.27 13.65 29.7C22.41 25.89 28.23 23.37 31.14 22.17C39.48 18.69 41.19 18.09 42.33 18.09C42.57 18.09 43.14 18.15 43.5 18.45C43.8 18.69 43.89 19.02 43.92 19.26C43.89 19.44 43.95 19.98 43.92 20.4Z"
                  fill="#1E1E1E"
                />
              </svg>
            </Link>
            <Link href="https://api.whatsapp.com/send/?phone=79951621740">
              <svg
                width="40"
                height="40"
                viewBox="0 0 60 60"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M30.003 0C46.572 0 60.003 13.431 60.003 30C60.003 46.569 46.572 60 30.003 60C24.7012 60.0091 19.4927 58.606 14.913 55.935L0.0149761 60L4.07098 45.096C1.39785 40.5148 -0.00631519 35.3041 0.00297549 30C0.00297549 13.431 13.434 0 30.003 0ZM19.779 15.9L19.179 15.924C18.791 15.9507 18.412 16.0526 18.063 16.224C17.7377 16.4085 17.4407 16.6389 17.181 16.908C16.821 17.247 16.617 17.541 16.398 17.826C15.2883 19.2687 14.6909 21.0399 14.7 22.86C14.706 24.33 15.09 25.761 15.69 27.099C16.917 29.805 18.936 32.67 21.6 35.325C22.242 35.964 22.872 36.606 23.55 37.203C26.8603 40.1172 30.8048 42.2189 35.07 43.341L36.774 43.602C37.329 43.632 37.884 43.59 38.442 43.563C39.3155 43.5169 40.1685 43.2804 40.941 42.87C41.3335 42.667 41.7169 42.4468 42.09 42.21C42.09 42.21 42.217 42.124 42.465 41.94C42.87 41.64 43.119 41.427 43.455 41.076C43.707 40.816 43.917 40.514 44.085 40.17C44.319 39.681 44.553 38.748 44.649 37.971C44.721 37.377 44.7 37.053 44.691 36.852C44.679 36.531 44.412 36.198 44.121 36.057L42.375 35.274C42.375 35.274 39.765 34.137 38.169 33.411C38.0019 33.3383 37.823 33.2966 37.641 33.288C37.4357 33.2665 37.2282 33.2894 37.0325 33.3552C36.8369 33.4209 36.6576 33.5279 36.507 33.669C36.492 33.663 36.291 33.834 34.122 36.462C33.9975 36.6293 33.826 36.7557 33.6294 36.8252C33.4328 36.8946 33.2199 36.904 33.018 36.852C32.8225 36.7999 32.631 36.7337 32.445 36.654C32.073 36.498 31.944 36.438 31.689 36.33C29.9666 35.5797 28.3723 34.5644 26.964 33.321C26.586 32.991 26.235 32.631 25.875 32.283C24.6948 31.1526 23.6662 29.874 22.815 28.479L22.638 28.194C22.5128 28.0014 22.4101 27.795 22.332 27.579C22.218 27.138 22.515 26.784 22.515 26.784C22.515 26.784 23.244 25.986 23.583 25.554C23.913 25.134 24.192 24.726 24.372 24.435C24.726 23.865 24.837 23.28 24.651 22.827C23.811 20.775 22.943 18.734 22.047 16.704C21.87 16.302 21.345 16.014 20.868 15.957C20.706 15.937 20.544 15.921 20.382 15.909C19.9792 15.8859 19.5752 15.8899 19.173 15.921L19.779 15.9Z"
                  fill="#1E1E1E"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
      <header
        className="header-mobile"
        style={{
          top: isVisible ? 0 : "-100px",
          transition: "top 0.3s ease-in-out",
        }}
      >
        <div className="header__logo">
          <Link href="/" onClick={closeMenu}>
            <Image src={logo} alt="logo" width={50} height={50}></Image>
          </Link>
          <h1 className="header__title">
            TipmeStudio<br></br>Вебкам студия
          </h1>
        </div>

        <div
          className={`blank ${menuOpen ? "blankopen" : ""}`}
          style={{
            height: "25px",
            width: "25px",
            position: "absolute",
            marginLeft: "71%",
            display: menuOpen ? "block" : "none",
          }}
          onClick={closeMenu}
        ></div>
        <div className="header__hamburger" onClick={toggleMenu}>
          <span className="hamburger__line"></span>
          <span className="hamburger__line"></span>
          <span className="hamburger__line"></span>
        </div>
        <nav
          className={`header__menu ${menuOpen ? "open" : ""}`}
          style={{ transition: "top 0.3s ease-in-out" }}
          ref={menuRef}
        >
          <ul>
            <li>
              <div
                onClick={toggleDropdownModal}
                className="dropdown"
                style={{
                  cursor: "pointer",
                  color: "black",
                  fontSize: "1.3rem",
                  fontFamily: "inherit",
                  fontWeight: "600",
                }}
              >
                Вакансии
              </div>
              {isOpen && (
                <ul
                  style={{
                    listStyleType: "none",
                    paddingLeft: "20px",
                    marginRight: "10px",
                  }}
                >
                  <li>
                    <Link href="/model" onClick={closeMenuModal}>
                      Модель
                    </Link>
                  </li>
                  <li>
                    <Link href="/skaut" onClick={closeMenuModal}>
                      Скаут
                    </Link>
                  </li>
                  <li>
                    <Link href="/sexter" onClick={closeMenuModal}>
                      Секстер
                    </Link>
                  </li>
                  <li>
                    <Link href="/admin" onClick={closeMenuModal}>
                      Администратор
                    </Link>
                  </li>
                </ul>
              )}
            </li>
            <li>
              <Link href="/city" onClick={closeMenu}>
                Города
              </Link>
            </li>
            <li>
              <Link href="/sochi" onClick={closeMenu}>
                Сочи
              </Link>
            </li>
            <li>
              <Link href="/blog" onClick={closeMenu}>
                Блог
              </Link>
            </li>
            <Link href="/studio-life" onClick={closeMenu}>
              Жизнь студии
            </Link>
            <li>
              <Link href="/contacts" onClick={closeMenu}>
                Контакты
              </Link>
            </li>
          </ul>
          <div className="header__contacts">
            <div className="header__contacts-phone">
              <a href="tel:+79951621740" style={{ color: "black" }}>
                +7 (995) 162-17-40
              </a>
            </div>
            <div className="header__contacts-link">
              <Link href="https://t.me/tipmestudio">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 60 60"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M30 0C13.44 0 0 13.44 0 30C0 46.56 13.44 60 30 60C46.56 60 60 46.56 60 30C60 13.44 46.56 0 30 0ZM43.92 20.4C43.47 25.14 41.52 36.66 40.53 41.97C40.11 44.22 39.27 44.97 38.49 45.06C36.75 45.21 35.43 43.92 33.75 42.81C31.11 41.07 29.61 39.99 27.06 38.31C24.09 36.36 26.01 35.28 27.72 33.54C28.17 33.09 35.85 26.1 36 25.47C36.0208 25.3746 36.0181 25.2755 35.9919 25.1814C35.9658 25.0873 35.9171 25.001 35.85 24.93C35.67 24.78 35.43 24.84 35.22 24.87C34.95 24.93 30.75 27.72 22.56 33.24C21.36 34.05 20.28 34.47 19.32 34.44C18.24 34.41 16.2 33.84 14.67 33.33C12.78 32.73 11.31 32.4 11.43 31.35C11.49 30.81 12.24 30.27 13.65 29.7C22.41 25.89 28.23 23.37 31.14 22.17C39.48 18.69 41.19 18.09 42.33 18.09C42.57 18.09 43.14 18.15 43.5 18.45C43.8 18.69 43.89 19.02 43.92 19.26C43.89 19.44 43.95 19.98 43.92 20.4Z"
                    fill="#1E1E1E"
                  />
                </svg>
              </Link>
              <Link href="https://api.whatsapp.com/send/?phone=79951621740">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 60 60"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M30.003 0C46.572 0 60.003 13.431 60.003 30C60.003 46.569 46.572 60 30.003 60C24.7012 60.0091 19.4927 58.606 14.913 55.935L0.0149761 60L4.07098 45.096C1.39785 40.5148 -0.00631519 35.3041 0.00297549 30C0.00297549 13.431 13.434 0 30.003 0ZM19.779 15.9L19.179 15.924C18.791 15.9507 18.412 16.0526 18.063 16.224C17.7377 16.4085 17.4407 16.6389 17.181 16.908C16.821 17.247 16.617 17.541 16.398 17.826C15.2883 19.2687 14.6909 21.0399 14.7 22.86C14.706 24.33 15.09 25.761 15.69 27.099C16.917 29.805 18.936 32.67 21.6 35.325C22.242 35.964 22.872 36.606 23.55 37.203C26.8603 40.1172 30.8048 42.2189 35.07 43.341L36.774 43.602C37.329 43.632 37.884 43.59 38.442 43.563C39.3155 43.5169 40.1685 43.2804 40.941 42.87C41.3335 42.667 41.7169 42.4468 42.09 42.21C42.09 42.21 42.217 42.124 42.465 41.94C42.87 41.64 43.119 41.427 43.455 41.076C43.707 40.816 43.917 40.514 44.085 40.17C44.319 39.681 44.553 38.748 44.649 37.971C44.721 37.377 44.7 37.053 44.691 36.852C44.679 36.531 44.412 36.198 44.121 36.057L42.375 35.274C42.375 35.274 39.765 34.137 38.169 33.411C38.0019 33.3383 37.823 33.2966 37.641 33.288C37.4357 33.2665 37.2282 33.2894 37.0325 33.3552C36.8369 33.4209 36.6576 33.5279 36.507 33.669C36.492 33.663 36.291 33.834 34.122 36.462C33.9975 36.6293 33.826 36.7557 33.6294 36.8252C33.4328 36.8946 33.2199 36.904 33.018 36.852C32.8225 36.7999 32.631 36.7337 32.445 36.654C32.073 36.498 31.944 36.438 31.689 36.33C29.9666 35.5797 28.3723 34.5644 26.964 33.321C26.586 32.991 26.235 32.631 25.875 32.283C24.6948 31.1526 23.6662 29.874 22.815 28.479L22.638 28.194C22.5128 28.0014 22.4101 27.795 22.332 27.579C22.218 27.138 22.515 26.784 22.515 26.784C22.515 26.784 23.244 25.986 23.583 25.554C23.913 25.134 24.192 24.726 24.372 24.435C24.726 23.865 24.837 23.28 24.651 22.827C23.811 20.775 22.943 18.734 22.047 16.704C21.87 16.302 21.345 16.014 20.868 15.957C20.706 15.937 20.544 15.921 20.382 15.909C19.9792 15.8859 19.5752 15.8899 19.173 15.921L19.779 15.9Z"
                    fill="#1E1E1E"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Header;
