import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';
import { ShoppingCart, User, LogOut, MessageCircle } from 'lucide-react';

const Layout = ({ children }) => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const totalQuantity = useSelector((state) => state.cart?.totalQuantity || 0);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <Link to="/" className="text-2xl font-extrabold text-indigo-600 tracking-tighter flex items-center gap-2">
                <span className="bg-indigo-600 text-white px-2 py-1 rounded-lg">S</span>
                Sagar Mart
              </Link>
            </div>
            
            <div className="flex items-center space-x-6">
              <Link to="/products" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">
                Shop
              </Link>
              
              <Link to="/cart" className="text-gray-600 hover:text-indigo-600 relative transition-colors">
                <ShoppingCart className="w-6 h-6" />
                {totalQuantity > 0 && (
                  <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {totalQuantity}
                  </span>
                )}
              </Link>

              {isAuthenticated ? (
                <div className="flex items-center space-x-4">
                  <Link to="/orders" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">
                    My Orders
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-gray-600 hover:text-red-600 transition-colors flex items-center gap-2"
                  >
                    <LogOut className="w-5 h-5" />
                    <span className="hidden sm:block">Logout</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link to="/login" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">
                    Login
                  </Link>
                  <Link to="/signup" className="bg-indigo-600 text-white px-4 py-2 rounded-full font-medium hover:bg-indigo-700 transition-colors shadow-md hover:shadow-lg">
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow w-full">
        {children}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-auto relative z-10">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 text-sm font-medium">
            &copy; 2026 Sagar Mart. All rights reserved. Built with 3D & Spring Boot.
          </p>
        </div>
      </footer>

      {/* Global WhatsApp Enquire Widget */}
      <a
        href="https://api.whatsapp.com/send?phone=917259343920&text=Hi!%20I%20have%20an%20enquiry%20about%20Sagar%20Mart."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-xl hover:bg-green-600 transition-all duration-300 hover:scale-110 z-50 flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-8 h-8" />
      </a>
    </div>
  );
};

export default Layout;
