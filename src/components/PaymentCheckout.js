import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import axios from 'axios';
import { toast } from 'react-toastify';
import { DollarSign, CheckCircle, XCircle, Info, Loader, ArrowLeft } from 'lucide-react';

const API_URL = 'http://127.0.0.1:5000';

const PaymentCheckout = ({ user }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const stripe = useStripe();
    const elements = useElements();

    const [auctionId, setAuctionId] = useState(null);
    const [auctionTitle, setAuctionTitle] = useState('');
    const [bidAmount, setBidAmount] = useState(0);
    const [convenienceFeePercentage] = useState(0.03); // Fixed 3% fee
    const [convenienceFeeAmount, setConvenienceFeeAmount] = useState(0);
    const [totalAmount, setTotalAmount] = useState(0);
    const [clientSecret, setClientSecret] = useState('');
    const [loading, setLoading] = useState(true); // Start loading as we fetch client secret
    const [paymentStatus, setPaymentStatus] = useState(null); // 'success', 'failed', 'processing'
    const [stripeError, setStripeError] = useState(null); // To display Stripe errors

    useEffect(() => {
        if (!user) {
            toast.error("You must be logged in to access the payment page.");
            navigate('/login');
            return;
        }

        if (location.state) {
            const { auctionId, auctionTitle, amount } = location.state;
            setAuctionId(auctionId);
            setAuctionTitle(auctionTitle);
            setBidAmount(amount);

            // Fetch PaymentIntent from backend
            const createPaymentIntent = async () => {
                setLoading(true);
                setStripeError(null);
                try {
                    const response = await axios.post(`${API_URL}/api/payment/create-payment-intent`, {
                        auction_id: auctionId, // Pass auction_id to backend for metadata
                        amount: amount, // Send original bid amount
                        auction_title: auctionTitle
                    });
                    setClientSecret(response.data.clientSecret);
                    setConvenienceFeeAmount(response.data.convenienceFee);
                    setTotalAmount(response.data.finalAmount);
                } catch (error) {
                    console.error("Error creating payment intent:", error);
                    toast.error("Failed to set up payment. " + (error.response?.data?.error || "Please try again."));
                    setStripeError(error.response?.data?.error || "Payment setup failed.");
                    navigate(`/auction/${auctionId}`); // Go back if payment setup fails
                } finally {
                    setLoading(false);
                }
            };
            createPaymentIntent();
        } else {
            toast.error("No auction details provided for payment. Redirecting...");
            navigate('/calendar'); // Redirect if no state is found
        }
    }, [location.state, navigate, user, convenienceFeePercentage]);


    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        setPaymentStatus('processing');
        setStripeError(null);

        if (!stripe || !elements || !clientSecret) {
            setLoading(false);
            setPaymentStatus('failed');
            toast.error("Payment system not ready. Please try again.");
            return;
        }

        const cardElement = elements.getElement(CardElement);

        const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card: cardElement,
                billing_details: {
                    name: user.username,
                    email: user.email,
                },
            },
        });

        if (error) {
            console.error('[Stripe error]', error);
            setPaymentStatus('failed');
            setStripeError(error.message);
            toast.error(`Payment failed: ${error.message}`);
            setLoading(false);
        } else if (paymentIntent.status === 'succeeded') {
            console.log('[PaymentIntent]', paymentIntent);
            setPaymentStatus('success');
            toast.success(`Payment successful for ${auctionTitle}!`);
            setLoading(false);
            // In a real application, you would now update your backend database
            // to mark the auction as 'paid' or the item as 'sold' to this user.
            // Example: axios.post(`${API_URL}/api/auctions/${auctionId}/mark_as_paid`, { userId: user.id });

            setTimeout(() => {
                navigate('/profile'); // Redirect to user profile or a thank you page
            }, 2000);
        } else {
            setPaymentStatus('failed');
            setStripeError("Payment did not succeed. Please try again.");
            toast.error("Payment did not succeed. Please try again.");
            setLoading(false);
        }
    };

    const cardElementOptions = {
        style: {
            base: {
                fontSize: '16px',
                color: '#424770',
                '::placeholder': {
                    color: '#aab7c4',
                },
            },
            invalid: {
                color: '#9e2146',
            },
        },
        hidePostalCode: false, // Set to true if you don't collect postal codes
    };

    if (loading && !clientSecret) { // Only show full loading if clientSecret isn't fetched yet
        return <div className="text-center p-20 text-xl font-semibold text-gray-600 flex justify-center items-center"><Loader size={24} className="animate-spin mr-3" /> Loading payment details...</div>;
    }

    if (!auctionId || !clientSecret) {
        return <div className="text-center p-20 text-lg text-red-600">Failed to load payment details. Please go back.</div>;
    }

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-xl p-8">
                <button onClick={() => navigate(-1)} className="inline-flex items-center text-blue-600 hover:underline mb-6 font-semibold">
                    <ArrowLeft size={16} className="mr-2" /> Back
                </button>
                <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Complete Your Purchase</h1>
                
                <div className="space-y-4 mb-8 text-lg">
                    <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                        <span className="text-gray-600">Auction Item:</span>
                        <span className="font-semibold text-gray-800">{auctionTitle}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-gray-600">Winning Bid Amount:</span>
                        <span className="font-bold text-green-700">${bidAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-gray-600">Convenience Fee ({convenienceFeePercentage * 100}%):</span>
                        <span className="font-bold text-gray-800">${convenienceFeeAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center text-xl font-bold pt-4 border-t-2 border-blue-200">
                        <span className="text-gray-700">Total Amount Due:</span>
                        <span className="text-blue-600">${totalAmount.toFixed(2)}</span>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="p-5 border border-gray-300 rounded-lg shadow-sm">
                        <label htmlFor="card-element" className="block text-lg font-medium text-gray-700 mb-3">
                            Credit or debit card
                        </label>
                        <CardElement id="card-element" options={cardElementOptions} className="p-3 border rounded-md focus:ring-2 focus:ring-blue-500"/>
                        {stripeError && <div className="text-red-500 text-sm mt-2">{stripeError}</div>}
                    </div>
                    
                    {paymentStatus === 'processing' && (
                        <div className="flex items-center justify-center text-blue-600 font-semibold">
                            <Loader size={20} className="animate-spin mr-2" /> Processing Payment...
                        </div>
                    )}
                    {paymentStatus === 'success' && (
                        <div className="flex items-center justify-center text-green-600 font-semibold">
                            <CheckCircle size={20} className="mr-2" /> Payment Successful!
                        </div>
                    )}
                    {paymentStatus === 'failed' && (
                        <div className="flex items-center justify-center text-red-600 font-semibold">
                            <XCircle size={20} className="mr-2" /> Payment Failed.
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={!stripe || !elements || loading || paymentStatus === 'success'}
                        className="w-full bg-blue-600 text-white font-bold py-4 rounded-lg text-xl hover:bg-blue-700 flex items-center justify-center disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                    >
                        {loading ? (
                            <>
                                <Loader size={20} className="animate-spin mr-3" /> Completing Payment
                            </>
                        ) : (
                            <>
                                <DollarSign size={24} className="mr-3" /> Pay ${totalAmount.toFixed(2)}
                            </>
                        )}
                    </button>

                    <p className="text-sm text-gray-500 text-center flex items-center justify-center">
                        <Info size={16} className="mr-1 text-blue-500" /> Your payment will be securely processed by Stripe.
                    </p>
                </form>
            </div>
        </div>
    );
};

export default PaymentCheckout;