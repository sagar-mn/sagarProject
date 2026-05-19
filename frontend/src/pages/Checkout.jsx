import { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowLeft, Lock } from 'lucide-react';
import { clearCart } from '../store/cartSlice';
import axios from 'axios';

// Use Stripe Test Key
const stripePromise = loadStripe('pk_test_TYooMQauvdEDq54NiTphI7jx');

const CheckoutForm = ({ totalAmount, onSuccess, cartItems }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState(false);
  const token = useSelector(state => state.auth.token);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);
    
    try {
      const items = cartItems.map(item => ({
        productId: item.id,
        quantity: item.quantity
      }));
      
      await axios.post('http://localhost:8080/api/orders', { items }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setProcessing(false);
      onSuccess();
    } catch (err) {
      setProcessing(false);
      setError(err.response?.data?.message || 'Failed to place order. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
        <label className="block text-sm font-medium text-gray-700 mb-4">Credit Card Details</label>
        <div className="bg-white p-4 rounded-xl border border-gray-300 shadow-sm">
          <CardElement options={{
            style: {
              base: {
                fontSize: '16px',
                color: '#1f2937',
                '::placeholder': { color: '#9ca3af' },
              },
              invalid: { color: '#ef4444' },
            },
            hidePostalCode: true
          }}/>
        </div>
        <p className="mt-4 text-xs text-gray-500 flex items-center gap-1">
          <Lock className="w-3 h-3" /> Payments are securely processed by Stripe. Use 4242 4242 4242 4242 for testing.
        </p>
      </div>

      {error && <div className="text-red-500 text-sm font-medium">{error}</div>}

      <button
        type="submit"
        disabled={!stripe || processing}
        className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_10px_20px_-10px_rgba(79,70,229,0.5)]"
      >
        {processing ? 'Processing...' : `Pay $${(totalAmount * 1.08).toFixed(2)}`}
      </button>
    </form>
  );
};

const Checkout = () => {
  const [success, setSuccess] = useState(false);
  const cartItems = useSelector(state => state.cart.items);
  const totalAmount = useSelector(state => state.cart.totalAmount);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSuccess = () => {
    setSuccess(true);
    dispatch(clearCart());
  };

  if (cartItems.length === 0 && !success) {
    navigate('/cart');
    return null;
  }

  if (success) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-gray-50 px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-10 rounded-3xl shadow-xl text-center max-w-md w-full border border-gray-100"
        >
          <div className="flex justify-center mb-6">
            <CheckCircle className="w-24 h-24 text-green-500" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Payment Successful!</h2>
          <p className="text-gray-600 mb-8 font-medium">Thank you for shopping at Sagar Mart. Your premium products are on their way.</p>
          <Link to="/" className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition-colors shadow-md hover:shadow-lg">
            Return to Home
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/cart" className="inline-flex items-center gap-2 text-gray-500 hover:text-indigo-600 font-medium mb-8 transition-colors">
          <ArrowLeft className="w-5 h-5" /> Back to Cart
        </Link>
        
        <h1 className="text-4xl font-extrabold text-gray-900 mb-10 tracking-tight">Checkout</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Order Summary */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
              <ul className="divide-y divide-gray-100 mb-6 max-h-64 overflow-y-auto">
                {cartItems.map(item => (
                  <li key={item.id} className="py-4 flex justify-between items-center gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gray-50 rounded-lg p-1 border border-gray-100">
                        <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900 line-clamp-1">{item.name}</p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <p className="text-sm font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                  </li>
                ))}
              </ul>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-600"><span>Subtotal</span><span className="font-medium text-gray-900">${totalAmount.toFixed(2)}</span></div>
                <div className="flex justify-between text-gray-600"><span>Tax (8%)</span><span className="font-medium text-gray-900">${(totalAmount * 0.08).toFixed(2)}</span></div>
                <div className="border-t border-gray-200 pt-3 mt-3 flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-black text-indigo-600">${(totalAmount * 1.08).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Payment</h2>
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
              <Elements stripe={stripePromise}>
                <CheckoutForm totalAmount={totalAmount} onSuccess={handleSuccess} cartItems={cartItems} />
              </Elements>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
