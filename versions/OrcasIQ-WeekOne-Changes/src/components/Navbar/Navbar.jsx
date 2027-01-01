import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../../assets/Logo.jpeg";
import { FaSearch, FaBars, FaTimes } from "react-icons/fa";
import "./navbar.css";

const Navbar = () => {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isMenuVisible, setIsMenuVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [navLoaded, setNavLoaded] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    setNavLoaded(true);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const items = [
    { label: "Courses", link: "#courses" },
    { label: "Modules", link: "#modules" },
    { label: "Services", link: "#services" },
    { label: "Events", link: "#events" },
  ];

  // === KEYWORD MAPPING (User-friendly search) ===
  const courseKeywords = {
    "data-science": [
      "ds",
      "data science",
      "science",
      "ai",
      "ml",
      "machine learning",
      "artificial intelligence",
      "statistics",
    ],
    "data-analytics": [
      "analytics",
      "da",
      "data analytics",
      "business analytics",
      "analysis",
      "reporting",
      "bi",
      "power bi",
    ],
    fullstack: [
      "fullstack",
      "fs",
      "developer",
      "frontend",
      "backend",
      "react",
      "spring boot",
      "node",
      "mern",
      "mean",
    ],
    devops: [
      "devops",
      "cloud",
      "aws",
      "azure",
      "docker",
      "kubernetes",
      "ci",
      "cd",
      "jenkins",
      "gitops",
    ],
    "digital-marketing": [
      "digital marketing",
      "dm",
      "seo",
      "sem",
      "ads",
      "facebook ads",
      "google ads",
      "social media",
      "marketing",
    ],
  };

  const moduleKeywords = {
    java: ["java", "core java", "advanced java", "spring", "spring boot"],
    excel: ["excel", "ms excel", "spreadsheet", "formulas", "charts"],
    sql: ["sql", "database", "queries", "mysql", "postgres", "db"],
    python: ["python", "py", "django", "flask"],
    html: ["html", "markup", "tags", "web page"],
    css: ["css", "styles", "styling", "design"],
  };

  // === SEARCH HANDLER ===
  const handleSearch = () => {
    const keyword = searchInput.trim().toLowerCase();

    // Check Courses
    for (const [course, keywords] of Object.entries(courseKeywords)) {
      if (keywords.some((kw) => keyword.includes(kw))) {
        navigate(`/${course}`);
        return;
      }
    }

    // Check Modules
    for (const [module, keywords] of Object.entries(moduleKeywords)) {
      if (keywords.some((kw) => keyword.includes(kw))) {
        navigate("/");
        setTimeout(() => {
          const target = document.querySelector("#modules");
          if (target) target.scrollIntoView({ behavior: "smooth" });
        }, 200);
        return;
      }
    }

    // Default → Scroll to Courses
    navigate("/");
    setTimeout(() => {
      const target = document.querySelector("#courses");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }, 200);
  };

  const handleEnterKey = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  const openMenu = () => {
    setIsMenuVisible(true);
    setIsClosing(false);
  };

  const closeMenu = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsMenuVisible(false);
      setIsClosing(false);
    }, 400);
  };

  const scrollToSection = (link) => {
    navigate("/");
    setTimeout(() => {
      const target = document.querySelector(link);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <>
      <nav
        className={`navbar fixed top-0 w-full z-50 transition-all duration-300
          ${hasScrolled ? "shadow-navbar" : ""}
          ${navLoaded ? "animate-slide-down" : ""}
        `}
      >
        <div className="max-w-[100%] mx-auto flex justify-between items-center h-[70px] px-[5%]">
          <div className="flex items-center gap-8">
            <img
              src={Logo}
              alt="Logo"
              className="h-10 cursor-pointer"
              onClick={() => navigate("/")}
            />
            <ul className="hidden md:flex gap-6">
              {items.map((item, index) => (
                <li
                  key={index}
                  className="nav-link cursor-pointer"
                  onClick={() => scrollToSection(item.link)}
                >
                  {item.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search here..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyDown={handleEnterKey}
              />
              <FaSearch className="icon" onClick={handleSearch} />
            </div>
            <a href="#contact">
              <button className="contact-btn">Contact Us</button>
            </a>
          </div>

          <div className="md:hidden">
            <FaBars size={24} onClick={openMenu} />
          </div>
        </div>
      </nav>

      {isMenuVisible && (
        <div
          className={`mobile-menu fixed top-0 right-0 w-[85%] h-full bg-white shadow-lg z-50 p-6 
            ${isClosing ? "animate-slide-out-right" : "animate-slide-in-right"} 
            md:animate-slide-down md:w-full md:h-auto md:left-0 md:right-0`}
        >
          <div className="flex justify-end mb-6">
            <FaTimes size={24} onClick={closeMenu} />
          </div>

          <div className="search-box mb-4">
            <input
              type="text"
              placeholder="Search..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={handleEnterKey}
            />
            <FaSearch className="icon" onClick={handleSearch} />
          </div>

          <ul className="flex flex-col gap-4">
            {items.map((item, idx) => (
              <li
                key={idx}
                className="text-lg cursor-pointer"
                onClick={() => {
                  closeMenu();
                  scrollToSection(item.link);
                }}
              >
                {item.label}
              </li>
            ))}
            <a href="#contact" onClick={closeMenu}>
              <button className="contact-btn mt-4 w-full">Contact Us</button>
            </a>
          </ul>
        </div>
      )}
    </>
  );
};

export default Navbar;
