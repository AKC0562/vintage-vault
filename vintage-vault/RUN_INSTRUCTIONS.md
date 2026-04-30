# Running the E-Commerce Platform

The application has been successfully updated to integrate with the ASOS RapidAPI, complete with a fallback dummy data service, and a frontend `localStorage` cart.

## 1. Setup Environment Variables
To use real RapidAPI data, you need an API key from RapidAPI (ASOS).
1. Go to `backend/.env` (create if it doesn't exist).
2. Add the following line:
   ```env
   RAPIDAPI_KEY=your_rapidapi_key_here
   ```
*If you do not provide an API key, the backend service automatically falls back to dynamically simulated dummy data so you can test features without interruption!*

## 2. Start the Backend Server
```bash
cd backend
# Optional: Ensure dependencies are installed
# pip install -r requirements.txt
python manage.py runserver
``` 

## 3. Start the Frontend App
```bash
cd frontend
# optional: Install dependencies
# npm install
npm start
```

## Features Delivered:
- **API Integration:** Seamless handling of the ASOS `/products/v2/list` API with resilient fallback simulation in `backend/products/services.py`.
- **Product Transformation:** Prefixed product names with "Vintage ", converted prices to rounded INR (x 83.50 base rate), and handled fallback image structures.
- **Cart System:** Migrated entirely stateful user Cart to responsive `localStorage`. The cart dynamically handles new products straight from the ASOS API without relying on existing database models.
- **Search & Filters:** Integrated search bar queries straight into RapidAPI requests.
- **UI Enhancements:** Enabled Myntra-style hover effects, spinner loaders, and responsive UI.
