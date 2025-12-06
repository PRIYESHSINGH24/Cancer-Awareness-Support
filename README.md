# Cancer Awareness & Support Website

A responsive, compassionate web platform dedicated to cancer awareness and support.

## Features

✨ **Landing Page**
- Eye-catching hero section with banner image
- Clear mission statement and call-to-action
- Attractive statistics cards highlighting key information

📧 **Contact Form**
- Simple, user-friendly form for inquiries
- Fields: Name, Email, Subject, Message
- Form validation and success feedback
- No backend required (form data logged to console)

🌟 **Daily Inspiration**
- Real-time quotes fetched from [Quotable API](https://quotable.io/)
- "Get Another Quote" button for continuous inspiration
- Fallback quote included for offline functionality

📱 **Responsive Design**
- Mobile-first approach
- Fully responsive layout for all screen sizes
- Smooth navigation and interactions

## Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables and Grid/Flexbox
- **JavaScript (ES6+)** - Dynamic functionality and API integration
- **Public API** - Quotable API for real-time quotes

## File Structure

```
.
├── index.html      # Main HTML file with page structure
├── styles.css      # Complete styling with responsive design
├── script.js       # JavaScript for interactivity and API calls
└── README.md       # This file
```

## Quick Start

1. **Open the website:**
   - Simply open `index.html` in your web browser
   - No server or installation required

2. **Features:**
   - Navigate using the sticky navigation bar
   - Scroll through different sections
   - Click "Get in Touch" to see the contact form
   - Click "Get Another Quote" for inspiration
   - Fill out and submit the contact form to see validation in action

## Browser Compatibility

- Chrome/Edge (recommended)
- Firefox
- Safari
- Mobile browsers

## Features in Detail

### Hero Section
- Beautiful banner image
- Inspirational headline and tagline
- Call-to-action button with smooth scrolling

### About Section
- Clear mission statement
- Three key statistics displayed in attractive cards
- Responsive grid layout

### Daily Inspiration
- Fetches real quotes from the Quotable API
- Button to load new quotes
- Elegant card design with smooth transitions

### Contact Form
- Name, Email, Subject, and Message fields
- Client-side validation
- Success/error feedback
- Form reset on successful submission
- Graceful error handling

### Footer
- Copyright and mission statement
- Dark, professional appearance

## Customization

- **Colors:** Edit the CSS variables in `:root` in `styles.css`
- **Content:** Modify text and links in `index.html`
- **Banner Image:** Replace the image URL in the hero section
- **Contact Info:** Update email, phone, and hours in the contact section

## Notes

- The contact form uses client-side only validation. For production, connect to a backend service to store submissions.
- The quote API is rate-limited. A fallback quote is included for offline or rate-limit scenarios.
- All styling is mobile-responsive and tested on various screen sizes.

## Future Enhancements

- Backend integration for form submissions
- User authentication and account management
- Resource library with cancer information
- Community forum or discussion board
- Email notifications
- Multi-language support

---

**Dedicated to hope, healing, and community.**
