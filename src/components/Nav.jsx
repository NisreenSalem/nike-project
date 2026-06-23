import { useState, useEffect } from "react";
import { headerLogo } from "../assets/images";
import { hamburger, close } from "../assets/icons";
import { navLinks } from "../constants";

const Nav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 px-4 sm:px-6 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-lg py-2" : "bg-transparent py-4"
      }`}
    >
      <nav className="max-container flex items-center justify-between">
        
        {/* Logo */}
        <a href="/" className="flex-shrink-0">
          <img
            src={headerLogo}
            alt="Nike Logo"
            width={130}
            height={29}
            className="w-[100px] sm:w-[130px]"
          />
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8 lg:gap-12">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="font-montserrat text-sm lg:text-base text-slate-700 hover:text-coral-red transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <button className="bg-coral-red text-white px-5 py-2 rounded-full text-sm font-medium hover:shadow-lg transition-all">
              Shop Now
            </button>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <img
            src={isMenuOpen ? close : hamburger}
            alt="Menu"
            width={24}
            height={24}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-xl mt-2 p-4 rounded-2xl mx-4">
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-3 font-montserrat text-slate-700 hover:bg-slate-50 rounded-xl transition"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <button className="w-full bg-coral-red text-white px-6 py-3 rounded-xl font-medium">
                Shop Now
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Nav;