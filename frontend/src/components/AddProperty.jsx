import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // REAL IMPORT
import axios from 'axios'; // REAL IMPORT
import toast from 'react-hot-toast';
import {
  Home,
  DollarSign,
  MapPin,
  Building,
  Bed,
  Bath,
  Compass,
  Calendar,
  Layers,
  Zap,
  Droplet,
  Car,
  Shield,
  Dumbbell,
  Power,
  UploadCloud,
  ArrowLeft,
  Image as ImageIcon,
} from 'lucide-react';

/**
 * ============================================================
 * ADD PROPERTY PAGE
 * Responsive full-screen property listing form
 * ============================================================
 */
const AddProperty = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    // Basic Info
    title: '',
    description: '',
    price: '',
    category: 'for-sale',
    type: 'apartment',

    // Location
    location: {
      city: '',
      state: '',
      address: '',
      airportDistance: '',
      busStandDistance: '',
      hospitalDistance: '',
      schoolDistance: '',
      railwayStationDistance: '',
    },

    // Specifications
    specifications: {
      bhk: '2',
      bathrooms: '2',
      area: '',
      facingDirection: 'East',
      yearBuilt: '',
      totalFloors: '',
      propertyOnFloor: '',
      furnishingStatus: 'unfurnished',
      sanitationLevel: 'Good',
    },

    // Dimensions
    dimensions: {
      masterBedroomLength: '',
      masterBedroomWidth: '',
      livingRoomLength: '',
      livingRoomWidth: '',
    },

    // Amenities
    amenities: {
      parking: false,
      elevator: false,
      powerBackup: false,
      swimmingPool: false,
      gym: false,
      security: false,
      waterSupply: 'municipal',
    },
  });

  const [loading, setLoading] = useState(false);

  /** ========== COLOR PALETTE (Mint & Charcoal Theme) ========== **/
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

  /** ========== FORM HANDLERS ========== **/
  const handleChange = (e, group = null) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;

    if (group) {
      setFormData((prev) => ({
        ...prev,
        [group]: {
          ...prev[group],
          [name]: val,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: val,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (
      !formData.title ||
      !formData.price ||
      !formData.location.city ||
      !formData.location.state
    ) {
      toast.error('Please fill in all required fields (Title, Price, City, State).');
      setLoading(false);
      return;
    }

    // Construct clean payload
    const { location, specifications, dimensions, ...rest } = formData;
    const apiPayload = {
      ...rest,
      price: Number(formData.price),
      location: {
        ...location,
        airportDistance: Number(location.airportDistance) || null,
        busStandDistance: Number(location.busStandDistance) || null,
        hospitalDistance: Number(location.hospitalDistance) || null,
        schoolDistance: Number(location.schoolDistance) || null,
        railwayStationDistance:
          Number(location.railwayStationDistance) || null,
      },
      specifications: {
        ...specifications,
        area: Number(specifications.area) || null,
        yearBuilt: Number(specifications.yearBuilt) || null,
        totalFloors: Number(specifications.totalFloors) || null,
        propertyOnFloor: Number(specifications.propertyOnFloor) || null,
        bathrooms: Number(specifications.bathrooms) || null,
      },
      dimensions: {
        masterBedroomLength: Number(dimensions.masterBedroomLength) || null,
        masterBedroomWidth: Number(dimensions.masterBedroomWidth) || null,
        livingRoomLength: Number(dimensions.livingRoomLength) || null,
        livingRoomWidth: Number(dimensions.livingRoomWidth) || null,
      },
      amenities: formData.amenities,
    };

    try {
      // REAL API CALL
      await axios.post('/api/properties/create', apiPayload);

      toast.success('Property created successfully!');
      setLoading(false);
      navigate('/dashboard'); // Navigate to dashboard on success
    } catch (error) {
      console.error('Error creating property:', error);
      toast.error(error.response?.data?.message || 'Failed to create property');
      setLoading(false);
    }
  };

  /** ========== JSX STRUCTURE ========== **/
  return (
    <>
      <style>{`
        /* === Page Layout === */
        .add-page {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          min-height: 100vh;
          width: 100vw; /* Make it full width */
          background-color: ${colors.charcoalLightest};
          padding: 5vh 3vw;
          box-sizing: border-box;
          overflow-x: hidden; /* Prevent horizontal scroll */
        }

        .add-container {
          width: min(95vw, 60rem);
          background-color: ${colors.white};
          border: 1px solid ${colors.charcoalLight};
          border-radius: 1rem;
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08);
          padding: 2.5rem;
          margin-bottom: 5vh;
          transition: transform 0.3s ease;
        }

        .add-container:hover {
          transform: translateY(-2px);
        }

        .add-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 2rem;
          flex-wrap: wrap; /* Allow wrapping */
        }

        .add-title {
          font-size: clamp(1.8rem, 4vw, 2.2rem);
          font-weight: 800;
          color: ${colors.charcoalDarkest};
        }

        .add-sub {
          color: ${colors.charcoalDark};
          font-size: 0.95rem;
        }

        .back-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: none;
          border: none;
          color: ${colors.mintMedium};
          cursor: pointer;
          font-weight: 600;
          transition: color 0.2s ease;
          padding: 0.5rem; /* Add padding for easier click */
        }

        .back-btn:hover {
          color: ${colors.mintDark};
        }

        /* === Form Styling === */
        .form-section {
          margin-bottom: 2rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid ${colors.charcoalLight};
        }
        
        .form-section:last-of-type {
          border-bottom: none;
          margin-bottom: 0;
        }

        .section-title {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 1.25rem;
          font-weight: 700;
          color: ${colors.charcoalDarkest};
          margin-bottom: 1.5rem;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        @media (min-width: 768px) {
          .form-grid-2 {
            grid-template-columns: repeat(2, 1fr);
          }
          .form-grid-3 {
            grid-template-columns: repeat(3, 1fr);
          }
          .form-grid-4 {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        .form-label {
          font-size: 0.9rem;
          font-weight: 500;
          color: ${colors.charcoalDark};
          margin-bottom: 0.4rem;
          display: block;
          text-align: left;
        }

        .input-icon {
          position: absolute;
          top: 50%;
          left: 0.8rem;
          transform: translateY(-50%);
          color: ${colors.charcoalMedium};
          pointer-events: none;
        }

        .input-field {
          width: 100%;
          padding: 0.8rem 1rem;
          border: 1px solid ${colors.charcoalLight};
          border-radius: 0.6rem;
          background-color: ${colors.white};
          font-size: 1rem;
          color: ${colors.charcoalDarkest};
          box-sizing: border-box;
          transition: border 0.2s ease, box-shadow 0.2s ease;
        }

        .input-field:focus {
          outline: none;
          border-color: ${colors.mintMedium};
          box-shadow: 0 0 0 4px ${colors.mintLight};
        }
        
        .input-field-wrapper {
          position: relative;
        }

        .input-with-icon {
          padding-left: 2.6rem;
        }

        .textarea {
          min-height: 8rem;
          resize: vertical;
        }

        .select-field {
          appearance: none;
          background-image: url('data:image/svg+xml;utf8,<svg fill="none" stroke="${encodeURIComponent(
            colors.charcoalMedium
          )}" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>');
          background-repeat: no-repeat;
          background-position: right 1rem center;
          background-size: 1.2em;
          padding-right: 2.5rem;
        }

        /* === Checkboxes & Amenities === */
        .checkbox-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        
        @media (max-width: 480px) {
          .checkbox-grid {
             grid-template-columns: 1fr;
          }
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          cursor: pointer;
          color: ${colors.charcoalDarkest};
        }

        .checkbox {
          width: 1.2em;
          height: 1.2em;
          border: 1px solid ${colors.charcoalLight};
          border-radius: 0.25rem;
          accent-color: ${colors.mintMedium};
        }

        /* === Buttons === */
        .form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          margin-top: 2rem;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          border: none;
          border-radius: 0.6rem;
          font-weight: 600;
          font-size: 1rem;
          padding: 0.9rem 1.5rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-primary {
          background-color: ${colors.mintMedium};
          color: ${colors.white};
        }

        .btn-primary:hover {
          background-color: ${colors.mintDark};
          box-shadow: 0 6px 14px rgba(5, 150, 105, 0.3);
        }

        .btn-secondary {
          background-color: ${colors.charcoalLight};
          color: ${colors.charcoalDarkest};
        }

        .btn-secondary:hover {
          background-color: #d1d5db; /* A bit darker */
        }

        .btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        /* === Image Upload Placeholder === */
        .upload-box {
          padding: 2rem;
          border: 2px dashed ${colors.charcoalLight};
          border-radius: 0.8rem;
          background-color: ${colors.charcoalLightest};
          text-align: center;
        }

        .upload-text {
          color: ${colors.charcoalDark};
          font-size: 1rem;
        }

        .upload-note {
          color: ${colors.charcoalMedium};
          font-size: 0.85rem;
          margin-top: 0.4rem;
        }

        /* === Responsive Adjustments === */
        @media (max-width: 480px) {
          .add-container {
            padding: 1.5rem;
          }
          .form-actions {
            flex-direction: column;
          }
           .btn {
            width: 100%;
          }
        }
      `}</style>

      <div className="add-page">
        <div className="add-container">
          {/* === Header === */}
          <div className="add-header">
            <div>
              <h1 className="add-title">Create Property Listing</h1>
              <p className="add-sub">Enter details to list your property</p>
            </div>
            <button className="back-btn" onClick={() => navigate(-1)}>
              <ArrowLeft size={18} /> Back
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {/* === BASIC INFO === */}
            <section className="form-section">
              <h2 className="section-title">
                <Home size={22} /> Basic Information
              </h2>

              <div className="form-grid form-grid-2">
                <div className="input-field-wrapper">
                  <label className="form-label">Title</label>
                  <Building className="input-icon" size={18} />
                  <input
                    className="input-field input-with-icon"
                    name="title"
                    placeholder="e.g., 2BHK Apartment in Downtown"
                    value={formData.title}
                    onChange={handleChange}
                    required // Added required
                  />
                </div>

                <div className="input-field-wrapper">
                  <label className="form-label">Price (₹)</label>
                  <DollarSign className="input-icon" size={18} />
                  <input
                    type="number"
                    className="input-field input-with-icon"
                    name="price"
                    placeholder="5000000"
                    value={formData.price}
                    onChange={handleChange}
                    required // Added required
                  />
                </div>
              </div>

              <div>
                <label className="form-label">Description</label>
                <textarea
                  className="input-field textarea"
                  name="description"
                  placeholder="Describe your property features, location, and highlights..."
                  value={formData.description}
                  onChange={handleChange}
                  required // Added required
                ></textarea>
              </div>

              <div className="form-grid form-grid-3">
                <div>
                  <label className="form-label">Category</label>
                  <select
                    name="category"
                    className="input-field select-field"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option value="for-sale">For Sale</option>
                    <option value="for-rent">For Rent</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">Type</label>
                  <select
                    name="type"
                    className="input-field select-field"
                    value={formData.type}
                    onChange={handleChange}
                  >
                    <option value="apartment">Apartment</option>
                    <option value="house">House</option>
                    <option value="villa">Villa</option>
                    <option value="plot">Plot</option>
                  </select>
                </div>
              </div>
            </section>

            {/* === PROPERTY SPECS === */}
            <section className="form-section">
              <h2 className="section-title">
                <Layers size={22} /> Property Specifications
              </h2>
              <div className="form-grid form-grid-3">
                <div>
                  <label className="form-label">BHK</label>
                  <select
                    name="bhk"
                    className="input-field select-field"
                    value={formData.specifications.bhk}
                    onChange={(e) => handleChange(e, 'specifications')}
                  >
                    <option value="1">1 BHK</option>
                    <option value="2">2 BHK</option>
                    <option value="3">3 BHK</option>
                    <option value="4">4 BHK</option>
                    <option value="5+">5+ BHK</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">Bathrooms</label>
                  <select
                    name="bathrooms"
                    className="input-field select-field"
                    value={formData.specifications.bathrooms}
                    onChange={(e) => handleChange(e, 'specifications')}
                  >
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4+">4+</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">Area (sq.ft)</label>
                  <input
                    type="number"
                    name="area"
                    className="input-field"
                    placeholder="1200"
                    value={formData.specifications.area}
                    onChange={(e) => handleChange(e, 'specifications')}
                  />
                </div>
              </div>

              <div className="form-grid form-grid-3">
                <div>
                  <label className="form-label">Facing Direction</label>
                  <select
                    name="facingDirection"
                    className="input-field select-field"
                    value={formData.specifications.facingDirection}
                    onChange={(e) => handleChange(e, 'specifications')}
                  >
                    <option value="East">East</option>
                    <option value="West">West</option>
                    <option value="North">North</option>
                    <option value="South">South</option>
                    <option value="North-East">North-East</option>
                    <option value="South-West">South-West</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">Year Built</label>
                  <input
                    type="number"
                    name="yearBuilt"
                    className="input-field"
                    placeholder="2015"
                    value={formData.specifications.yearBuilt}
                    onChange={(e) => handleChange(e, 'specifications')}
                  />
                </div>
                <div>
                  <label className="form-label">Furnishing</label>
                  <select
                    name="furnishingStatus"
                    className="input-field select-field"
                    value={formData.specifications.furnishingStatus}
                    onChange={(e) => handleChange(e, 'specifications')}
                  >
                    <option value="unfurnished">Unfurnished</option>
                    <option value="semi-furnished">Semi-Furnished</option>
                    <option value="furnished">Furnished</option>
                  </select>
                </div>
              </div>
            </section>

            {/* === LOCATION === */}
            <section className="form-section">
              <h2 className="section-title">
                <MapPin size={22} /> Location & Proximity
              </h2>
              <div className="form-grid form-grid-2">
                <div>
                  <label className="form-label">City</label>
                  <input
                    className="input-field"
                    name="city"
                    placeholder="City"
                    value={formData.location.city}
                    onChange={(e) => handleChange(e, 'location')}
                    required // Added required
                  />
                </div>
                <div>
                  <label className="form-label">State</label>
                  <input
                    className="input-field"
                    name="state"
                    placeholder="State"
                    value={formData.location.state}
                    onChange={(e) => handleChange(e, 'location')}
                    required // Added required
                  />
                </div>
              </div>

              <div>
                <label className="form-label">Address</label>
                <input
                  className="input-field"
                  name="address"
                  placeholder="Street, Area, Landmark..."
                  value={formData.location.address}
                  onChange={(e) => handleChange(e, 'location')}
                />
              </div>
            </section>

            {/* === AMENITIES === */}
            <section className="form-section">
              <h2 className="section-title">
                <Zap size={22} /> Amenities
              </h2>
              <div className="checkbox-grid">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="parking"
                    className="checkbox"
                    checked={formData.amenities.parking}
                    onChange={(e) => handleChange(e, 'amenities')}
                  />
                  <Car size={16} /> Parking
                </label>
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="security"
                    className="checkbox"
                    checked={formData.amenities.security}
                    onChange={(e) => handleChange(e, 'amenities')}
                  />
                  <Shield size={16} /> 24/7 Security
                </label>
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="gym"
                    className="checkbox"
                    checked={formData.amenities.gym}
                    onChange={(e) => handleChange(e, 'amenities')}
                  />
                  <Dumbbell size={16} /> Gym
                </label>
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="powerBackup"
                    className="checkbox"
                    checked={formData.amenities.powerBackup}
                    onChange={(e) => handleChange(e, 'amenities')}
                  />
                  <Power size={16} /> Power Backup
                </label>
              </div>
            </section>

            {/* === IMAGE UPLOAD === */}
            <section className="form-section">
              <h2 className="section-title">
                <UploadCloud size={22} /> Property Images
              </h2>
              <div className="upload-box">
                <ImageIcon size={40} color={colors.charcoalMedium} />
                <p className="upload-text">
                  Drag & drop or browse images to upload
                </p>
                <p className="upload-note">
                  * Image uploads require backend integration.
                </p>
              </div>
            </section>

            {/* === ACTIONS === */}
            <div className="form-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate('/dashboard')}
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? 'Submitting...' : 'Create Property'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default AddProperty;
