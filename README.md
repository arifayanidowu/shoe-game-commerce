# ShoeStore - E-commerce Website

A modern, responsive e-commerce website built with Next.js, shadcn/ui, and Tailwind CSS for selling premium footwear.

## 🚀 Features

- **Modern Design**: Clean, responsive UI built with shadcn/ui components
- **Product Catalog**: Browse and search through shoe collections
- **Shopping Cart**: Add items, manage quantities, and checkout
- **User Accounts**: Profile management and order history
- **Responsive Layout**: Mobile-first design that works on all devices
- **Category Filtering**: Browse shoes by type (Running, Casual, Formal, etc.)
- **Search Functionality**: Find products quickly with search and filters

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **TypeScript**: Full type safety
- **Form Handling**: React Hook Form with Zod validation

## 📁 Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── account/           # User account management
│   ├── cart/              # Shopping cart
│   ├── products/          # Product catalog
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # Reusable components
│   ├── layout/            # Layout components (Header, Footer, etc.)
│   ├── product/           # Product-related components
│   └── ui/                # shadcn/ui components
├── lib/                   # Utility functions and types
└── styles/                # Additional styling
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd shoe-store
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📱 Pages

- **Homepage** (`/`): Hero section, featured products, and categories
- **Products** (`/products`): Complete product catalog with filtering
- **Cart** (`/cart`): Shopping cart with order summary
- **Account** (`/account`): User profile and order management

## 🎨 Components

### Layout Components
- `Header`: Navigation, search, and cart icon
- `Footer`: Company info, links, and newsletter signup
- `Hero`: Main homepage banner with call-to-action

### Product Components
- `ProductCard`: Individual product display with add to cart
- `FeaturedProducts`: Showcase of highlighted products
- `Categories`: Browse shoes by category

### UI Components
- All shadcn/ui components (Button, Card, Input, etc.)
- Custom styling with Tailwind CSS

## 🔧 Customization

### Colors and Theme
The project uses CSS variables for theming. Customize colors in `src/app/globals.css`:

```css
:root {
  --primary: 222.2 47.4% 11.2%;
  --primary-foreground: 210 40% 98%;
  /* ... other color variables */
}
```

### Adding New Components
1. Create components in the appropriate directory under `src/components/`
2. Import and use them in your pages
3. Follow the existing component patterns and styling

## 📦 Adding shadcn/ui Components

To add new shadcn/ui components:

```bash
npx shadcn@latest add <component-name>
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on push

### Other Platforms
The project can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- AWS Amplify
- Docker containers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

If you encounter any issues or have questions:
1. Check the [Next.js documentation](https://nextjs.org/docs)
2. Review [shadcn/ui documentation](https://ui.shadcn.com/)
3. Open an issue in the repository

## 🔮 Future Enhancements

- [ ] User authentication and authorization
- [ ] Payment processing integration
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Advanced filtering and sorting
- [ ] Inventory management
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] Multi-language support
- [ ] PWA capabilities

---

Built with ❤️ using Next.js, shadcn/ui, and Tailwind CSS
