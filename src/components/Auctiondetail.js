import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import io from 'socket.io-client';
import { toast } from 'react-toastify';
import { Gavel, Clock, Tag, User, ArrowLeft, Landmark, FileText, Building as BankIcon, Mail, Phone, Users as BiddersIcon } from 'lucide-react';

const API_URL = 'http://127.0.0.1:5000';
const socket = io(API_URL);

const Auctiondetail = ({ user }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [auction, setAuction] = useState(null);
    const [bids, setBids] = useState([]);
    const [bidAmount, setBidAmount] = useState('');
    const [timeLeft, setTimeLeft] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isInitialLoad = true;

        axios.get(`${API_URL}/api/auctions/${id}`)
            .then(response => {
                setAuction(response.data);
                if (isInitialLoad) {
                    const nextBid = (response.data.current_bid || response.data.initial_price || 0) + 1;
                    setBidAmount(nextBid.toFixed(2));
                    isInitialLoad = false;
                }
            })
            .catch(err => {
                console.error("Error fetching auction details:", err);
                setError("Could not load auction data. This auction may not exist.");
            })
            .finally(() => setIsLoading(false));

        axios.get(`${API_URL}/api/bids/${id}`).then(res => setBids(res.data));

        const handleBidUpdate = (data) => {
            if (data.auction_id === parseInt(id)) {
                setAuction(prev => ({ ...prev, current_bid: data.new_bid, highest_bidder_username: data.highest_bidder_username, highest_bidder_id: data.highest_bidder_id }));
                if (data.new_bid_details) {
                    setBids(prevBids => [data.new_bid_details, ...prevBids]);
                }
            }
        };

        const handleOutbid = (data) => {
            if (user && data.outbid_user_id === user.id) {
                toast.warn(`You have been outbid on "${data.auction_title}"!`);
            }
        };

        const handleStatusChange = (data) => {
            if (data.auction_id === parseInt(id)) {
                setAuction(prev => ({ ...prev, status: data.status }));
                if (data.status === 'live') toast.success(`The auction for "${auction.title}" is now live!`);
                if (data.status === 'closed') toast.info(`The auction for "${auction.title}" has ended.`);
            }
        };
        
        socket.on('bid_update', handleBidUpdate);
        socket.on('outbid', handleOutbid);
        socket.on('auction_live', handleStatusChange);
        socket.on('auction_closed', handleStatusChange);

        return () => {
            socket.off('bid_update', handleBidUpdate);
            socket.off('outbid', handleOutbid);
            socket.off('auction_live', handleStatusChange);
            socket.off('auction_closed', handleStatusChange);
        };
    }, [id, user, auction?.title]);

    useEffect(() => {
        if (!auction?.end_time) return;
        const interval = setInterval(() => {
            const diff = new Date(auction.end_time) - new Date();
            if (diff <= 0) {
                setTimeLeft("Auction Ended");
                clearInterval(interval);
                if (auction.status !== 'closed') {
                    setAuction(prev => ({ ...prev, status: 'closed' }));
                }
                return;
            }
            const d = Math.floor(diff / (1000 * 60 * 60 * 24));
            const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const m = Math.floor((diff / 1000 / 60) % 60);
            const s = Math.floor((diff / 1000) % 60);
            setTimeLeft(`${d}d ${h}h ${m}m ${s}s`);
        }, 1000);
        return () => clearInterval(interval);
    }, [auction]);

    const handleBidSubmit = (e) => {
        e.preventDefault();
        if (!user) {
            toast.error("You must be logged in to place a bid.");
            navigate('/login');
            return;
        }
        socket.emit('place_bid', {
            auction_id: parseInt(id),
            amount: parseFloat(bidAmount),
            user_id: user.id
        });
    };

    const handlePayNow = () => {
        // Redirect to the new payment-checkout page, passing auction details as state
        if (auction) {
            navigate('/payment-checkout', { 
                state: { 
                    auctionId: auction.id, 
                    auctionTitle: auction.title,
                    amount: auction.current_bid // The final winning bid amount
                } 
            });
        } else {
            toast.error("Could not retrieve auction details for payment.");
        }
    };
    
    const getButtonText = () => {
        if (auction.status === 'upcoming') return 'Auction Not Started';
        if (auction.status === 'closed') return 'Auction Closed';
        return 'Place Bid';
    };

    if (isLoading) return <div className="text-center p-20 font-semibold text-lg">Loading Auction Details...</div>;
    if (error) return <div className="text-center p-20 text-red-500 font-semibold text-lg">{error}</div>;
    if (!auction) return <div className="text-center p-20 text-lg">Auction not found.</div>;

    const currentBidValue = auction.current_bid || auction.initial_price || 0;
    const imageUrl = auction.image_url ? `${API_URL}${auction.image_url}` : `https://placehold.co/600x400?text=${auction.title.replace(/\s/g, '+')}`;

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-7xl mx-auto">
                <Link to="/calendar" className="inline-flex items-center text-blue-600 hover:underline mb-6 font-semibold">
                    <ArrowLeft size={16} className="mr-2" /> Back to Calendar
                </Link>
                <div className="bg-white rounded-2xl shadow-xl p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <img src={imageUrl} alt={auction.title} className="w-full h-96 object-cover rounded-lg mb-6 shadow-lg"/>
                        <h1 className="text-4xl font-bold text-gray-900 mb-2">{auction.title}</h1>
                        <p className="text-gray-600 leading-relaxed mb-6">{auction.description}</p>
                        <div className="pt-6 border-t mb-6">
                            <h3 className="text-xl font-semibold mb-3">Asset Documentation</h3>
                            {auction.documents?.length > 0 ? auction.documents.map(doc => (
                                <a key={doc.id} href={`${API_URL}${doc.url}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 font-semibold">
                                    <FileText className="mr-2" size={20} /> View {doc.filename}
                                </a>
                            )) : <p className="text-gray-500">No documents available.</p>}
                        </div>
                        <div className="pt-6 border-t">
                            <h3 className="text-xl font-semibold mb-3">Contact Information</h3>
                            {auction.bank_contact ? (
                                <div className="p-4 bg-gray-50 rounded-lg border space-y-3">
                                    <div className="flex items-center"><BankIcon size={20} className="mr-3 text-blue-600"/><div><p className="text-sm text-gray-500">Listing Agent (Bank Representative)</p><p className="font-semibold text-gray-800">{auction.bank_contact.username}</p></div></div>
                                    <div className="flex items-center"><Mail size={20} className="mr-3 text-blue-600"/><div><p className="text-sm text-gray-500">Email</p><a href={`mailto:${auction.bank_contact.email}`} className="font-semibold text-gray-800 hover:underline">{auction.bank_contact.email}</a></div></div>
                                    {auction.bank_contact.phone && (<div className="flex items-center"><Phone size={20} className="mr-3 text-blue-600"/><div><p className="text-sm text-gray-500">Phone</p><p className="font-semibold text-gray-800">{auction.bank_contact.phone}</p></div></div>)}
                                </div>
                            ) : <p className="text-gray-500">Contact information not available.</p>}
                        </div>
                    </div>
                    <div className="space-y-6">
                        <div className="bg-gray-50 rounded-xl p-6 border">
                           <div className="space-y-4 text-lg mb-6">
                               <div className="flex items-center text-red-700"><Clock size={24} className="mr-3" /><div className="font-bold text-xl">{timeLeft}</div></div>
                               <div className="flex items-center text-green-700"><Tag size={24} className="mr-3" /><div>Current Bid: <span className="font-bold text-3xl">${currentBidValue.toFixed(2)}</span></div></div>
                               <div className="flex items-center text-gray-600"><User size={24} className="mr-3" /><div>Highest Bidder: <span className="font-semibold">{auction.highest_bidder_username || 'None'}</span></div></div>
                           </div>
                           
                           {user && user.role === 'investor' ? (
                                auction.status === 'closed' ? ( // Auction is closed
                                    user.id === auction.highest_bidder_id ? ( // User is the highest bidder
                                        <div className="text-center p-4">
                                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Congratulations! You are the highest bidder!</h2>
                                            <p className="text-gray-600 mb-6">Proceed to payment to secure your item.</p>
                                            <button
                                                onClick={handlePayNow}
                                                className="w-full bg-blue-600 text-white font-bold py-4 rounded-lg text-xl hover:bg-blue-700 flex items-center justify-center transition-colors"
                                            >
                                                <Landmark size={24} className="mr-3" />
                                                Pay Now
                                            </button>
                                        </div>
                                    ) : ( // User is an investor but not the highest bidder
                                        <div className="text-center p-4">
                                            <h2 className="text-2xl font-bold text-gray-800 mb-2">Auction Ended</h2>
                                            <p className="text-gray-600">The auction has concluded. The highest bidder was <span className="font-semibold">{auction.highest_bidder_username || 'None'}</span>.</p>
                                        </div>
                                    )
                                ) : ( // Auction is not closed (live or upcoming)
                                    <form onSubmit={handleBidSubmit}>
                                        <h2 className="text-2xl font-bold text-center mb-5">Place Your Bid</h2>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-2xl">$</span>
                                            <input type="number" value={bidAmount} onChange={(e) => setBidAmount(e.target.value)} className="w-full text-center text-3xl font-bold p-4 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" min={(currentBidValue + 0.01).toFixed(2)} step="0.01" required />
                                        </div>
                                        <p className="text-sm text-gray-500 mt-2 text-center">Enter a bid higher than ${currentBidValue.toFixed(2)}</p>
                                        <button type="submit" disabled={auction.status !== 'live'} className="w-full mt-4 bg-green-500 text-white font-bold py-4 rounded-lg text-xl hover:bg-green-600 flex items-center justify-center disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors">
                                            <Gavel size={24} className="mr-3" />
                                            {getButtonText()}
                                        </button>
                                    </form>
                                )
                           ) : (
                                <div className="text-center p-4">
                                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Auction Status: <span className='capitalize'>{auction.status}</span></h2>
                                    <p className="text-gray-600">{user && user.role === 'bank' ? "As a bank representative, you are viewing this auction's progress." : "Please log in as an investor to place a bid."}</p>
                                </div>
                           )}
                        </div>
                        <div className="bg-white rounded-xl p-6 border shadow-inner">
                            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center"><BiddersIcon size={20} className="mr-2 text-blue-600"/>Bid History</h3>
                            <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
                                {bids.length > 0 ? bids.map(bid => (
                                    <div key={bid.id} className="flex justify-between items-center text-sm p-2 rounded-md bg-gray-50">
                                        <div className="font-semibold text-gray-700">{bid.username}</div>
                                        <div className="text-right">
                                            <div className="font-bold text-green-600">${bid.amount.toFixed(2)}</div>
                                            <div className="text-xs text-gray-500">{new Date(bid.timestamp).toLocaleTimeString()}</div>
                                        </div>
                                    </div>
                                )) : (<p className="text-sm text-gray-500">No bids have been placed yet.</p>)}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Auctiondetail;