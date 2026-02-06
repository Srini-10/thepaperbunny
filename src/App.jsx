import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import NavigationBar from './components/layout/NavigationBar';
import Footer from './components/layout/Footer';
import CartDrawer from './components/cart/CartDrawer';
import HomePage from './pages/HomePage';
import ProductListingPage from './pages/ProductListingPage';
import ProductDetailPage from './pages/ProductDetailPage';
import WishlistPage from './pages/WishlistPage';
import NewArrivalsPage from './pages/NewArrivalsPage';
import SalePage from './pages/SalePage';

function App() {
  return (
    <Router>
      <div className="App min-h-screen bg-cream">
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 2000,
            style: {
              background: '#2C3E50',
              color: '#fff',
              borderRadius: '8px',
            },
          }}
        />

        <NavigationBar />

        <main className="min-h-[calc(100vh-80px)]">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/new" element={<NewArrivalsPage />} />
            <Route path="/sale" element={<SalePage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/product/:productId" element={<ProductDetailPage />} />
            <Route path="/:category" element={<ProductListingPage />} />
            <Route path="/:category/:subcategory" element={<ProductListingPage />} />
          </Routes>
        </main>

        <Footer />
        <CartDrawer />
      </div>
    </Router>
  );
}

export default App;
