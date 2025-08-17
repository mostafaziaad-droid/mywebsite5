# Fashion Store - Complete E-commerce Website

A fully responsive clothing e-commerce website built with HTML, CSS, and JavaScript. Features include product categories for women, men, and children with casual, formal, and streetwear options, plus a fully functional shopping cart.

## Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Product Categories**: 
  - Women, Men, and Kids sections
  - Casual, Formal, and Streetwear clothing types
- **Shopping Cart**: Add/remove items with persistent storage
- **Category Filtering**: Filter products by type (Casual, Formal, Street)
- **Modern UI**: Clean, professional design with hover effects
- **Product Details**: Each item includes image, name, price, and description

## Files Structure

```
fashion-store/
├── index.html      # Main HTML file
├── style.css       # Complete styling
├── script.js       # Shopping cart functionality
└── README.md       # This file
```

## How to Use in Visual Studio Code

### Method 1: Direct Copy-Paste

1. **Open Visual Studio Code**
2. **Create a new folder** for your project (e.g., "fashion-store")
3. **Create these files** in your project folder:
   - `index.html`
   - `style.css`
   - `script.js`

4. **Copy the code** from each file provided here into your VS Code files

### Method 2: Using VS Code Terminal

1. **Open VS Code Terminal** (Ctrl+` or View → Terminal)
2. **Navigate to your desired directory**:
   ```bash
   cd path/to/your/projects
   ```
3. **Create project folder**:
   ```bash
   mkdir fashion-store
   cd fashion-store
   ```
4. **Create files**:
   ```bash
   code index.html style.css script.js
   ```

### Method 3: Using File Explorer

1. **Create a new folder** on your desktop called "fashion-store"
2. **Right-click** on the folder and select "Open with Code"
3. **Create new files**:
   - Click the "New File" icon in VS Code Explorer
   - Name them `index.html`, `style.css`, and `script.js`
   - Copy the provided code into each file

## Running the Website

### Option 1: Live Server Extension (Recommended)

1. **Install Live Server extension** in VS Code:
   - Go to Extensions (Ctrl+Shift+X)
   - Search for "Live Server"
   - Install by Ritwick Dey
2. **Right-click** on `index.html`
3. **Select "Open with Live Server"**
4. **Your website will open** in your default browser at `http://localhost:5500`

### Option 2: Direct Browser Opening

1. **Save all files** (Ctrl+S)
2. **Right-click on `index.html`**
3. **Select "Open with Live Server"** or **"Reveal in File Explorer"**
4. **Double-click `index.html`** to open in your browser

### Option 3: Using Python (if installed)

1. **Open terminal in VS Code**
2. **Navigate to project folder**:
   ```bash
   cd path/to/fashion-store
   ```
3. **Start server**:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```
4. **Open browser** and go to `http://localhost:8000`

## Customization Guide

### Changing Colors
Edit `style.css` and modify these variables:
- Primary color: `#e74c3c` (red)
- Secondary color: `#2c3e50` (dark blue)

### Adding New Products
1. **Find product images** on Unsplash or similar
2. **Add new product cards** in `index.html`:
   ```html
   <div class="product-card" data-category="casual">
       <img src="your-image-url" alt="Product Name">
       <div class="product-info">
           <h3>Product Name</h3>
           <p class="price">$XX.XX</p>
           <p class="description">Product description</p>
           <button class="add-to-cart" data-id="unique-id" data-name="Product Name" data-price="XX.XX">Add to Cart</button>
       </div>
   </div>
   ```

### Changing Product Images
Replace the Unsplash URLs in `index.html` with your own image URLs or local images.

## Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Troubleshooting

### Images not loading?
- Check your internet connection (images use Unsplash CDN)
- Replace with local images if needed

### Cart not working?
- Ensure JavaScript is enabled in your browser
- Check browser console for errors (F12 → Console)

### Styling issues?
- Clear browser cache (Ctrl+Shift+R)
- Check if all files are in the same folder
- Verify file names match exactly (case-sensitive)

## Next Steps

To enhance this website further, you could:
1. Add a contact form
2. Implement user accounts
3. Add payment processing
4. Create an admin panel
5. Add product search functionality
6. Implement product reviews
7. Add size/color selection
8. Create wishlist functionality

## Support

If you encounter any issues or need help customizing the website, feel free to modify the code as needed. The structure is designed to be easily expandable and customizable.
