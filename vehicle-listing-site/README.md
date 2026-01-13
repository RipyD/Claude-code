# Vehicle Listing Website

A clean, anonymous vehicle listing website for selling cars, planes, and helicopters built with Node.js and Express.

## Features

- **Anonymous Listings**: No user authentication required - quick and easy posting
- **Multiple Vehicle Types**: Support for cars, planes, and helicopters
- **Clean Interface**: Modern, responsive design that works on all devices
- **Real-time Filtering**: Filter listings by vehicle type
- **Simple CRUD Operations**: Create, Read, and Delete listings
- **SQLite Database**: Lightweight, file-based database requiring no setup

## Screenshots

The website features:
- Clean, modern interface with gradient header
- Color-coded vehicle type badges (Car/Plane/Helicopter)
- Filterable listings by vehicle type
- Responsive design for mobile and desktop
- Anonymous posting (no login required)

## Tech Stack

- **Backend**: Node.js + Express.js
- **Database**: SQLite3
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Styling**: Clean, modern responsive design

## Features

- **Anonymous Listings**: No authentication required
- **Multiple Vehicle Types**: Cars, Planes, and Helicopters
- **Clean Interface**: Modern, responsive design
- **Easy Filtering**: Filter by vehicle type
- **Simple CRUD Operations**: Create, Read, and Delete listings
- **Mobile Responsive**: Works great on all devices

## Installation

1. Navigate to the project directory:
```bash
cd vehicle-listing-site
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

Start the server:
```bash
npm start
```

For development with auto-restart:
```bash
npm run dev
```

The application will run on `http://localhost:3000`

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Click "+ Post a Listing" to create a new vehicle listing
3. Fill out the form with vehicle details
4. Submit to add it to the marketplace
5. Browse listings by clicking filter buttons (All, Cars, Planes, Helicopters)
6. Delete listings with the delete button

## API Endpoints

### Get all vehicles
```
GET /api/vehicles
Query params: ?type=car|plane|helicopter (optional)
```

### Get single vehicle
```
GET /api/vehicles/:id
```

### Create vehicle listing
```
POST /api/vehicles
Content-Type: application/json

{
  "type": "car|plane|helicopter",
  "make": "string",
  "model": "string",
  "year": number,
  "price": number,
  "mileage": number (optional),
  "hours": number (optional),
  "description": "string",
  "contact": "string",
  "location": "string"
}
```

### Delete a listing
```bash
DELETE /api/vehicles/:id
```

## Features

- **Anonymous Listings**: No registration required to post or browse
- **Multi-vehicle Support**: Cars, planes, and helicopters
- **Clean Interface**: Modern, responsive design
- **Filtering**: Filter by vehicle type
- **Full CRUD Operations**: Create, read, and delete listings
- **SQLite Database**: Lightweight, serverless database
- **Responsive Design**: Works on desktop and mobile devices

## Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: SQLite3
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **No Authentication**: Completely anonymous posting

## API Endpoints

### GET /api/vehicles
Get all vehicle listings or filter by type.

Query Parameters:
- `type` (optional): Filter by vehicle type (car, plane, helicopter)

Example: `GET /api/vehicles?type=car`

### GET /api/vehicles/:id
Get a single vehicle listing by ID.

### POST /api/vehicles
Create a new vehicle listing.

Required fields:
- type (car, plane, or helicopter)
- make
- model
- year
- price
- contact

Optional fields:
- mileage (for cars)
- hours (for planes/helicopters)
- description
- location

### DELETE /api/vehicles/:id
Delete a vehicle listing by ID.

## Features

- **Clean, Modern UI**: Responsive design that works on all devices
- **Anonymous Listings**: No user accounts required - post and delete listings freely
- **Multiple Vehicle Types**: Support for cars, planes, and helicopters
- **Smart Filtering**: Filter listings by vehicle type
- **Real-time Updates**: See listings immediately after posting
- **Simple & Fast**: No authentication required, quick listing creation

## Technology Stack

- **Backend**: Node.js + Express
- **Database**: SQLite3
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Design**: Clean, modern, responsive UI

## Project Structure

```
vehicle-listing-site/
├── server/
│   └── index.js          # Express server and API routes
├── database/
│   ├── db.js             # Database configuration
│   └── vehicles.db       # SQLite database (created automatically)
├── public/
│   ├── index.html        # Main HTML page
│   ├── css/
│   │   └── styles.css    # Styling
│   └── js/
│       └── app.js        # Client-side JavaScript
└── package.json
```

## Features

- **Anonymous Listings**: No user authentication required
- **Multiple Vehicle Types**: Support for cars, planes, and helicopters
- **Clean Interface**: Modern, responsive design
- **Filter by Type**: Easily browse by vehicle category
- **Full CRUD**: Create, read, and delete listings
- **SQLite Database**: Lightweight and portable database

## API Endpoints

### Get All Vehicles
```
GET /api/vehicles
Query params: ?type=car|plane|helicopter (optional)
```

### Get Single Vehicle
```
GET /api/vehicles/:id
```

### Create Listing
```
POST /api/vehicles
Content-Type: application/json

{
  "type": "car|plane|helicopter",
  "make": "string",
  "model": "string",
  "year": number,
  "price": number,
  "mileage": number (optional),
  "hours": number (optional),
  "description": "string",
  "contact": "string",
  "location": "string"
}
```

### Delete Listing
```
DELETE /api/vehicles/:id
```

Deletes a listing by ID.

## Project Structure

```
vehicle-listing-site/
├── database/
│   ├── db.js              # Database setup and connection
│   └── vehicles.db        # SQLite database (auto-created)
├── public/
│   ├── css/
│   │   └── styles.css     # Styling
│   ├── js/
│   │   └── app.js         # Client-side JavaScript
│   └── index.html         # Main HTML page
├── server/
│   └── index.js           # Express.js server
└── package.json
```

## Features

- **Anonymous Listings**: No user authentication required - anyone can post
- **Three Vehicle Types**: Cars, Planes, and Helicopters
- **Clean UI**: Modern, responsive design
- **Filtering**: Filter listings by vehicle type
- **Full CRUD**: Create and delete listings
- **Persistent Storage**: SQLite database for storing listings
- **No Authentication**: Anonymous posting for simplicity

## API Endpoints

### GET /api/vehicles
Get all vehicles or filter by type
- Query params: `?type=car|plane|helicopter` (optional)
- Returns: `{ vehicles: [] }`

### GET /api/vehicles/:id
Get a single vehicle by ID

### POST /api/vehicles
Create a new vehicle listing
- Required fields: type, make, model, year, price, contact
- Optional fields: mileage, hours, description, location

### DELETE /api/vehicles/:id
Delete a vehicle listing

## Features

- **Anonymous Listings**: No user authentication required
- **Multi-Vehicle Support**: Cars, planes, and helicopters
- **Clean UI**: Modern, responsive design
- **Filter by Type**: Easily browse by vehicle category
- **Full CRUD**: Create and delete listings
- **SQLite Database**: Lightweight, serverless database
- **Responsive Design**: Works on desktop and mobile

## Tech Stack

- **Backend**: Node.js + Express
- **Database**: SQLite
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **No framework dependencies** for the frontend

## Getting Started

1. Navigate to the project directory:
   ```bash
   cd vehicle-listing-site
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```

4. Open your browser and visit:
   ```
   http://localhost:3000
   ```

## Development Mode

For auto-reload during development:

```bash
npm run dev
```

## Features

- **Anonymous Listings**: No authentication required
- **Multi-Vehicle Support**: Cars, planes, and helicopters
- **Clean UI**: Modern, responsive design
- **Easy Filtering**: Filter by vehicle type
- **Quick Actions**: Post and delete listings with ease
- **Contact Info**: Direct contact information for each listing
- **Detailed Information**: Mileage, flight hours, location, and more

## API Endpoints

### Get All Vehicles
```
GET /api/vehicles
Query params: ?type=car|plane|helicopter (optional)
```

### Get Single Vehicle
```
GET /api/vehicles/:id
```

### Create Listing
```
POST /api/vehicles
Body: {
  type: string (required),
  make: string (required),
  model: string (required),
  year: number (required),
  price: number (required),
  mileage: number (optional),
  hours: number (optional),
  description: string (optional),
  contact: string (required),
  location: string (optional)
}
```

### Delete Listing
```
DELETE /api/vehicles/:id
```

## Database

The application uses SQLite with a simple schema:

- **vehicles** table
  - id (PRIMARY KEY)
  - type (car, plane, helicopter)
  - make
  - model
  - year
  - price
  - mileage (for cars)
  - hours (for planes/helicopters)
  - description
  - contact
  - location
  - created_at

Database file is automatically created at `database/vehicles.db`

## Project Structure

```
vehicle-listing-site/
├── public/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── app.js
│   └── index.html
├── server/
│   └── index.js
├── database/
│   ├── db.js
│   └── vehicles.db (auto-generated)
├── package.json
└── README.md
```

## Technologies Used

- **Node.js**: JavaScript runtime
- **Express**: Web framework
- **SQLite3**: Embedded database
- **Body-Parser**: Parse request bodies

## License

MIT
