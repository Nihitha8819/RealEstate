import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Bath, Bed, Home, DollarSign, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext.jsx'; // Assuming standard structure
import { useNavigate } from 'react-router-dom';

const PropertyCard = ({ property }) => {
  // Assuming useAuth provides sendOrder method
  const authContext = typeof useAuth === 'function' ? useAuth() : { user: null, isSeller: false, sendOrder: () => Promise.resolve(false) };
  
  const { user, isSeller, sendOrder } = authContext;
  const navigate = useNavigate();
  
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

  // MODIFIED: Function to send the order directly
  const handleSendOrder = async (propertyId) => {
    if (!user) {
      toast.error("Please log in to place an order.");
      return navigate('/login');
    }
    
    // Optional: Add a confirmation dialog here if needed
    
    const success = await sendOrder(propertyId);
    
    if (success) {
      // Logic for successful order submission (handled by toast inside AuthContext)
    }
  }

  return (
    <div style={{
      backgroundColor: colors.white,
      borderRadius: '0.75rem',
      border: `1px solid ${colors.charcoalLight}`,
      boxShadow: '0 6px 12px rgba(0, 0, 0, 0.06)',
      overflow: 'hidden',
      transition: 'all 0.3s ease',
      display: 'flex',
      flexDirection: 'column',
    }} className="property-card-shadow">
      <Link to={`/properties/${property._id}`} style={{ textDecoration: 'none' }}>
        <img 
          src={property.images && property.images[0]?.url || 'https://placehold.co/400x300/e2e8f0/334155?text=Property'} 
          alt={property.title} 
          style={{ width: '100%', height: '200px', objectFit: 'cover', backgroundColor: colors.charcoalLighter }}
          onError={(e) => { e.target.src = 'https://placehold.co/400x300/e2e8f0/334155?text=Property'; }}
        />
      </Link>
      <div style={{ padding: '1.25rem', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
          <span style={{
            backgroundColor: property.category === 'for-sale' ? colors.mintLight : '#ffe4e6',
            color: property.category === 'for-sale' ? colors.mintDark : '#c53030',
            padding: '0.25rem 0.75rem',
            borderRadius: '999px',
            fontSize: '0.75rem',
            fontWeight: '600',
            textTransform: 'capitalize',
            flexShrink: 0,
          }}>
            {property.category.replace('-', ' ')}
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
          margin: '0 0 0.5rem 0',
          flexGrow: 1,
        }}>
          <Link to={`/properties/${property._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
             {property.title}
          </Link>
        </h3>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.3rem',
          color: colors.charcoalDark,
          fontSize: '0.9rem',
          marginBottom: '1rem',
        }}>
          <MapPin size={14} />
          {property.location?.city || 'N/A'}, {property.location?.state || 'N/A'}
        </div>
        
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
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
        
        {/* Send Order Button - Only visible if logged in and not the seller */}
        {user && property.user?._id !== user?._id && !isSeller && ( 
           <button 
             onClick={() => handleSendOrder(property._id)} // Call new order function
             style={{
               marginTop: '1rem',
               padding: '0.75rem',
               backgroundColor: colors.mintMedium,
               color: colors.white,
               border: 'none',
               borderRadius: '0.5rem',
               fontWeight: '600',
               cursor: 'pointer',
               transition: 'background-color 0.2s',
               display: 'flex',
               alignItems: 'center',
               justifyContent: 'center',
               gap: '0.5rem',
             }}
             className="inquiry-btn"
           >
             <Send size={16}/>
             Send Order
           </button>
        )}
        {/* Note for Anonymous/Seller View */}
        {!user && (
            <p style={{marginTop: '1rem', fontSize: '0.8rem', color: colors.charcoalMedium, textAlign: 'center'}}>
                Log in as a buyer to send an order.
            </p>
        )}
      </div>
    </div>
  );
};

export default PropertyCard;