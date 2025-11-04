import React from 'react';

const Footer = () => {
  // Define our Mint & Charcoal color palette
  const colors = {
    charcoalDarkest: '#1f2937', // Replaces bg-gray-800
    charcoalMedium: '#6b7280', // Replaces text-gray-400
    charcoalLight: '#d1d5db', // Replaces text-gray-300
  };

  return (
    <>
      <style>{`
        .footer {
          background-color: ${colors.charcoalDarkest};
          color: ${colors.charcoalLight};
          margin-top: 4rem; /* 64px, from mt-16 */
        }
        .footer-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 2rem 1rem; /* py-8 and container-custom padding */
          text-align: center;
        }
        .footer-text {
          font-size: 1rem; /* Base text size */
        }
        .footer-subtext {
          font-size: 0.875rem; /* from text-sm */
          color: ${colors.charcoalMedium};
          margin-top: 0.5rem; /* from mt-2 */
        }
      `}</style>
      <footer className="footer">
        <div className="footer-container">
          <p className="footer-text">&copy; {new Date().getFullYear()} RealEstate Inc. All rights reserved.</p>
          <p className="footer-subtext">
            Your Trusted Partner in Finding the Perfect Home
          </p>
        </div>
      </footer>
    </>
  );
};

export default Footer;

