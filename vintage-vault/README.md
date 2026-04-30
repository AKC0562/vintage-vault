# SM Couture - E-Commerce Platform
## A Myntra-inspired vintage and traditional Indian fashion e-commerce application

---

## 📋 Project Overview

**SM Couture** is a full-stack e-commerce platform inspired by Myntra but focused exclusively on vintage and traditional Indian wear. The application provides a modern, responsive shopping experience with features like product browsing, wishlists, shopping cart, checkout, and payment integration.

### Key Features
- ✨ Clean, modern UI with vintage aesthetic
- 👥 User authentication (JWT-based)
- 🛍️ Product browsing and filtering
- ❤️ Wishlist management
- 🛒 Shopping cart
- 💳 Secure payment (Razorpay integration)
- 📦 Order management
- 📱 Fully responsive design
- ⚡ Fast and optimized performance

---

## 🏗️ Technology Stack

### **Frontend**
- **React.js** 18+ - UI library
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first styling
- **Zustand** - State management
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **React Icons** - Icon library

### **Backend**
- **Django** 4.2 - Web framework
- **Django REST Framework** - API development
- **JWT (Simple JWT)** - Authentication
- **MongoDB** - NoSQL Database with MongoEngine ODM
- **PyMongo** - MongoDB Python driver
- **Razorpay** - Payment gateway
- **CORS Headers** - Cross-origin requests

---

## 📁 Project Structure

```
sm-couture/
├── backend/
│   ├── sm_couture_backend/
│   │   ├── __init__.py
│   │   ├── settings.py         # Django configuration
│   │   ├── urls.py             # Main URL configuration
│   │   └── wsgi.py             # WSGI application
│   ├── products/               # Products app
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   ├── admin.py
│   │   └── management/
│   │       └── commands/
│   │           └── load_products.py
│   ├── users/                  # Users app
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── urls.py
│   ├── cart/                   # Cart app
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── urls.py
│   ├── orders/                 # Orders app
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── urls.py
│   ├── payments/               # Payments app
│   │   ├── views.py
│   │   └── urls.py
│   ├── manage.py
│   └── requirements.txt
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/         # React components
    │   │   ├── Navbar.jsx
    │   │   ├── ProductCard.jsx
    │   │   ├── SkeletonLoader.jsx
    │   │   ├── Modal.jsx
    │   │   └── ToastProvider.jsx
    │   ├── pages/              # Page components
    │   │   ├── HomePage.jsx
    │   │   ├── ProductListPage.jsx
    │   │   ├── ProductDetailPage.jsx
    │   │   ├── CartPage.jsx
    │   │   ├── WishlistPage.jsx
    │   │   ├── LoginPage.jsx
    │   │   ├── SignupPage.jsx
    │   │   ├── CheckoutPage.jsx
    │   │   └── OrdersPage.jsx
    │   ├── services/           # API services
    │   │   ├── api.js          # Axios configuration
    │   │   └── apiService.js   # API endpoints
    │   ├── store/              # State management
    │   │   └── useStore.js     # Zustand stores
    │   ├── styles/             # CSS files
    │   │   ├── navbar.css
    │   │   ├── productCard.css
    │   │   ├── home.css
    │   │   ├── cart.css
    │   │   ├── checkout.css
    │   │   ├── auth.css
    │   │   └── ...
    │   ├── config/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.js
    │   └── index.css
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- **Python** 3.8+
- **Node.js** 14+
- **MongoDB** 5.0+ (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cloud)
- **Git**

### Backend Setup

#### 1. Clone the repository
```bash
cd backend
```

#### 2. Create and activate virtual environment
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

#### 3. Install dependencies
```bash
pip install -r requirements.txt
```

#### 4. Configure environment variables
Create a `.env` file in the backend directory:
```env
SECRET_KEY=your-secret-key-here
DEBUG=True
MONGODB_URI=mongodb://localhost:27017/sm_couture
MONGODB_NAME=sm_couture
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

#### 5. Setup MongoDB
**Option A: Local MongoDB**
```bash
# macOS
brew install mongodb-community
brew services start mongodb-community

# Verify connection
mongosh mongodb://localhost:27017/sm_couture
```

**Option B: MongoDB Atlas (Cloud)**
- Create account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
- Create cluster and get connection string
- Update MONGODB_URI in .env

#### 6. Create superuser
```bash
python manage.py createsuperuser
```

#### 7. Start the backend server
```bash
python manage.py runserver
```

Backend will be available at: **http://localhost:8000**

---

### Frontend Setup

#### 1. Navigate to frontend directory
```bash
cd frontend
```

#### 2. Install dependencies
```bash
npm install
```

#### 3. Configure environment variables
Create a `.env` file in the frontend directory:
```env
REACT_APP_API_URL=http://localhost:8000/api
```

#### 4. Start the development server
```bash
npm start
```

Frontend will be available at: **http://localhost:3000**

---

## 📚 API Documentation

### Authentication Endpoints
```
POST   /api/token/                 # Get JWT tokens
POST   /api/token/refresh/         # Refresh access token
GET    /api/users/profile/         # Get user profile
PUT    /api/users/update_profile/  # Update user profile
POST   /api/users/register/        # Register new user
```

### Products Endpoints
```
GET    /api/products/              # List products (with filters)
GET    /api/products/{id}/         # Get product details
GET    /api/categories/            # List categories
POST   /api/products/{id}/add_review/     # Add product review
GET    /api/products/wishlist/     # Get wishlist
POST   /api/products/{id}/toggle_wishlist/  # Toggle wishlist
```

### Cart Endpoints
```
GET    /api/cart/                  # Get cart
POST   /api/cart/add/              # Add to cart
PUT    /api/cart/update/           # Update cart item
DELETE /api/cart/remove/           # Remove from cart
DELETE /api/cart/clear/            # Clear cart
```

### Orders Endpoints
```
POST   /api/orders/create_order/   # Create order
GET    /api/orders/orders_list/    # Get orders list
GET    /api/orders/{id}/order_detail/  # Get order details
POST   /api/orders/{id}/cancel_order/  # Cancel order
POST   /api/orders/{id}/update_status/ # Update order status
```

### Payment Endpoints
```
POST   /api/payments/create/       # Create payment
POST   /api/payments/verify/       # Verify payment
POST   /api/payments/refund/       # Refund payment
```

---

## 🔐 Authentication

The application uses **JWT (JSON Web Token)** for authentication:

1. User logs in with credentials
2. Server returns `access_token` and `refresh_token`
3. Tokens are stored in localStorage
4. Each API request includes the access token in headers
5. Token is automatically refreshed when expired

---

## 💳 Payment Integration

### Razorpay Setup
1. Sign up at [Razorpay](https://razorpay.com)
2. Get your API keys
3. Add keys to backend environment variables
4. The frontend automatically handles payment flow

### Payment Flow
1. User adds items to cart
2. User proceeds to checkout
3. Order is created in the system
4. Razorpay payment modal opens
5. User completes payment
6. Payment is verified and order is confirmed

---

## 📦 Database Models

### User
- Custom user model with additional fields (phone, address, etc.)

### Product
- Category, Brand, Name, Description
- Price, Discount, Rating
- Stock, Fabric, Care Instructions
- Condition (Vintage/Traditional/Neo-Vintage)

### Category
- Saree, Kurta, Lehenga, Sherwani

### Cart & CartItem
- User shopping cart with items and quantities

### Order & OrderItem
- Order details, items, shipping address
- Payment status, order status

### Wishlist
- User's saved products

### Review
- Product reviews with ratings

---

## 🎨 UI/UX Features

### Design Elements
- **Color Palette**: Beige, Brown, Off-white, Earthy tones
- **Fonts**: Playfair Display (headings), Poppins (body)
- **Responsive**: Mobile, Tablet, Desktop
- **Animations**: Smooth transitions and hover effects
- **Loading States**: Skeleton loaders for better UX

### Pages
1. **Home** - Hero banner, featured products, categories
2. **Product List** - Grid layout with filters, sorting
3. **Product Detail** - Images, description, reviews, add to cart
4. **Cart** - Item management, order summary
5. **Wishlist** - Saved items
6. **Checkout** - Shipping, payment
7. **Orders** - Order history
8. **Auth** - Login/Signup

---

## 🧪 Testing

### Backend Testing
```bash
python manage.py test
```

### Frontend Testing
```bash
npm test
```

---

## 🚨 Error Handling

The application includes comprehensive error handling:
- Form validation
- API error responses
- Network error handling
- Loading states
- Toast notifications for user feedback

---

## 📱 Responsive Design

All pages are fully responsive:
- **Desktop**: 1024px+
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px

---

## 🔒 Security Features

- JWT authentication
- CORS configuration
- Password hashing (Django built-in)
- XSS protection
- CSRF protection
- Secure API endpoints

---

## 🚀 Deployment

### Backend (Heroku/AWS/Digital Ocean)
1. Update `settings.py` for production
2. Set `DEBUG = False`
3. Configure allowed hosts
4. Use environment variables
5. Set up MongoDB (use MongoDB Atlas for cloud)
6. Configure connection pool for production workload
7. Collect static files
8. Deploy

### Frontend (Vercel/Netlify/AWS S3)
1. Build the app: `npm run build`
2. Deploy the `build` folder
3. Configure API endpoint
4. Enable CORS

---

## 📝 Sample Product Categories

- **Sarees** - Kanjivaram, Banarasi, Cotton
- **Kurtas** - Printed, Embroidered, Traditional
- **Lehengas** - Festive, Wedding, Traditional
- **Sherwanis** - Premium, Traditional, Formal

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

---

## 📄 License

This project is open source and available under the MIT License.

---

## 📧 Support

For support, email support@vintagevault.com or create an issue in the repository.

---

## 🎯 Future Enhancements

- [ ] Advanced search with filters
- [ ] Product recommendations
- [ ] Rating and reviews system
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Inventory management
- [ ] Multi-language support
- [ ] Mobile app (React Native)
- [ ] Analytics dashboard
- [ ] Social media integration

---

## 📊 Performance Optimizations

- Image optimization
- Code splitting
- Lazy loading
- Caching strategies
- Database indexing
- API pagination

---

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Django Documentation](https://www.djangoproject.com)
- [Django REST Framework](https://www.django-rest-framework.org)
- [MongoDB Documentation](https://www.mongodb.com/docs)
- [MongoEngine ODM](http://docs.mongoengine.org/)
- [Razorpay Integration](https://razorpay.com/docs)

---

**Happy Shopping! 🎉**

*Discover the beauty of vintage and traditional Indian fashion with SM Couture.*
