# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
You can also try [the experimental native React Compiler support in plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md#rust-react-compiler) by using `compiler: true` in the plugin options instead of using the Babel plugin.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# Automobile Parts Website

A modern and responsive website for an automobile and machinery parts business, showcasing quality motorcycle parts, engine components, machine parts, tyres, batteries, and accessories.

The website helps customers explore available products and make enquiries directly through WhatsApp.

## Features

- **Home Page** – Business introduction, hero section, and featured products.
- **About Us** – Information about the company, its mission, and vision.
- **Product Catalogue** – Browse available automobile and machine parts.
- **Product Enquiries** – Contact the business directly through WhatsApp about specific products.
- **Contact Page** – Business contact information and enquiry options.
- **Responsive Design** – Optimised for desktop, tablet, and mobile devices.
- **Modern UI** – Premium industrial design with a dark theme and gold accents.

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- WhatsApp Click-to-Chat Integration

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Chizorom92/automobileparts.git
```

### 2. Navigate to the Project Folder

```bash
cd automobileparts
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the website.

## Project Structure

```text
automobileparts/
│
├── public/
│
├── src/
│   ├── Components/
│   │   ├── Navbar/
│   │   ├── Footer/
│   │   ├── Product/
│   │   └── ContactCTA/
│   │
│   ├── Data/
│   │   └── Product.js
│   │
│   ├── Pages/
│   │   ├── Home.jsx
│   │   └── About.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── package.json
└── README.md
```

## Product Categories

- Motorcycle Parts
- Engine Parts
- Machine Components
- Electrical Parts
- Tyres and Batteries
- Accessories

## Customer Enquiries

Customers can enquire about products directly through WhatsApp using the enquiry buttons available on product listings.

## Contributing

Contributions and suggestions are welcome. Feel free to fork the repository and submit a pull request.

## License

This project is currently maintained as a business website. Licensing details can be added as required.
