# 🌱 PlantShop - E-commerce Demo Website

A modern, responsive e-commerce website built specifically for **automated testing demonstrations** and **QA/SDET portfolio projects**. This plant shop website features a complete shopping experience with cart functionality, product catalogs, and individual product pages.

## 🎯 Purpose

This website was designed as a **testing playground** for demonstrating:
- Automated testing skills (Selenium, Playwright, Cypress, etc.)
- API testing capabilities
- Responsive design testing
- Cross-browser compatibility testing
- Performance testing
- Accessibility testing

## 🚀 Live Demo

Visit the live site: [PlantShop Demo Website](https://anna-dosev.github.io/demo-plant-website/)

## ✨ Features

### 🛍️ E-commerce Functionality
- **Homepage** with featured products and hero section
- **Products page** displaying all 10 plant options
- **Individual product pages** with detailed information
- **Shopping cart** with add/remove/update functionality
- **Local storage persistence** for cart data
- **Responsive design** optimized for mobile and desktop

### 🌿 Product Catalog
10 different houseplants with detailed care information:
1. **Monstera Deliciosa** - $24.99
2. **Fiddle Leaf Fig** - $39.99  
3. **Snake Plant** - $19.99
4. **Rubber Plant** - $29.99
5. **Golden Pothos** - $15.99
6. **Peace Lily** - $22.99
7. **ZZ Plant** - $27.99
8. **Spider Plant** - $12.99
9. **Aloe Vera** - $18.99
10. **Heart-Leaf Philodendron** - $16.99

### 🔧 Testing-Friendly Features
- **Data attributes** (`data-testid`) on all interactive elements
- **Consistent URL structure** for easy navigation testing
- **Predictable element IDs** and class names
- **Form inputs** with proper labels and validation
- **State management** with localStorage
- **Error handling** and user feedback
- **Clean HTML structure** for reliable element selection

## 🏗️ Technical Stack

- **Frontend**: Pure HTML5, CSS3, Vanilla JavaScript
- **Styling**: Responsive CSS with Flexbox and Grid
- **Icons**: Emoji-based plant representations
- **Storage**: Browser localStorage for cart persistence
- **Hosting**: GitHub Pages ready

## 📁 Project Structure

```
demo-website/
├── index.html              # Homepage
├── products.html           # Product catalog page
├── cart.html              # Shopping cart page
├── product-1.html         # Individual product pages
├── product-2.html         # (product-1.html through 
├── ...                    #  product-10.html)
├── product-10.html        
├── styles.css             # All styling
├── script.js              # Cart functionality & interactions
└── README.md              # This file
```

## 🚀 Quick Start

### Option 1: Fork this Repository
1. Click the "Fork" button at the top of this repository
2. Clone your fork: `git clone https://github.com/YOUR-USERNAME/demo-plant-website.git`
3. Open `index.html` in your browser or serve with a local server

### Option 2: Download and Use
1. Download the ZIP file or clone this repository
2. Extract files to your desired location
3. Open `index.html` in any modern web browser

### Option 3: Local Server (Recommended)
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000`

## 🧪 Testing Scenarios

This website supports comprehensive testing scenarios:

### 🔍 Functional Testing
- [ ] Homepage navigation and featured products
- [ ] Product catalog browsing and filtering
- [ ] Individual product page details
- [ ] Add to cart functionality
- [ ] Cart quantity updates (increase/decrease)
- [ ] Remove items from cart
- [ ] Clear entire cart
- [ ] Cart persistence across page refreshes
- [ ] Checkout process (demo mode)

### 📱 Responsive Testing
- [ ] Mobile viewport (320px - 768px)
- [ ] Tablet viewport (769px - 1024px)
- [ ] Desktop viewport (1025px+)
- [ ] Navigation menu behavior
- [ ] Product grid responsiveness
- [ ] Cart layout adaptation

### 🎨 UI/UX Testing
- [ ] Color contrast and accessibility
- [ ] Button hover states
- [ ] Loading animations
- [ ] Success/error messages
- [ ] Form validation
- [ ] Image loading and fallbacks

### ⚡ Performance Testing
- [ ] Page load times
- [ ] JavaScript execution
- [ ] CSS rendering
- [ ] Image optimization
- [ ] Local storage operations

## 🛠️ Testing Tools Integration

### Selenium WebDriver Example
```python
from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()
driver.get("http://localhost:8000")

# Test adding item to cart
add_button = driver.find_element(By.CSS_SELECTOR, '[data-testid="featured-product-1"] .add-to-cart-btn')
add_button.click()

# Verify cart count updated
cart_count = driver.find_element(By.ID, "cart-count")
assert cart_count.text == "1"
```

### Playwright Example
```javascript
const { test, expect } = require('@playwright/test');

test('add item to cart', async ({ page }) => {
  await page.goto('http://localhost:8000');
  
  // Add first featured product to cart
  await page.click('[data-testid="featured-product-1"] .add-to-cart-btn');
  
  // Check cart count
  const cartCount = await page.textContent('#cart-count');
  expect(cartCount).toBe('1');
});
```

### Cypress Example
```javascript
describe('PlantShop E-commerce', () => {
  it('should add items to cart', () => {
    cy.visit('/')
    
    // Add item to cart
    cy.get('[data-testid="featured-product-1"]')
      .find('.add-to-cart-btn')
      .click()
    
    // Verify cart count
    cy.get('#cart-count').should('contain', '1')
  })
})
```

## 🎓 Learning Resources

Perfect for practicing:
- **Web automation** with Selenium, Playwright, or Cypress
- **API testing** concepts (local storage as data layer)
- **Responsive design testing** across devices
- **Performance testing** with tools like Lighthouse
- **Accessibility testing** with axe-core or similar tools
- **Cross-browser testing** across Chrome, Firefox, Safari, Edge

## 🤝 Contributing

Feel free to fork this project and customize it for your own testing needs! Some ideas:

- Add more products or categories
- Implement user authentication
- Add product search and filtering
- Include form validation examples
- Add more complex user interactions
- Integrate with testing frameworks

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙋‍♀️ Questions or Issues?

If you're using this for your own testing demos and run into issues, feel free to:
- Open an issue on GitHub
- Fork the project and make improvements
- Share your testing implementations!

---

**Happy Testing!** 🧪✨

*This project was created to help QA professionals and developers practice automated testing skills in a realistic e-commerce environment.*