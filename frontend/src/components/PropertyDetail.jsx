import React, { useState, useEffect } from "react";
// import { useParams, Link } from "react-router-dom";
// import axios from "axios";
// import Spinner from "/src/common/Spinner.jsx";
import {
  MapPin,
  DollarSign,
  Bed,
  Bath,
  Maximize,
  Home,
  Compass,
  Calendar,
  Layers,
  CheckSquare,
  Droplet,
  Zap,
  Car,
  Ruler,
  School,
  Hospital,
  Plane,
  Train,
  Bus,
  ShieldCheck,
  Building,
  ArrowLeft,
} from "lucide-react";
import toast from "react-hot-toast";

// --- Mock Data & Mocks ---

// Mock react-router-dom hooks
const useParams = () => ({ id: '1' }); // Mock useParams to return a static ID

const Link = ({ to, children, ...props }) => (
  <a 
    href={to} 
    onClick={(e) => {
      e.preventDefault();
      toast.success(`Simulating navigation to ${to}`);
    }} 
    {...props}
  >
    {children}
  </a>
);

// Mock Spinner component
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

// Mock Property Data for detail view
const mockProperty = {
  _id: '1',
  title: 'Luxury 3BHK Apartment',
  images: [{ url: 'https://placehold.co/800x400/a7f3d0/047857?text=Property+Image' }],
  type: 'Apartment',
  category: 'for-sale',
  specifications: { 
    bhk: '3', 
    bathrooms: 3, 
    area: 1800,
    yearBuilt: 2020,
    propertyOnFloor: 7,
    totalFloors: 12,
    facingDirection: 'East',
    furnishingStatus: 'Semi-Furnished',
    sanitationLevel: 'Good',
  },
  location: { 
    city: 'Mumbai', 
    state: 'Maharashtra',
    address: '123 Luxury Towers, Malabar Hill',
    airportDistance: 22,
    busStandDistance: 2,
    hospitalDistance: 3,
    schoolDistance: 1,
    railwayStationDistance: 5,
  },
  price: 25000000, // 2.5 Cr
  description: "A beautiful, spacious 3BHK apartment in the heart of Mumbai. Features modern amenities, stunning sea views, and excellent connectivity. Semi-furnished with modular kitchen and wardrobes in all rooms. Ready to move in.",
  dimensions: {
    masterBedroomLength: 16,
    masterBedroomWidth: 12,
    livingRoomLength: 20,
    livingRoomWidth: 15,
  },
  amenities: {
    parking: true,
    elevator: true,
    powerBackup: true,
    swimmingPool: true,
    gym: true,
    security: true,
    waterSupply: 'municipal',
  },
};

// --- End Mocks ---

const PropertyDetail = () => {
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  // === Mint & Charcoal palette ===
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

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        setLoading(true);
        // const res = await axios.get(`/api/properties/${id}`);
        // setProperty(res.data.data.property);
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        if (id === '1') {
          setProperty(mockProperty);
        } else {
          throw new Error("Property not found");
        }

      } catch (error) {
        console.error("Error loading property:", error);
        toast.error("Failed to load property details.");
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  const formatPrice = (price) => {
    if (!price) return "N/A";
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(1)} Cr`;
    if (price >= 100000) return `₹${(price / 100000).toFixed(1)} L`;
    return `₹${price.toLocaleString()}`;
  };

  const SpecItem = ({ icon, label, value }) =>
    value ? (
      <div className="info-item">
        <div className="info-icon">{icon}</div>
        <div>
          <p className="info-label">{label}</p>
          <p className="info-value">{value}</p>
        </div>
      </div>
    ) : null;

  const AmenityItem = ({ icon, label, value }) =>
    (typeof value === "boolean" && value) ||
    (typeof value === "string" && value) ? (
      <div className="amenity-item">
        <div className="amenity-icon">{icon}</div>
        <p className="amenity-label">
          {label}
          {typeof value === "string" ? `: ${value}` : ""}
        </p>
      </div>
    ) : null;

  if (loading)
    return (
      <div className="loading-container">
        <Spinner />
      </div>
    );

  if (!property)
    return (
      <div className="not-found">
        Property not found.{" "}
        <Link to="/properties" className="back-link">
          Go Back
        </Link>
      </div>
    );

  const {
    title,
    description,
    price,
    type,
    location,
    specifications,
    amenities,
    dimensions,
    images,
  } = property;

  return (
    <>
      <style>{`
        .detail-page {
          background-color: ${colors.charcoalLightest};
          min-height: 100vh;
          width: 100vw; /* Make it full width */
          padding: 3rem 1rem;
          box-sizing: border-box;
          overflow-x: hidden;
        }

        .detail-container {
          max-width: 1100px;
          margin: 0 auto;
          background-color: ${colors.white};
          border: 1px solid ${colors.charcoalLight};
          border-radius: 1rem;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.06);
          animation: fadeIn 0.6s ease-out;
        }

        @keyframes fadeIn {
          from {opacity: 0; transform: translateY(10px);}
          to {opacity: 1; transform: translateY(0);}
        }

        .image-section {
          position: relative;
          height: 24rem;
          background: ${colors.charcoalLighter};
        }

        .property-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .image-placeholder {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          color: ${colors.charcoalMedium};
        }

        .detail-content {
          padding: 2rem;
        }

        .detail-header {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }

        .title-price {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .detail-title {
          font-size: 2rem;
          font-weight: 800;
          color: ${colors.charcoalDarkest};
        }

        .detail-price {
          font-size: 1.75rem;
          color: ${colors.mintMedium};
          font-weight: 700;
        }

        .detail-location {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: ${colors.charcoalDark};
          font-size: 1rem;
          margin-top: 0.5rem;
        }

        .section {
          margin-top: 2.5rem;
        }

        .section-title {
          font-size: 1.4rem;
          font-weight: 700;
          color: ${colors.charcoalDarkest};
          border-left: 4px solid ${colors.mintMedium};
          padding-left: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .info-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.25rem;
        }

        .info-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .info-icon {
          background-color: ${colors.mintLight};
          border-radius: 9999px;
          padding: 0.6rem;
          color: ${colors.mintDark};
          flex-shrink: 0;
          display: flex; /* Added for centering icon */
          align-items: center; /* Added for centering icon */
          justify-content: center; /* Added for centering icon */
        }

        .info-label {
          font-size: 0.85rem;
          color: ${colors.charcoalMedium};
          margin: 0;
        }

        .info-value {
          font-size: 1rem;
          font-weight: 600;
          color: ${colors.charcoalDarkest};
          margin: 0;
        }

        .amenities-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
        }

        .amenity-item {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          background: ${colors.charcoalLighter};
          border-radius: 0.5rem;
          padding: 0.75rem 1rem;
          transition: background 0.2s ease;
        }

        .amenity-item:hover {
          background: ${colors.mintLight};
        }

        .amenity-icon {
          color: ${colors.mintMedium};
        }

        .amenity-label {
          font-size: 0.95rem;
          color: ${colors.charcoalDarkest};
          font-weight: 500;
        }

        .description-text {
          font-size: 1rem;
          color: ${colors.charcoalDark};
          line-height: 1.7;
          background-color: ${colors.charcoalLightest};
          padding: 1rem;
          border-radius: 0.5rem;
        }

        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: ${colors.mintMedium};
          text-decoration: none;
          font-weight: 600;
          margin-top: 2rem;
        }

        .back-link:hover {
          color: ${colors.mintDark};
        }

        .loading-container {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 80vh;
        }

        .not-found {
          text-align: center;
          padding: 4rem;
          color: ${colors.charcoalDark};
        }

        @media (min-width: 768px) {
          .info-grid {
            grid-template-columns: repeat(3, 1fr);
          }
           .detail-header {
            flex-direction: row;
            justify-content: space-between;
            align-items: flex-start;
          }
          .detail-price {
            text-align: right;
          }
        }
        
        @media (max-width: 480px) {
           .detail-content {
             padding: 1.5rem;
           }
           .detail-title {
             font-size: 1.6rem;
           }
           .detail-price {
             font-size: 1.4rem;
           }
        }
      `}</style>

      <div className="detail-page">
        <div className="detail-container">
          {/* === Image Section === */}
          <div className="image-section">
            {images && images.length > 0 ? (
              <img
                src={images[0].url}
                alt={title}
                className="property-image"
                onError={(e) => { e.target.src = 'https://placehold.co/800x400/e2e8f0/334155?text=Property'; }}
              />
            ) : (
              <Home size={80} className="image-placeholder" />
            )}
          </div>

          {/* === Content === */}
          <div className="detail-content">
            <div className="detail-header">
              <div className="title-price">
                <h1 className="detail-title">{title}</h1>
                <div className="detail-location">
                  <MapPin size={18} />
                  <span>
                    {location?.address}, {location?.city}, {location?.state}
                  </span>
                </div>
              </div>
              <div className="detail-price">{formatPrice(price)}</div>
            </div>

            {/* === Key Specs === */}
            <div className="section">
              <h2 className="section-title">Key Specifications</h2>
              <div className="info-grid">
                <SpecItem icon={<Bed size={20} />} label="Bedrooms" value={`${specifications?.bhk} BHK`} />
                <SpecItem icon={<Bath size={20} />} label="Bathrooms" value={specifications?.bathrooms} />
                <SpecItem icon={<Maximize size={20} />} label="Area" value={`${specifications?.area} sq.ft`} />
                <SpecItem icon={<Building size={20} />} label="Type" value={type} />
                <SpecItem icon={<Calendar size={20} />} label="Year Built" value={specifications?.yearBuilt} />
                <SpecItem
                  icon={<Layers size={20} />}
                  label="Floor"
                  value={
                    specifications?.propertyOnFloor
                      ? `${specifications.propertyOnFloor} of ${specifications.totalFloors}`
                      : null
                  }
                />
                <SpecItem icon={<Compass size={20} />} label="Facing" value={specifications?.facingDirection} />
                <SpecItem icon={<Home size={20} />} label="Furnishing" value={specifications?.furnishingStatus} />
                <SpecItem icon={<CheckSquare size={20} />} label="Sanitation" value={specifications?.sanitationLevel} />
              </div>
            </div>

            {/* === Dimensions === */}
            {(dimensions?.masterBedroomLength || dimensions?.livingRoomLength) && (
              <div className="section">
                <h2 className="section-title">Room Dimensions (ft)</h2>
                <div className="info-grid">
                  <SpecItem
                    icon={<Ruler size={20} />}
                    label="Master Bedroom"
                    value={`${dimensions.masterBedroomLength} x ${dimensions.masterBedroomWidth}`}
                  />
                  <SpecItem
                    icon={<Ruler size={20} />}
                    label="Living Room"
                    value={`${dimensions.livingRoomLength} x ${dimensions.livingRoomWidth}`}
                  />
                </div>
              </div>
            )}

            {/* === Nearby Places === */}
            <div className="section">
              <h2 className="section-title">Nearby Places (km)</h2>
              <div className="info-grid">
                <SpecItem icon={<Plane size={20} />} label="Airport" value={location?.airportDistance} />
                <SpecItem icon={<Bus size={20} />} label="Bus Stand" value={location?.busStandDistance} />
                <SpecItem icon={<Hospital size={20} />} label="Hospital" value={location?.hospitalDistance} />
                <SpecItem icon={<School size={20} />} label="School" value={location?.schoolDistance} />
                <SpecItem icon={<Train size={20} />} label="Railway" value={location?.railwayStationDistance} />
              </div>
            </div>

            {/* === Amenities === */}
            {amenities && (
              <div className="section">
                <h2 className="section-title">Amenities</h2>
                <div className="amenities-grid">
                  <AmenityItem icon={<Car size={18} />} label="Parking" value={amenities.parking} />
                  <AmenityItem icon={<Layers size={18} />} label="Elevator" value={amenities.elevator} />
                  <AmenityItem icon={<Zap size={18} />} label="Power Backup" value={amenities.powerBackup} />
                  <AmenityItem icon={<ShieldCheck size={18} />} label="24/7 Security" value={amenities.security} />
                  <AmenityItem icon={<Home size={18} />} label="Gymnasium" value={amenities.gym} />
                  <AmenityItem icon={<Droplet size={18} />} label="Water Supply" value={amenities.waterSupply} />
                </div>
              </div>
            )}

            {/* === Description === */}
            {description && (
              <div className="section">
                <h2 className="section-title">Description</h2>
                <p className="description-text">{description}</p>
              </div>
            )}

            {/* === Back Button === */}
            <Link to="/properties" className="back-link">
              <ArrowLeft size={18} />
              Back to Listings
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default PropertyDetail;
