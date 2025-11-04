import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Building, Search } from 'lucide-react';

const Home = () => {
  const [location, setLocation] = useState('');
  const [type, setType] = useState('all');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const queryParams = new URLSearchParams({ location, type }).toString();
    navigate(`/properties?${queryParams}`);
  };

  const colors = {
    charcoalDarkest: '#1f2937',
    charcoalDark: '#374151',
    charcoalMedium: '#6b7280',
    charcoalLight: '#e5e7eb',
    charcoalLightest: '#f9fafb',
    mintDark: '#047857',
    mintMedium: '#059669',
    mintLight: 'rgba(167, 243, 208, 0.5)',
    white: '#ffffff',
  };

  return (
    <>
      <style>{`
        /* === Global Home Section === */
        .home-hero {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100vh; /* full viewport height */
          width: 100vw; /* full viewport width */
          background-color: ${colors.charcoalLightest};
          padding: 5vh 3vw; /* responsive padding */
          text-align: center;
          box-sizing: border-box;
          overflow-x: hidden;
        }

        /* === Content Container === */
        .home-hero__content {
          width: 100%;
          max-width: 80vw; /* scales with screen */
        }

        /* === Title === */
        .home-hero__title {
          font-size: clamp(2rem, 5vw, 3.5rem); /* scales smoothly */
          font-weight: 700;
          color: ${colors.charcoalDarkest};
          margin-bottom: 2vh;
        }

        /* === Subtitle === */
        .home-hero__subtitle {
          font-size: clamp(1rem, 2vw, 1.25rem);
          color: ${colors.charcoalDark};
          margin-bottom: 4vh;
          max-width: 70vw;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.6;
        }

        /* === Form Container === */
        .home-hero__form {
          display: flex;
          flex-direction: column;
          gap: 2vh;
          background-color: ${colors.white};
          padding: 2vh 2vw;
          border-radius: 1rem;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
          border: 1px solid ${colors.charcoalLight};
          width: min(90vw, 60rem); /* responsive max width */
          margin: 0 auto;
        }

        .home-hero__input-wrapper,
        .home-hero__select-wrapper {
          position: relative;
          flex: 1;
        }

        .home-hero__icon {
          position: absolute;
          top: 50%;
          left: 1rem;
          transform: translateY(-50%);
          color: ${colors.charcoalMedium};
          pointer-events: none;
        }

        .home-hero__input,
        .home-hero__select {
          width: 100%;
          padding: 1rem 1rem 1rem 3rem;
          border: 1px solid ${colors.charcoalLight};
          border-radius: 0.75rem;
          font-size: clamp(0.9rem, 1.2vw, 1rem);
          color: ${colors.charcoalDarkest};
          background-color: ${colors.white};
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .home-hero__input::placeholder {
          color: ${colors.charcoalMedium};
        }

        .home-hero__input:focus,
        .home-hero__select:focus {
          outline: none;
          border-color: ${colors.mintMedium};
          box-shadow: 0 0 0 4px ${colors.mintLight};
        }

        /* Custom select dropdown arrow */
        .home-hero__select {
          appearance: none;
          -webkit-appearance: none;
          -moz-appearance: none;
          background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20" stroke-width="2" stroke="${encodeURIComponent(colors.charcoalMedium)}"><path stroke-linecap="round" stroke-linejoin="round" d="M6 8l4 4 4-4"/></svg>');
          background-repeat: no-repeat;
          background-position: right 1rem center;
          background-size: 1.25em 1.25em;
          padding-right: 2.5rem;
        }

        /* === Button === */
        .home-hero__button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          padding: 1rem 2rem;
          background-color: ${colors.mintMedium};
          color: ${colors.white};
          border: none;
          border-radius: 0.75rem;
          font-weight: 600;
          font-size: clamp(0.95rem, 1.3vw, 1.1rem);
          cursor: pointer;
          transition: background-color 0.2s, box-shadow 0.2s;
        }

        .home-hero__button:hover {
          background-color: ${colors.mintDark};
          box-shadow: 0 4px 15px rgba(5, 150, 105, 0.3);
        }

        .home-hero__button:focus {
          outline: none;
          box-shadow: 0 0 0 4px ${colors.mintLight};
        }

        /* === Desktop layout === */
        @media (min-width: 768px) {
          .home-hero__form {
            flex-direction: row;
            align-items: center;
            justify-content: center;
          }

          .home-hero__input-wrapper {
            flex: 2;
          }

          .home-hero__select-wrapper {
            flex: 1;
            min-width: 12rem;
          }

          .home-hero__button {
            flex-shrink: 0;
          }
        }
      `}</style>

      <div className="home-hero">
        <div className="home-hero__content">
          <h1 className="home-hero__title">Find Your Dream Home</h1>
          <p className="home-hero__subtitle">
            Search from thousands of listings for sale or rent
          </p>

          <form onSubmit={handleSearch} className="home-hero__form">
            <div className="home-hero__input-wrapper">
              <MapPin className="home-hero__icon" size={20} />
              <input
                type="text"
                id="location"
                className="home-hero__input"
                placeholder="Enter city, state, or zip code"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <div className="home-hero__select-wrapper">
              <Building className="home-hero__icon" size={20} />
              <select
                id="type"
                className="home-hero__select"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="apartment">Apartment</option>
                <option value="house">House</option>
                <option value="villa">Villa</option>
                <option value="plot">Plot</option>
              </select>
            </div>

            <button type="submit" className="home-hero__button">
              <Search size={20} />
              <span>Search</span>
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Home;
