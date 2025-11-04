import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  MapPin,
  Home as HomeIcon,
  TrendingUp,
  Mail, // New icon for Requests
  XCircle,
} from 'lucide-react';
// Assuming your files are structured like /src/pages/Dashboard.jsx, 
// using root path /src/ should work if configured.
import { useAuth } from '/src/contexts/AuthContext.jsx'; 
import axios from 'axios'; 
import toast from 'react-hot-toast';
import Spinner from '/src/common/Spinner.jsx'; 

const Dashboard = () => {
  const { user, isSeller } = useAuth();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteConfirm, setDeleteConfirm] = useState(null); // ID of property to delete

  const [stats, setStats] = useState({
    totalProperties: 0,
    totalViews: 0,
    activeListings: 0,
  });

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
    red: '#dc2626',
    redDark: '#991b1b',
    redLight: '#fee2e2',
    greenLight: '#dcfce7',
    greenDark: '#166534',
  };

  /**
   * Fetches properties belonging to the logged-in seller.
   */
  const fetchUserProperties = async () => {
    if (!isSeller) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      // REAL API CALL: Fetches properties owned by the logged-in user
      const response = await axios.get('/api/properties/user/my-properties');
      const props = response.data.data.properties;
      setProperties(props);
      
      // Calculate Stats
      const totalViews = props.reduce((sum, p) => sum + (p.views || 0), 0);
      const activeListings = props.filter((p) => p.status === 'available').length;
      setStats({
        totalProperties: props.length,
        totalViews,
        activeListings,
      });
    } catch (error) {
      console.error('Error fetching properties:', error);
      toast.error('Failed to fetch properties');
    } finally {
      setLoading(false);
    }
  };

  // Fetch properties on component mount or when seller status changes
  useEffect(() => {
    fetchUserProperties();
  }, [isSeller]);

  /**
   * Handles property deletion using the real API endpoint.
   */
  const handleDeleteProperty = async (id) => {
    setDeleteConfirm(null); 
    try {
      // REAL API CALL: Delete property
      await axios.delete(`/api/properties/${id}`);
      toast.success('Property deleted successfully');
      
      // Refresh the list after successful deletion
      fetchUserProperties(); 

    } catch (error) {
      console.error('Error deleting property:', error);
      toast.error(error.response?.data?.message || 'Failed to delete property'); 
    }
  };

  const formatPrice = (price) => {
    if (!price) return 'N/A';
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(1)}Cr`;
    if (price >= 100000) return `₹${(price / 100000).toFixed(1)}L`;
    return `₹${price.toLocaleString()}`;
  };

  const getStatusClass = (status) => {
    if (status === 'available') return 'status-available';
    if (status === 'sold' || status === 'rented') return 'status-sold';
    return 'status-other';
  };

  return (
    <>
      <style>{`
        /* === Full Dashboard Layout === */
        .dashboard-page {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
          width: 100vw; /* Make it full width */
          background-color: ${colors.charcoalLightest};
          padding: 5vh 3vw;
          box-sizing: border-box;
          overflow-x: hidden; /* Prevent horizontal scroll */
        }

        .dashboard-container {
          width: min(95vw, 1200px);
          margin: auto;
          flex: 1;
        }

        .dashboard-header {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.75rem;
          margin-bottom: 2rem;
        }

        @media (min-width: 768px) {
          .dashboard-header {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
        }

        .header-left {
          flex-grow: 1;
        }

        .dashboard-title-group {
            display: flex;
            gap: 1rem;
            align-items: center;
            margin-bottom: 0.5rem; /* Reduced margin */
            flex-wrap: wrap;
        }
        
        .dashboard-title {
          font-size: clamp(1.8rem, 4vw, 2.4rem);
          font-weight: 800;
          color: ${colors.charcoalDarkest};
        }

        .dashboard-subtitle {
          color: ${colors.charcoalDark};
          font-size: clamp(1rem, 2vw, 1.1rem);
          margin-top: 0;
          margin-bottom: 0;
        }
        
        .nav-link {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.5rem 0; /* Adjusted padding */
            text-decoration: none;
            font-weight: 600;
            color: ${colors.mintMedium};
            transition: all 0.2s;
            margin-left: 1rem;
        }

        .nav-link:hover {
            color: ${colors.mintDark};
        }


        .add-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.9rem 1.6rem;
          background-color: ${colors.mintMedium};
          color: ${colors.white};
          border: none;
          border-radius: 0.75rem;
          font-weight: 600;
          font-size: 1rem;
          margin-top: 1rem;
          text-decoration: none;
          transition: all 0.25s ease-in-out;
          flex-shrink: 0; /* Prevent button from shrinking */
        }

          @media (min-width: 768px) {
           .add-btn {
             margin-top: 0;
           }
          }

        .add-btn:hover {
          background-color: ${colors.mintDark};
          box-shadow: 0 4px 15px rgba(5, 150, 105, 0.3);
        }

        /* === Stats Section === */
        .stats-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
          margin-bottom: 2.5rem;
        }

        @media (min-width: 768px) {
          .stats-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .stats-card {
          background-color: ${colors.white};
          border-radius: 1rem;
          border: 1px solid ${colors.charcoalLight};
          padding: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 10px 15px rgba(0, 0, 0, 0.05);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .stats-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 20px rgba(0, 0, 0, 0.1);
        }

        .stats-text {
          text-align: left;
        }

        .stats-title {
          font-size: 0.9rem;
          color: ${colors.charcoalDark};
          font-weight: 500;
        }

        .stats-value {
          font-size: 2rem;
          font-weight: 700;
          color: ${colors.charcoalDarkest};
        }

        .stats-icon {
          background-color: ${colors.mintLight};
          color: ${colors.mintDark};
          padding: 0.8rem;
          border-radius: 50%;
        }

        /* === Table Section === */
        .table-section {
          background-color: ${colors.white};
          border-radius: 1rem;
          border: 1px solid ${colors.charcoalLight};
          box-shadow: 0 8px 16px rgba(0,0,0,0.05);
          overflow: hidden; /* Important for border-radius */
        }
        
        .table-wrapper {
          overflow-x: auto; /* Allow horizontal scroll on small screens */
        }

        .table-header {
          padding: 1.5rem;
          border-bottom: 1px solid ${colors.charcoalLight};
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .table-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: ${colors.charcoalDarkest};
        }

        .loading-state, .empty-state {
          padding: 3rem 1rem;
          text-align: center;
        }

        .empty-icon {
          width: 4rem;
          height: 4rem;
          color: ${colors.charcoalMedium};
          margin: 0 auto 1rem;
        }

        .empty-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: ${colors.charcoalDarkest};
          margin-bottom: 0.5rem;
        }

        .empty-subtitle {
          color: ${colors.charcoalDark};
          margin-bottom: 1.5rem;
        }

        .properties-table {
          width: 100%;
          min-width: 800px; /* Force scroll if needed, prevents squishing */
          border-collapse: collapse;
        }

        .properties-table th,
        .properties-table td {
          padding: 1rem 1.25rem;
          text-align: left;
          font-size: 0.9rem;
          vertical-align: middle; /* Align content vertically */
        }

        .properties-table th {
          background-color: ${colors.charcoalLightest};
          color: ${colors.charcoalDark};
          font-weight: 600;
          text-transform: uppercase;
          font-size: 0.75rem;
        }

        .properties-table tr {
          border-bottom: 1px solid ${colors.charcoalLight};
          transition: background-color 0.2s ease;
        }

        .properties-table tr:last-child {
          border-bottom: none; /* No border for last item */
        }

        .properties-table tr:hover {
          background-color: ${colors.charcoalLightest};
        }

        .table-cell-property {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .property-img {
          width: 48px;
          height: 48px;
          border-radius: 0.5rem;
          object-fit: cover;
          background-color: ${colors.charcoalLight};
          display: flex;
          align-items: center;
          justify-content: center;
          color: ${colors.charcoalMedium};
          flex-shrink: 0;
        }

        .property-title {
           font-weight: 600;
           color: ${colors.charcoalDarkest};
           white-space: nowrap; /* Prevent title from wrapping */
           overflow: hidden;
           text-overflow: ellipsis;
           max-width: 200px; /* Adjust as needed */
        }
        
        .property-details {
           font-size: 0.8rem;
           color: ${colors.charcoalDark};
           white-space: nowrap;
        }

        .status-badge {
          display: inline-block;
          padding: 0.4rem 0.8rem;
          font-size: 0.75rem;
          font-weight: 600;
          border-radius: 9999px;
          text-transform: capitalize;
          white-space: nowrap;
        }

        .status-available {
          background-color: ${colors.greenLight};
          color: ${colors.greenDark};
        }

        .status-sold {
          background-color: ${colors.redLight};
          color: ${colors.redDark};
        }

        .status-other {
          background-color: ${colors.charcoalLight};
          color: ${colors.charcoalDarkest};
        }

        .actions {
          display: flex;
          justify-content: flex-end;
          gap: 0.75rem;
          white-space: nowrap;
        }

        .action-btn {
          border: none;
          background: none;
          cursor: pointer;
          color: ${colors.charcoalMedium};
          transition: color 0.2s;
          padding: 0.25rem; /* Add padding for easier click */
        }

        .action-btn:hover {
          color: ${colors.mintDark};
        }
        
        .action-btn.action-view:hover {
           color: ${colors.mintDark};
        }

        .action-btn.action-edit:hover {
           color: ${colors.mintDark}; /* Or a blue color */
        }

        .action-btn.action-delete {
          color: ${colors.red};
        }

        .action-btn.action-delete:hover {
          color: ${colors.redDark};
        }
        
        /* Delete Confirmation Modal styles */
        .delete-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }
        
        .delete-modal {
          background: ${colors.white};
          padding: 2rem;
          border-radius: 1rem;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          width: 90%;
          max-width: 400px;
          text-align: center;
        }
        
        .delete-modal-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: ${colors.charcoalDarkest};
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }
        
        .delete-modal-text {
          color: ${colors.charcoalDark};
          margin-bottom: 2rem;
        }
        
        .delete-modal-actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
        }
        
        .modal-btn {
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 0.5rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        
        .modal-btn-cancel {
          background-color: ${colors.charcoalLight};
          color: ${colors.charcoalDarkest};
        }
        
        .modal-btn-cancel:hover {
          background-color: ${colors.charcoalMedium};
          color: ${colors.white};
        }
        
        .modal-btn-delete {
          background-color: ${colors.red};
          color: ${colors.white};
        }
        
        .modal-btn-delete:hover {
           background-color: ${colors.redDark};
        }
      `}</style>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="delete-modal-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="delete-modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="delete-modal-title">
              <XCircle size={24} color={colors.red} />
              Confirm Deletion
            </h3>
            <p className="delete-modal-text">
              Are you sure you want to delete this property? This action cannot be undone.
            </p>
            <div className="delete-modal-actions">
              <button 
                className="modal-btn modal-btn-cancel"
                onClick={() => setDeleteConfirm(null)}
              >
                Cancel
              </button>
              <button 
                className="modal-btn modal-btn-delete"
                onClick={() => handleDeleteProperty(deleteConfirm)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="dashboard-page">
        <div className="dashboard-container">
          <div className="dashboard-header">
            <div className="header-left">
              <div className="dashboard-title-group">
                <h1 className="dashboard-title">Dashboard</h1>
                {/* NEW REQUESTS LINK */}
                <Link to="/requests" className="nav-link">
                    <Mail size={20} /> Requests
                </Link>
              </div>
              <p className="dashboard-subtitle">
                Welcome back, {user?.name || 'Seller'}! Manage your listings and inquiries here.
              </p>
            </div>
            {/* LINK MODIFIED: Use /add-property for navigation */}
            <Link to="/add-property" className="add-btn">
              <Plus size={20} /> Add New Property
            </Link>
          </div>

          {/* === Stats Section === */}
          <div className="stats-grid">
            <div className="stats-card">
              <div className="stats-text">
                <p className="stats-title">Total Properties</p>
                <p className="stats-value">{stats.totalProperties}</p>
              </div>
              <div className="stats-icon">
                <HomeIcon size={26} />
              </div>
            </div>

            <div className="stats-card">
              <div className="stats-text">
                <p className="stats-title">Total Views</p>
                <p className="stats-value">{stats.totalViews}</p>
              </div>
              <div className="stats-icon">
                <Eye size={26} />
              </div>
            </div>

            <div className="stats-card">
              <div className="stats-text">
                <p className="stats-title">Active Listings</p>
                <p className="stats-value">{stats.activeListings}</p>
              </div>
              <div className="stats-icon">
                <TrendingUp size={26} />
              </div>
            </div>
          </div>

          {/* === Properties Table === */}
          <div className="table-section">
            <div className="table-header">
              <h2 className="table-title">Your Active Listings</h2>
            </div>

            {loading ? (
              <div className="loading-state">
                <Spinner />
                <p>Loading properties...</p>
              </div>
            ) : properties.length === 0 ? (
              <div className="empty-state">
                <HomeIcon className="empty-icon" />
                <h3 className="empty-title">No properties yet</h3>
                <p className="empty-subtitle">
                  Start by adding your first property listing.
                </p>
                {/* LINK MODIFIED: Use /add-property for navigation */}
                <Link to="/add-property" className="add-btn">
                  Add Your First Property
                </Link>
              </div>
            ) : (
              <div className="table-wrapper">
                <table className="properties-table">
                  <thead>
                    <tr>
                      <th>Property</th>
                      <th>Location</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th>Views</th>
                      <th>Posted</th>
                      <th style={{textAlign: 'right'}}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {properties.map((p) => (
                      <tr key={p._id}>
                        <td>
                          <div className="table-cell-property">
                            {p.images && p.images[0] ? (
                              <img
                                src={p.images[0].url}
                                alt={p.title}
                                className="property-img"
                                onError={(e) => e.target.src = 'https://placehold.co/48x48/e2e8f0/374151?text=No+Img'}
                              />
                            ) : (
                              <div className="property-img">
                                <HomeIcon size={20} />
                              </div>
                            )}
                            <div>
                              <div className="property-title">{p.title}</div>
                              <div className="property-details">
                                {p.type} • {p.specifications?.bhk || 'N/A'}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              color: colors.charcoalDarkest,
                            }}
                          >
                            <MapPin
                              size={14}
                              style={{
                                marginRight: '4px',
                                color: colors.charcoalMedium,
                                flexShrink: 0
                              }}
                            />
                            {p.location?.city}, {p.location?.state}
                          </div>
                        </td>
                        <td>{formatPrice(p.price)}</td>
                        <td>
                          <span
                            className={`status-badge ${getStatusClass(
                              p.status
                            )}`}
                          >
                            {p.status}
                          </span>
                        </td>
                        <td>{p.views || 0}</td>
                        <td>{new Date(p.createdAt).toLocaleDateString()}</td>
                        <td>
                          <div className="actions">
                            {/* NOTE: Link should go to real property detail page */}
                            <Link to={`/properties/${p._id}`} className="action-btn action-view">
                              <Eye size={16} />
                            </Link>
                            {/* NOTE: Link should go to edit page */}
                            <Link to={`/edit-property/${p._id}`} className="action-btn action-edit">
                              <Edit size={16} />
                            </Link>
                            <button
                              onClick={() => setDeleteConfirm(p._id)} // Opens custom modal
                              className="action-btn action-delete"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;