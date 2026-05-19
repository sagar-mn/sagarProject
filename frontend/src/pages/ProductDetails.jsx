import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Star, MessageCircle, ChevronRight, ChevronDown, CheckCircle } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('description');
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomStyle, setZoomStyle] = useState({});
  const [addedToCart, setAddedToCart] = useState(false);
  
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProductData = async () => {
      setLoading(true);
      window.scrollTo(0, 0);
      try {
        const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
        setProduct(response.data);
        
        // Fetch related products in the same category
        if (response.data?.category) {
          const relatedRes = await axios.get(`https://fakestoreapi.com/products/category/${response.data.category}`);
          // Filter out the current product and take up to 4
          setRelatedProducts(relatedRes.data.filter(p => p.id !== parseInt(id)).slice(0, 4));
        }
      } catch (error) {
        console.error('Error fetching product details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProductData();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart(product));
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 3000);
    }
  };

  const handleMouseMove = (e) => {
    if (!isZoomed) return;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: 'scale(2.5)'
    });
  };

  const handleMouseEnter = () => setIsZoomed(true);
  const handleMouseLeave = () => {
    setIsZoomed(false);
    setZoomStyle({});
  };

  const getWhatsAppLink = () => {
    if (!product) return '#';
    const message = `Hi! I am interested in "${product.title}" ($${product.price}). Could you provide more details?`;
    return `https://api.whatsapp.com/send?phone=917259343920&text=${encodeURIComponent(message)}`;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <h2 className="text-2xl font-bold text-gray-700">Product not found.</h2>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <nav className="flex text-sm text-gray-500 mb-8" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            <li className="inline-flex items-center">
              <Link to="/" className="hover:text-indigo-600 transition-colors">Home</Link>
            </li>
            <li>
              <div className="flex items-center">
                <ChevronRight className="w-4 h-4 mx-1" />
                <Link to="/products" className="hover:text-indigo-600 transition-colors">Products</Link>
              </div>
            </li>
            <li>
              <div className="flex items-center">
                <ChevronRight className="w-4 h-4 mx-1" />
                <span className="capitalize">{product.category}</span>
              </div>
            </li>
            <li>
              <div className="flex items-center">
                <ChevronRight className="w-4 h-4 mx-1" />
                <span className="text-gray-900 font-medium truncate max-w-[200px]">{product.title}</span>
              </div>
            </li>
          </ol>
        </nav>

        {/* Main Product Section */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            
            {/* Image Section */}
            <div className="p-8 md:p-12 flex items-center justify-center bg-white border-r border-gray-100">
              <div 
                className="relative w-full h-[400px] md:h-[500px] rounded-xl overflow-hidden cursor-zoom-in"
                onMouseMove={handleMouseMove}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-contain transition-transform duration-200 ease-out"
                  style={zoomStyle}
                />
              </div>
            </div>

            {/* Details Section */}
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <p className="text-sm text-indigo-600 font-bold uppercase tracking-wider mb-2">{product.category}</p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight mb-4">{product.title}</h1>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center bg-indigo-50 px-3 py-1 rounded-full text-indigo-700 font-bold text-sm">
                  <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" /> 
                  {product.rating?.rate || '4.5'} ({product.rating?.count || 0} reviews)
                </div>
                <span className="text-green-600 font-medium flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 mr-1" /> In Stock
                </span>
              </div>

              <div className="text-4xl font-black text-gray-900 mb-8">${product.price}</div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button 
                  onClick={handleAddToCart}
                  className={`flex-1 py-4 px-8 rounded-xl font-bold text-lg flex items-center justify-center transition-all duration-300 ${addedToCart ? 'bg-green-500 text-white shadow-lg shadow-green-200' : 'bg-gray-900 text-white hover:bg-indigo-600 hover:shadow-xl hover:shadow-indigo-200 active:scale-95'}`}
                >
                  {addedToCart ? (
                    <>
                      <CheckCircle className="w-6 h-6 mr-2" /> Added to Cart!
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-6 h-6 mr-2" /> Add to Cart
                    </>
                  )}
                </button>
                <a 
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-4 px-8 rounded-xl font-bold text-lg flex items-center justify-center border-2 border-green-500 text-green-600 hover:bg-green-50 transition-all duration-300 active:scale-95"
                >
                  <MessageCircle className="w-6 h-6 mr-2" /> Enquire Now
                </a>
              </div>

              {/* Accordion / Tabs */}
              <div className="border-t border-gray-100 pt-6 mt-auto">
                <div className="flex space-x-6 border-b border-gray-200 mb-6">
                  {['description', 'shipping', 'returns'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`pb-3 font-semibold capitalize transition-colors relative ${activeTab === tab ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-800'}`}
                    >
                      {tab}
                      {activeTab === tab && (
                        <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" />
                      )}
                    </button>
                  ))}
                </div>
                
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="text-gray-600 leading-relaxed min-h-[120px]"
                  >
                    {activeTab === 'description' && (
                      <p>{product.description}</p>
                    )}
                    {activeTab === 'shipping' && (
                      <ul className="list-disc pl-5 space-y-2">
                        <li>Free standard shipping on orders over $50.</li>
                        <li>Express delivery available (1-2 business days).</li>
                        <li>International shipping varies by location.</li>
                      </ul>
                    )}
                    {activeTab === 'returns' && (
                      <ul className="list-disc pl-5 space-y-2">
                        <li>30-day return policy for unused items in original packaging.</li>
                        <li>Free return shipping for defective products.</li>
                        <li>Refunds processed within 5-7 business days after inspection.</li>
                      </ul>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link 
                  to={`/product/${relatedProduct.id}`} 
                  key={relatedProduct.id}
                  className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                >
                  <div className="h-48 overflow-hidden relative mb-4 flex justify-center items-center">
                    <img
                      src={relatedProduct.image}
                      alt={relatedProduct.title}
                      className="max-h-full object-contain group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 line-clamp-2 mb-2">{relatedProduct.title}</h3>
                  <span className="text-lg font-black text-indigo-600">${relatedProduct.price}</span>
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ProductDetails;
