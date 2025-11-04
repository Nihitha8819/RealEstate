/*
|--------------------------------------------------------------------------
| 1. IMPORTS & INITIALIZATION
|--------------------------------------------------------------------------
*/
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const helmet = require('helmet'); // Added for security headers
const morgan = require('morgan'); // Added for request logging
const { Schema, model } = mongoose;

// Load environment variables from .env file
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/realestate';
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key_123';

/*
|--------------------------------------------------------------------------
| 2. MIDDLEWARE
|--------------------------------------------------------------------------
*/
// Enable Cross-Origin Resource Sharing (CORS)
app.use(cors());
// Enable Express to parse JSON in request bodies
app.use(express.json());
// Add security headers
app.use(helmet());
// Add request logging (only in development)
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

/*
|--------------------------------------------------------------------------
| 3. DATABASE CONNECTION
|--------------------------------------------------------------------------
*/
const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB Connected successfully');
  } catch (err) {
    console.error(`MongoDB Connection Error: ${err.message}`);
    process.exit(1); // Exit process with failure
  }
};

/*
|--------------------------------------------------------------------------
| 4. DATABASE MODELS
|--------------------------------------------------------------------------
*/

// --- USER MODEL ---
const userSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
  },
  role: {
    type: String,
    enum: ['user', 'seller'],
    default: 'user',
  },
}, { timestamps: true });

// Password Hashing Middleware: Runs before saving a user
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Helper method to compare passwords
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = model('User', userSchema);

// --- PROPERTY MODEL ---
const propertySchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: {
    type: String,
    enum: ['for-sale', 'for-rent'],
    required: true,
  },
  type: { type: String, required: true }, // e.g., 'apartment', 'house'
  status: {
    type: String,
    enum: ['available', 'sold', 'rented'],
    default: 'available',
  },
  views: {
    type: Number,
    default: 0
  },

  // Nested Location Object
  location: {
    city: { type: String, required: true },
    state: { type: String, required: true },
    address: { type: String },
    airportDistance: { type: Number },
    busStandDistance: { type: Number },
    hospitalDistance: { type: Number },
    schoolDistance: { type: Number },
    railwayStationDistance: { type: Number },
  },

  // Nested Specifications Object
  specifications: {
    bhk: { type: String },
    bathrooms: { type: Number },
    area: { type: Number }, // in sq. ft.
    facingDirection: { type: String },
    yearBuilt: { type: Number },
    totalFloors: { type: Number },
    propertyOnFloor: { type: Number },
    furnishingStatus: { type: String, enum: ['unfurnished', 'semi-furnished', 'furnished'] },
    sanitationLevel: { type: String },
  },

  // Nested Dimensions Object
  dimensions: {
    masterBedroomLength: { type: Number },
    masterBedroomWidth: { type: Number },
    livingRoomLength: { type: Number },
    livingRoomWidth: { type: Number },
  },

  // Nested Amenities Object
  amenities: {
    parking: { type: Boolean, default: false },
    elevator: { type: Boolean, default: false },
    powerBackup: { type: Boolean, default: false },
    swimmingPool: { type: Boolean, default: false },
    gym: { type: Boolean, default: false },
    security: { type: Boolean, default: false },
    waterSupply: { type: String },
  },

  // Simple array of image URLs (for now)
  images: [{
    url: { type: String }
  }],

}, { timestamps: true });

const Property = model('Property', propertySchema);

/*
|--------------------------------------------------------------------------
| 5. AUTHENTICATION & AUTHORIZATION MIDDLEWARE
|--------------------------------------------------------------------------
*/

// --- Helper function to generate a JWT ---
const generateToken = (id) => {
  return jwt.sign({ id }, JWT_SECRET, {
    expiresIn: '30d', // Token expires in 30 days
  });
};

// --- Protect Routes Middleware ---
const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];
      
      // Verify token
      const decoded = jwt.verify(token, JWT_SECRET);
      
      // Get user from the token (and exclude password)
      req.user = await User.findById(decoded.id).select('-password');
      
      if (!req.user) {
        return res.status(401).json({ message: 'Not authorized, user not found' });
      }
      
      next();
    } catch (error) {
      console.error(error);
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }
  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// --- Check for Seller Role Middleware ---
const isSeller = (req, res, next) => {
  if (req.user && req.user.role === 'seller') {
    next();
  } else {
    res.status(403).json({ message: 'Not authorized as a seller' });
  }
};

/*
|--------------------------------------------------------------------------
| 6. API ROUTES
|--------------------------------------------------------------------------
*/

// --- Test Route ---
app.get('/', (req, res) => {
  res.send('Real Estate Backend API is running...');
});

// --- AUTH ROUTES ---
// POST /api/auth/register
app.post('/api/auth/register', async (req, res, next) => { // Added 'next'
  const { name, email, password, role } = req.body;
  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || 'user', // Default to 'user' if role not provided
    });

    if (user) {
      res.status(201).json({
        data: {
          token: generateToken(user._id),
          user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
          }
        }
      });
    } else {
      return res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    next(error); // Pass error to the central handler
  }
});

// POST /api/auth/login
app.post('/api/auth/login', async (req, res, next) => { // Added 'next'
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (user && (await user.comparePassword(password))) {
      res.json({
        data: {
          token: generateToken(user._id),
          user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
          }
        }
      });
    } else {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    next(error); // Pass error to the central handler
  }
});

// --- USER ROUTES ---
// GET /api/users/me (Get current user profile)
app.get('/api/users/me', protect, async (req, res) => {
  // req.user is already populated by the 'protect' middleware
  res.status(200).json({ data: { user: req.user } });
});


// --- PROPERTY ROUTES ---

// POST /api/properties/create (Create a new property)
// Protected: Only sellers can access this
app.post('/api/properties/create', protect, isSeller, async (req, res, next) => { // Added 'next'
  try {
    const propertyData = req.body;
    const property = new Property({
      ...propertyData,
      user: req.user._id, // Set the owner to the logged-in seller
    });
    
    const createdProperty = await property.save();
    res.status(201).json({ data: { property: createdProperty } });
  } catch (error) {
    next(error); // Pass error to the central handler
  }
});

// GET /api/properties (Get all properties with filters)
// Public: Anyone can access
app.get('/api/properties', async (req, res, next) => { // Added 'next'
  try {
    const { 
      category, 
      type, 
      bhk, 
      furnishingStatus, 
      facingDirection,
      minPrice, 
      maxPrice, 
      minArea 
    } = req.query;

    let filter = {};

    // Build the filter object based on query params
    if (category && category !== 'all') filter.category = category;
    if (type && type !== 'all') filter.type = type;
    if (bhk && bhk !== 'all') filter['specifications.bhk'] = bhk;
    if (furnishingStatus && furnishingStatus !== 'all') filter['specifications.furnishingStatus'] = furnishingStatus;
    if (facingDirection && facingDirection !== 'all') filter['specifications.facingDirection'] = facingDirection;

    // Price range
    if (minPrice || maxPrice) {
  t.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    
    // Min Area
    if (minArea) {
      filter['specifications.area'] = { $gte: Number(minArea) };
    }

    const properties = await Property.find(filter).sort({ createdAt: -1 }); // Sort by newest first
    res.json({ data: { properties } });
  } catch (error) {
    next(error); // Pass error to the central handler
  }
});

// GET /api/properties/user/my-properties (Get properties for the logged-in seller)
// Protected: Only sellers can access
app.get('/api/properties/user/my-properties', protect, isSeller, async (req, res, next) => { // Added 'next'
  try {
    const properties = await Property.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ data: { properties } });
  } catch (error) {
    next(error); // Pass error to the central handler
V
  }
});

// GET /api/properties/:id (Get a single property by ID)
// Public: Anyone can access
app.get('/api/properties/:id', async (req, res, next) => { // Added 'next'
  try {
    // Find property and increment its view count
    const property = await Property.findByIdAndUpdate(
      req.params.id, 
      { $inc: { views: 1 } }, // Increment views by 1
      { new: true } // Return the updated document
    ).populate('user', 'name email'); // Populate seller's name and email

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
s
    }
    res.json({ data: { property } });
  } catch (error) {
    next(error); // Pass error to the central handler
g
  }
});

// DELETE /api/properties/:id (Delete a property)
// Protected: Only the seller who *owns* the property can delete
app.delete('/api/properties/:id', protect, isSeller, async (req, res, next) => { // Added 'next'
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Check if the logged-in user is the owner
    if (property.user.toString() !== req.user._id.toString()) {
Click
      return res.status(401).json({ message: 'User not authorized to delete this property' });
    }

    await property.deleteOne();
    res.json({ message: 'Property removed' });

  } catch (error) {
    next(error); // Pass error to the central handler
  }
});

// PUT /api/properties/:id (Update a property)
// Protected: Only the seller who *owns* the property can update
app.put('/api/properties/:id', protect, isSeller, async (req, res, next) => { // Added 'next'
  try {
    let property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
  Working
  }

    // Check if the logged-in user is the owner
    if (property.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'User not authorized to update this property' });
    }

    const updatedProperty = await Property.findByIdAndUpdate(
      req.params.id,
      req.body, // The new data from the form
      { new: true, runValidators: true } // Return the updated doc and run schema validators
    );

    res.json({ data: { property: updatedProperty } });
  } catch (error) {
    next(error); // Pass error to the central handler
  }
});

/*
|--------------------------------------------------------------------------
| 7. ERROR HANDLING MIDDLEWARE (Added)
|--------------------------------------------------------------------------
*/

// Custom 404 Not Found handler
const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

// Custom central error handler
const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message;

  // Handle Mongoose Bad ObjectId (CastError)
  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    statusCode = 404;
    message = 'Resource not found';
  }

  res.status(statusCode).json({
    message: message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

// Apply error handlers
app.use(notFound);
app.use(errorHandler);


/*
|--------------------------------------------------------------------------
| 8. START SERVER
|--------------------------------------------------------------------------
*/
// Connect to DB and then start the server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  });
});

