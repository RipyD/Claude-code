# Vehicle Listing Website

A clean, modern vehicle listing website for showcasing cars, planes, and helicopters for sale.

## Features

- **Clean Design**: Minimalist interface with no branding, focused on vehicle listings
- **Photo Galleries**: Interactive photo galleries with thumbnail navigation and keyboard controls
- **Vehicle Categories**: Filter by All Vehicles, Cars, Planes, or Helicopters
- **Detailed Specifications**: Comprehensive specs for each vehicle type
- **Contact Form**: Easy-to-use contact form for inquiries
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## How to Use

### Quick Start (Mac)
```bash
cd vehicle-listing
./open-mac.sh
```

### Manual Method
1. Open `index.html` in any modern web browser
2. Browse all vehicles or filter by category using the navigation buttons
3. Click "View Photos" to open the photo gallery
4. Click "Contact Seller" to inquire about a vehicle
5. Use arrow keys to navigate photos in the gallery

## File Structure

```
vehicle-listing/
├── index.html       # Main HTML structure
├── styles.css       # All styling and responsive design
├── script.js        # JavaScript functionality and vehicle data
├── open-mac.sh      # Mac launcher script
└── README.md        # This file
```

## Vehicle Data

The website includes sample listings for:
- **4 Cars**: High-performance and luxury vehicles
- **4 Planes**: From personal aircraft to business jets
- **4 Helicopters**: Executive and personal helicopters

## Customization

To add or modify vehicles, edit the `vehicles` array in `script.js`:

```javascript
const vehicles = [
    {
        id: 1,
        category: 'car', // 'car', 'plane', or 'helicopter'
        name: 'Vehicle Name',
        price: '$100,000',
        images: ['url1', 'url2', ...],
        specs: {
            'Spec Name': 'Value',
            ...
        },
        description: 'Vehicle description'
    },
    ...
];
```

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## Technical Details

- Pure HTML, CSS, and vanilla JavaScript
- No external dependencies
- Uses Unsplash images for demo purposes
- Fully client-side (no server required)

## Contact Form

The contact form currently logs data to the console. To enable actual email functionality, integrate with a backend service or email API.

## License

Free to use and modify as needed.
