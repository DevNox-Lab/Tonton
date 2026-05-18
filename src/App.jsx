import { CartProvider } from './context/CartContext.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import LateNight from './components/LateNight.jsx';
import MenuSection from './components/MenuSection.jsx';
import OrderingFlow from './components/OrderingFlow.jsx';
import Reservation from './components/Reservation.jsx';
import Reviews from './components/Reviews.jsx';
import SocialFeed from './components/SocialFeed.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <LateNight />
          <MenuSection />
          <OrderingFlow />
          <Reservation />
          <Reviews />
          <SocialFeed />
          <Contact />
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}
