import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { ShoppingCart, Star } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { Link } from 'react-router-dom';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Fetching from FakeStore API to get a robust realistic product catalog
        const response = await axios.get('https://fakestoreapi.com/products');
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">Shop The Collection</h1>
            <p className="text-lg text-gray-500">Premium products imported directly for you.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col group border border-gray-100"
            >
              <Link to={`/product/${product.id}`} className="block relative">
                <div className="h-64 overflow-hidden relative bg-white p-6 flex justify-center items-center">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="max-h-full object-contain group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2 py-1 rounded-full text-xs font-bold text-gray-700 flex items-center gap-1 shadow-sm">
                    <Star className="w-3 h-3 text-yellow-400 fill-current" /> {product.rating?.rate || '4.5'}
                  </div>
                </div>
                <div className="px-6 pt-6">
                  <p className="text-xs text-indigo-600 font-bold uppercase tracking-wider mb-2">{product.category}</p>
                  <h3 className="text-lg font-bold text-gray-900 line-clamp-2 leading-snug hover:text-indigo-600 transition-colors">{product.title}</h3>
                </div>
              </Link>
              <div className="px-6 pb-6 mt-4 flex-grow flex flex-col justify-end">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-gray-900">${product.price}</span>
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      handleAddToCart(product);
                    }}
                    className="bg-gray-900 text-white p-3 rounded-xl hover:bg-indigo-600 transition-colors transform active:scale-95 z-10 relative"
                  >
                    <ShoppingCart className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
