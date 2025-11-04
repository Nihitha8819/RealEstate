import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom"; // Added Link
import axios from "axios";
// import PropertyCard from "../common/PropertyCard.jsx"; // Removed broken import
// import Spinner from "../common/Spinner.jsx"; // Removed broken import
import { Search, SlidersHorizontal, Home, MapPin, Bath, Bed } from "lucide-react"; // Added icons for PropertyCard
import toast from "react-hot-toast";

// --- Re-integrated Spinner Component ---
const Spinner = () => (
  <div
    style={{
      border: '4px solid rgba(0, 0, 0, 0.1)',
      width: '36px',
      height: '36px',
      borderRadius: '50%',
      borderLeftColor: '#059669',
      animation: 'spin 1s ease infinite',
      margin: '20px auto',
    }}
  >
    <style>{`
      @keyframes spin {
        0% {
          transform: rotate(0deg);
        }
        100% {
          transform: rotate(360deg);
        }
      }
    `}</style>
  </div>
);

// --- Re-integrated PropertyCard Component ---
const PropertyCard = ({ property }) => {
  const colors = {
    charcoalDarkest: "#1f2937",
    charcoalDark: "#374151",
    charcoalMedium: "#6b7280",
    charcoalLight: "#e5e7eb",
    charcoalLighter: "#f3f4f6",
    mintDark: "#047857",
    mintMedium: "#059669",
    mintLight: "#d1fae5",
    white: "#ffffff",
  };

  const formatPrice = (price) => {
    if (!price) return "N/A";
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(1)}Cr`;
    if (price >= 100000) return `₹${(price / 100000).toFixed(1)}L`;
    return `₹${price.toLocaleString()}`;
  };

  return (
    // Use Link to navigate to the property detail page
    <Link to={`/properties/${property._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div style={{
        backgroundColor: colors.white,
        borderRadius: '0.75rem',
        border: `1px solid ${colors.charcoalLight}`,
        boxShadow: '0 6px 12px rgba(0, 0, 0, 0.06)',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        height: '100%', // Ensure cards are same height if in a grid
      }}>
        <img 
          src={property.images && property.images.length > 0 ? property.images[0].url : 'https://placehold.co/400x300/e2e8f0/334155?text=Property'} 
          alt={property.title} 
          style={{ width: '100%', height: '200px', objectFit: 'cover', backgroundColor: colors.charcoalLighter }}
          onError={(e) => { e.target.src = 'https://placehold.co/400x300/e2e8f0/334155?text=Property'; }}
        />
        <div style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{
              backgroundColor: property.category === 'for-sale' ? colors.mintLight : '#ffe4e6',
              color: property.category === 'for-sale' ? colors.mintDark : '#c53030',
              padding: '0.25rem 0.75rem',
              borderRadius: '999px',
              fontSize: '0.75rem',
              fontWeight: '600',
              textTransform: 'capitalize',
            }}>
              {property.category ? property.category.replace('-', ' ') : 'N/A'}
            </span>
            <div style={{
              fontSize: '1.25rem',
              fontWeight: '700',
              color: colors.mintMedium,
            }}>
              {formatPrice(property.price)}
            </div>
          </div>
          <h3 style={{
            fontSize: '1.1rem',
            fontWeight: '600',
            color: colors.charcoalDarkest,
            margin: '0.75rem 0',
            // Truncate title
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}>
            {property.title}
          </h3>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem',
            color: colors.charcoalDark,
            fontSize: '0.9rem',
            marginBottom: '1rem',
            // Truncate location
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}>
            <MapPin size={14} />
            {property.location?.city}, {property.location?.state}
          </div>
          <div style={{
            display: 'flex',
            gap: '1rem',
            borderTop: `1px solid ${colors.charcoalLighter}`,
            paddingTop: '1rem',
            fontSize: '0.85rem',
            color: colors.charcoalMedium,
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Bed size={16} /> {property.specifications?.bhk || 'N/A'}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Bath size={16} /> {property.specifications?.bathrooms || 'N/A'} Baths</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Home size={16} /> {property.specifications?.area || 'N/A'} sq.ft</span>
          </div>
        </div>
      </div>
    </Link>
  );
};


const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(true);
  const location = useLocation(); // Now using the real hook
  const navigate = useNavigate(); // Now using the real hook

  // Mint & Charcoal Palette
  const colors = {
    charcoalDarkest: "#1f2937",
    charcoalDark: "#374151",
    charcoalMedium: "#6b7280",
    charcoalLight: "#e5e7eb",
    charcoalLighter: "#f3f4f6",
    charcoalLightest: "#f9fafb",
    mintDark: "#047857",
    mintMedium: "#059669",
    mintLight: "#d1fae5",
    white: "#ffffff",
  };

  const [filters, setFilters] = useState({
    category: "all",
    type: "all",
    bhk: "all",
    furnishingStatus: "all",
    facingDirection: "all",
    minPrice: "",
    maxPrice: "",
    minArea: "",
  });

  // Load filters from URL params
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setFilters({
      category: params.get("category") || "all",
      type: params.get("type") || "all",
      bhk: params.get("bhk") || "all",
      furnishingStatus: params.get("furnishingStatus") || "all",
      facingDirection: params.get("facingDirection") || "all",
      minPrice: params.get("minPrice") || "",
      maxPrice: params.get("maxPrice") || "",
      minArea: params.get("minArea") || "",
    });
  }, [location.search]);

  // Fetch properties (Real API call)
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true);
        // This is the real API call
        const response = await axios.get(`/api/properties${location.search}`);
        setProperties(response.data.data.properties);
      } catch (error) {
        console.error("Error fetching properties:", error);
        toast.error("Failed to fetch properties");
        setProperties([]); // Clear properties on error
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, [location.search]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value && value !== "all" && value !== "") {
        params.set(key, value);
      }
    });
    navigate(`?${params.toString()}`);
  };

  const handleFilterReset = () => {
    setFilters({
      category: "all",
      type: "all",
      bhk: "all",
      furnishingStatus: "all",
      facingDirection: "all",
      minPrice: "",
      maxPrice: "",
      minArea: "",
    });
    navigate(""); // Navigates to base path
  };

  return (
    <>
      <style>{`
        /* === Page Layout === */
        .properties-page {
          min-height: 100vh;
          width: 100vw; /* Make it full width */
          background: ${colors.charcoalLightest};
          padding: 3rem 1rem;
          box-sizing: border-box;
          overflow-x: hidden;
        }

        .properties-container {
          max-width: 1280px;
          margin: 0 auto;
        }

        /* === Header === */
        .properties-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 2rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .properties-title {
          font-size: 2rem;
          font-weight: 700;
          color: ${colors.charcoalDarkest};
        }

        .filter-toggle {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: ${colors.white};
          color: ${colors.charcoalDarkest};
          border: 1px solid ${colors.charcoalLight};
          border-radius: 0.5rem;
          padding: 0.6rem 1.1rem;
          cursor: pointer;
          transition: all 0.2s ease;
          font-weight: 500;
        }

        .filter-toggle:hover {
          background: ${colors.charcoalLighter};
          color: ${colors.charcoalDarkest};
        }

        /* === Filters === */
        .filter-container {
          background-color: ${colors.white};
          padding: 1.5rem;
          border-radius: 0.75rem;
          border: 1px solid ${colors.charcoalLight};
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.06);
          margin-bottom: 2rem;
          animation: fadeIn 0.4s ease-out;
        }

        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(-10px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .filter-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }

        .filter-group {
          display: flex;
          flex-direction: column;
        }

        .filter-label {
          font-size: 0.875rem;
          font-weight: 500;
          color: ${colors.charcoalDark};
          margin-bottom: 0.25rem;
        }

        .filter-input,
        .filter-select {
          padding: 0.8rem 1rem;
          border: 1px solid ${colors.charcoalLight};
          border-radius: 0.5rem;
          font-size: 0.9rem;
          color: ${colors.charcoalDarkest};
          transition: all 0.2s ease;
          background-color: ${colors.white};
        }
        
        .filter-select {
          appearance: none;
          background-image: url('data:image/svg+xml;utf8,<svg fill="none" stroke="${encodeURIComponent(
            colors.charcoalMedium
          )}" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>');
          background-repeat: no-repeat;
          background-position: right 1rem center;
          background-size: 1.2em;
          padding-right: 2.5rem;
        }

        .filter-input:focus,
        .filter-select:focus {
          border-color: ${colors.mintMedium};
          box-shadow: 0 0 0 3px ${colors.mintLight};
          outline: none;
        }

        .filter-actions {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-top: 1.5rem;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.8rem 1.5rem;
          border-radius: 0.5rem;
          font-weight: 600;
          font-size: 0.95rem;
          cursor: pointer;
          transition: all 0.2s ease-in-out;
          text-decoration: none;
          border: none;
        }

        .btn-primary {
          background-color: ${colors.mintMedium};
          color: ${colors.white};
        }
        .btn-primary:hover {
          background-color: ${colors.mintDark};
        }

        .btn-secondary {
          background-color: ${colors.charcoalLighter};
          color: ${colors.charcoalDarkest};
        }
        .btn-secondary:hover {
          background-color: ${colors.charcoalLight};
        }

        /* === Property Cards === */
        .properties-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        .empty-state-card {
          padding: 3rem;
          background-color: ${colors.white};
          text-align: center;
          border-radius: 0.75rem;
          border: 1px solid ${colors.charcoalLight};
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
          animation: fadeIn 0.4s ease-out;
        }

        .empty-state-icon {
          width: 3rem;
          height: 3rem;
          color: ${colors.charcoalMedium};
          margin-bottom: 1rem;
        }

        .empty-state-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: ${colors.charcoalDarkest};
          margin-bottom: 0.5rem;
        }

        .empty-state-subtitle {
          color: ${colors.charcoalDark};
        }
        
        .loading-container {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 3rem;
          min-height: 300px;
        }

        @media (min-width: 768px) {
          .filter-grid {
            grid-template-columns: repeat(4, 1fr);
          }
          .filter-actions {
            flex-direction: row;
          }
          .properties-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .properties-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>

      <div className="properties-page">
        <div className="properties-container">
          {/* Header */}
          <div className="properties-header">
            <h1 className="properties-title">Explore Properties</h1>
            <button
              className="filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal size={18} />
              {showFilters ? "Hide Filters" : "Show Filters"}
            </button>
          </div>

          {/* Filters */}
          {showFilters && (
            <form className="filter-container" onSubmit={handleFilterSubmit}>
              <div className="filter-grid">
                {/* Filter fields */}
                {[
                  {
                    label: "Listing For",
                    name: "category",
                    type: "select",
                    options: ["All", "For Sale", "For Rent"],
                  },
                  {
                    label: "Property Type",
                    name: "type",
                    type: "select",
                    options: ["All", "Apartment", "House", "Villa", "Plot"],
                  },
                  {
                    label: "BHK",
                    name: "bhk",
                    type: "select",
                    options: ["All", "1", "2", "3", "4", "5+"],
                  },
                  {
                    label: "Furnishing",
                    name: "furnishingStatus",
                    type: "select",
                    options: ["All", "Unfurnished", "Semi-Furnished", "Furnished"],
                  },
                ].map((f) => (
                  <div key={f.name} className="filter-group">
                    <label className="filter-label">{f.label}</label>
                    <select
                      name={f.name}
                      className="filter-select"
                      value={filters[f.name]}
                      onChange={handleFilterChange}
                    >
                      {f.options.map((opt) => (
                        <option key={opt} value={opt.toLowerCase()}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}

                <div className="filter-group">
                  <label className="filter-label">Min Price (₹)</label>
                  <input
                    type="number"
                    name="minPrice"
                    className="filter-input"
                    placeholder="5000000"
                    value={filters.minPrice}
                    onChange={handleFilterChange}
                  />
                </div>

                <div className="filter-group">
                  <label className="filter-label">Max Price (₹)</label>
                  <input
                    type="number"
                    name="maxPrice"
                    className="filter-input"
                    placeholder="10000000"
                    value={filters.maxPrice}
                    onChange={handleFilterChange}
                  />
                </div>

                <div className="filter-group">
                  <label className="filter-label">Min Area (sq. ft.)</label>
                  <input
                    type="number"
                    name="minArea"
                    className="filter-input"
                    placeholder="1000"
                    value={filters.minArea}
                    onChange={handleFilterChange}
                  />
                </div>

                <div className="filter-group">
                  <label className="filter-label">Facing</label>
                  <select
                    name="facingDirection"
                    className="filter-select"
                    value={filters.facingDirection}
                    onChange={handleFilterChange}
                  >
                    <option value="all">Any</option>
                    <option value="East">East</option>
                    <option value="West">West</option>
                    <option value="North">North</option>
                    <option value="South">South</option>
                    <option value="North-East">North-East</option>
                    <option value="North-West">North-West</option>
                    <option value="South-East">South-East</option>
                    <option value="South-West">South-West</option>
                  </select>
                </div>
              </div>

              {/* Actions */}
              <div className="filter-actions">
                <button type="submit" className="btn btn-primary">
                  <Search size={18} />
                  Apply Filters
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleFilterReset}
                >
                  Reset
                </button>
              </div>
            </form>
          )}

          {/* Property Results */}
          {loading ? (
            <div className="loading-container">
              <Spinner />
            </div>
          ) : properties.length > 0 ? (
            <div className="properties-grid">
              {properties.map((property) => (
                <PropertyCard key={property._id} property={property} />
              ))}
            </div>
          ) : (
            <div className="empty-state-card">
              <Search className="empty-state-icon" />
              <h3 className="empty-state-title">No Properties Found</h3>
              <p className="empty-state-subtitle">
                Try adjusting your filters or search again later.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Properties;

