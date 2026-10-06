# 🏡 Tony Estate Co. — Property Website

> A modern real-estate property showcase built with **React, Vite, and Tailwind CSS**, designed to present luxury properties in Bali through an elegant, interactive, and responsive web interface.

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![ESLint](https://img.shields.io/badge/ESLint-9-4B32C3?logo=eslint&logoColor=white)](https://eslint.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 📖 About

**Tony Estate Co.** is a frontend real-estate website concept focused on showcasing premium properties in Bali.

The project was built as a responsive single-page application where visitors can explore featured properties, view property information, browse multiple images, and access a contact section.

The design combines **luxury real-estate aesthetics** with warm orange and amber gradients, large property photography, responsive layouts, and interactive property details.

### 🎯 Project Goals

- Create a visually appealing real-estate landing page.
- Showcase multiple property listings in an organized interface.
- Provide an interactive property detail experience.
- Practice component-based development with React.
- Implement responsive layouts using Tailwind CSS.
- Build a clean frontend architecture that can later be connected to a real backend/API.

---

## ✨ Features

### 🌅 Luxury Hero Section

The homepage opens with a full-screen property image and a luxury-focused hero section:

- Full-screen background image
- "Where Luxury Meets Lifestyle" headline
- Bali-focused real-estate messaging
- Location search interface
- Property type selector
- Featured locations:
  - Canggu
  - Ubud
  - Jimbaran

> The search controls are currently UI elements and are not connected to a property filtering/search API.

### 🏠 Featured Properties

The website displays a collection of property listings with:

- Property image
- Price
- Property title
- Location
- Number of bedrooms
- Number of bathrooms
- Property size
- Interactive hover effects
- Favorite button UI

The current dataset contains **12 sample properties**.

### 🔍 Property Details Modal

Clicking a property opens an interactive modal containing:

- Large property image
- Property title
- Price
- Location
- Description
- Bedrooms
- Bathrooms
- Property size
- Favorite button
- Multiple property images
- Previous/next image navigation
- Image counter
- Contact Agent button

The modal is implemented as a reusable React component.

### ❤️ Favorite Interaction

Properties include a favorite/heart interaction in both the property card and property detail modal.

The current favorite state is local to the component and is not persisted to a database.

### 📞 Contact CTA

A dedicated call-to-action section encourages visitors to contact the real-estate team:

> **Ready to Find Your Dream Home?**

### 🦶 Footer

The footer includes:

- Company information
- Quick links
- Contact information
- Social media icons
- Copyright information

---

## 🖥️ Preview

The website uses a luxury-inspired visual direction:

```
┌─────────────────────────────────────────────────────┐
│                                                     │
│          WHERE LUXURY MEETS LIFESTYLE              │
│     Exclusive estates in Bali                      │
│                                                     │
│     [ Search Location ] [ Type ] [ Search ]        │
│                                                     │
├─────────────────────────────────────────────────────┤
│                                                     │
│              FEATURED PROPERTIES                    │
│                                                     │
│     ┌────────┐  ┌────────┐  ┌────────┐             │
│     │ Image  │  │ Image  │  │ Image  │             │
│     │ Villa  │  │ Villa  │  │ House  │             │
│     └────────┘  └────────┘  └────────┘             │
│                                                     │
├─────────────────────────────────────────────────────┤
│                                                     │
│          READY TO FIND YOUR DREAM HOME?            │
│                                                     │
├─────────────────────────────────────────────────────┤
│                    FOOTER                           │
└─────────────────────────────────────────────────────┘
```

---

## 🧰 Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | Component-based UI development |
| **Vite 7** | Development server and production bundler |
| **Tailwind CSS 3** | Responsive styling and utility classes |
| **React Icons 5** | Property, navigation, and social icons |
| **JavaScript ES Modules** | Application logic |
| **ESLint 9** | Code quality and linting |
| **PostCSS** | CSS processing |

---

## 🏗️ Architecture

The project uses a simple component-based React architecture:

```
                    ┌──────────────────┐
                    │      App.jsx     │
                    │  Application Root│
                    └────────┬─────────┘
                             │
             ┌───────────────┼────────────────┐
             │               │                │
             ▼               ▼                ▼
        ┌─────────┐   ┌──────────────┐   ┌─────────┐
        │  Home   │   │   Featured   │   │ Contact │
        │ Section │   │  Properties  │   │   CTA   │
        └─────────┘   └──────┬───────┘   └─────────┘
                              │
                              ▼
                     ┌────────────────┐
                     │ Property Modal │
                     │ Property Detail│
                     └────────────────┘
                              │
                              ▼
                     ┌────────────────┐
                     │ properties.jsx │
                     │ Property Data  │
                     └────────────────┘
```

---

## 📁 Project Structure

```
property-web/
├── public/
│   ├── homeImage.jpg
│   ├── img1.jpg
│   ├── img2.jpg
│   ├── img3.jpg
│   ├── ...
│   └── img12.jpg
│
├── src/
│   ├── components/
│   │   ├── Contact.jsx
│   │   ├── FeaturedProperties.jsx
│   │   ├── Footer.jsx
│   │   ├── Home.jsx
│   │   └── PropertyModal.jsx
│   │
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   └── properties.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

### Component Responsibilities

| Component | Responsibility |
|---|---|
| `App.jsx` | Main application state and component composition |
| `Home.jsx` | Hero section and property search UI |
| `FeaturedProperties.jsx` | Property listing cards |
| `PropertyModal.jsx` | Detailed property viewer and image carousel |
| `Contact.jsx` | Contact call-to-action section |
| `Footer.jsx` | Footer, contact information, and social links |
| `properties.jsx` | Static property dataset |

---

## 🏘️ Property Data

Property data is currently stored locally in:

```
src/properties.jsx
```

Each property follows a structure similar to:

```js
{
  id: 1,
  image: image1,
  price: "$950,000",
  title: "Elegant Coastal Villa",
  location: "123 Jimbaran, Jimbaran",
  description: "An elegant coastal villa with panoramic ocean views...",
  beds: 4,
  baths: 3,
  sqft: 2800,
  images: [image3, image4, image5, image6]
}
```

This structure makes it straightforward to replace the sample data with data from a backend API in the future.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- **Node.js** — LTS recommended
- **npm**

Check your environment:

```bash
node --version
npm --version
```

### 1. Clone the Repository

```bash
git clone https://github.com/tonypradipta/property-web.git
cd property-web
```

The repository's default branch is:

```
property-web
```

If needed:

```bash
git checkout property-web
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

Vite will start the local development server, normally at:

```
http://localhost:5173
```

### 4. Build for Production

```bash
npm run build
```

The production build will be generated in:

```
dist/
```

### 5. Preview Production Build

```bash
npm run preview
```

---

## 🧪 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite development server |
| `npm run build` | Build the application for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

---

## 🎨 Customization

### Add or Edit Properties

Modify:

```
src/properties.jsx
```

Add new property objects to the `properties` array.

### Change Property Images

Property images are located in:

```
public/
```

Update the image imports inside:

```
src/properties.jsx
```

### Change Hero Image

The homepage uses:

```
public/homeImage.jpg
```

Replace this image to change the main hero background.

### Customize Colors

The current visual identity primarily uses:

- Orange
- Amber
- Yellow
- Gray
- White

Most styling is defined directly with Tailwind utility classes inside the React components.

### Customize Company Information

Update the company details inside:

```
src/components/Footer.jsx
```

This includes:

- Company name
- Location
- Email
- Phone number
- Social media links

---

## 🔮 Future Improvements

This project is currently a frontend prototype. Some useful next steps would be:

- [ ] Connect property data to a REST API
- [ ] Implement functional property search
- [ ] Add filtering by location
- [ ] Add filtering by property type
- [ ] Add price range filtering
- [ ] Implement persistent favorites
- [ ] Add property detail routes
- [ ] Add real contact/lead submission
- [ ] Add agent profiles
- [ ] Add authentication for agents/admins
- [ ] Add property management dashboard
- [ ] Add database integration
- [ ] Add map/location integration
- [ ] Add image optimization
- [ ] Add automated testing

---

## 🔐 Current Limitations

This repository is primarily a **frontend demonstration/prototype**.

The following functionality is currently UI-only:

- Property search
- Property type selection
- Favorite persistence
- Contact Agent action
- Contact Us action
- Property data management
- Social media links

Property information is stored locally in JavaScript rather than retrieved from a backend service.

---

## 🌍 Deployment

Because this project uses Vite, it can be deployed to most static hosting platforms.

Build the application:

```bash
npm run build
```

Then deploy:

```
dist/
```

Possible deployment platforms include:

- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages
- Any static web server

---

## 🤝 Contributing

This project is primarily a personal/portfolio project, but improvements and suggestions are welcome.

### Development Workflow

1. Fork the repository.
2. Create a new branch:

```bash
git checkout -b feature/your-feature
```

3. Install dependencies:

```bash
npm install
```

4. Make your changes.
5. Run validation:

```bash
npm run lint
npm run build
```

6. Commit your changes:

```bash
git commit -m "feat: improve property experience"
```

7. Push the branch:

```bash
git push origin feature/your-feature
```

8. Open a Pull Request.

---

## 📄 License

This project is licensed under the **MIT License**.

See the `LICENSE` file for more information.

---

## 👨‍💻 Author

### Tony Pradipta

Web developer and technology enthusiast based in Bali, Indonesia.

- GitHub: [@tonypradipta](https://github.com/tonypradipta)
- Repository: [property-web](https://github.com/tonypradipta/property-web)

---

<p align="center">
  <strong>🏡 Tony Estate Co.</strong>
</p>

<p align="center">
  Where Luxury Meets Lifestyle.
</p>

<p align="center">
  Built with ❤️ using React + Vite + Tailwind CSS
</p>
