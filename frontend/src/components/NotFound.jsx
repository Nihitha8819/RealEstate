import React from "react";
import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";

const NotFound = () => {
  // Consistent Mint & Charcoal theme palette
  const colors = {
    charcoalDarkest: "#1f2937",
    charcoalDark: "#374151",
    charcoalMedium: "#6b7280",
    charcoalLightest: "#f9fafb",
    mintDark: "#047857",
    mintMedium: "#059669",
    mintLight: "rgba(167, 243, 208, 0.5)",
    white: "#ffffff",
  };

  return (
    <>
      <style>{`
        /* === Full Page Layout === */
        .not-found-page {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          background: linear-gradient(
            135deg,
            ${colors.charcoalLightest} 0%,
            ${colors.mintLight} 100%
          );
          text-align: center;
          padding: 2rem;
          box-sizing: border-box;
        }

        .not-found-container {
          background-color: ${colors.white};
          border-radius: 1rem;
          padding: 3rem 2rem;
          max-width: 600px;
          width: 100%;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          animation: fadeInUp 0.8s ease-out;
        }

        .not-found-container:hover {
          transform: translateY(-4px);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.12);
        }

        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* === Icon === */
        .not-found-icon {
          width: 5rem;
          height: 5rem;
          color: ${colors.mintMedium};
          margin-bottom: 1.5rem;
          animation: pulse 2s infinite ease-in-out;
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.85;
          }
        }

        /* === Text Styling === */
        .not-found-title {
          font-size: clamp(3rem, 6vw, 4rem);
          font-weight: 800;
          color: ${colors.charcoalDarkest};
          margin-bottom: 0.5rem;
        }

        .not-found-subtitle {
          font-size: clamp(1.25rem, 3vw, 1.75rem);
          font-weight: 600;
          color: ${colors.charcoalDark};
          margin-bottom: 1rem;
        }

        .not-found-text {
          color: ${colors.charcoalMedium};
          font-size: 1rem;
          margin-bottom: 2rem;
          line-height: 1.6;
        }

        /* === Button === */
        .not-found-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          padding: 0.85rem 1.75rem;
          background-color: ${colors.mintMedium};
          color: ${colors.white};
          border-radius: 0.6rem;
          font-size: 1rem;
          font-weight: 600;
          text-decoration: none;
          border: none;
          cursor: pointer;
          transition: background-color 0.2s ease, box-shadow 0.2s ease;
        }

        .not-found-button:hover {
          background-color: ${colors.mintDark};
          box-shadow: 0 6px 16px rgba(5, 150, 105, 0.3);
        }

        /* === Responsive Adjustments === */
        @media (max-width: 480px) {
          .not-found-container {
            padding: 2rem 1.5rem;
          }
          .not-found-icon {
            width: 4rem;
            height: 4rem;
          }
        }
      `}</style>

      <div className="not-found-page">
        <div className="not-found-container">
          <AlertTriangle className="not-found-icon" />
          <h1 className="not-found-title">404</h1>
          <h2 className="not-found-subtitle">Page Not Found</h2>
          <p className="not-found-text">
            Oops! The page you’re looking for doesn’t exist or has been moved.
            <br />
            Please check the URL or go back to the homepage.
          </p>
          <Link to="/" className="not-found-button">
            Go Back Home
          </Link>
        </div>
      </div>
    </>
  );
};

export default NotFound;
