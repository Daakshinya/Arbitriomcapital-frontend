import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Calendar, ChevronLeft, ChevronRight, Clock, Users, X, Gavel, Plus } from 'lucide-react'; // Added Gavel and Plus

const AuctionCalendar = ({ user }) => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [auctions, setAuctions] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalAuctions, setModalAuctions] = useState([]);
    const [modalDate, setModalDate] = useState(null);

    const API_URL = 'http://127.0.0.1:5000/api';

    const fetchAuctions = () => {
        axios.get(`${API_URL}/auctions`)
            .then(res => {
                const processedAuctions = res.data.map(auction => {
                    const localDate = new Date(auction.start_time);
                    return {
                        ...auction,
                        displayTime: localDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })
                    };
                });
                setAuctions(processedAuctions);
            })
            .catch(err => console.error("Failed to fetch auctions:", err))
            .finally(() => setIsLoading(false));
    };

    useEffect(() => {
        setIsLoading(true);
        fetchAuctions();
        const interval = setInterval(fetchAuctions, 15000);
        return () => clearInterval(interval);
    }, []);

    const auctionsByDay = useMemo(() => {
        return auctions.reduce((acc, auction) => {
            const localDate = new Date(auction.start_time);
            if (localDate.getFullYear() === currentDate.getFullYear() && localDate.getMonth() === currentDate.getMonth()) {
                const dayOfMonth = localDate.getDate();
                if (!acc[dayOfMonth]) acc[dayOfMonth] = [];
                acc[dayOfMonth].push(auction);
            }
            return acc;
        }, {});
    }, [auctions, currentDate]);

    const handleDayClick = (dayNumber) => {
        if (auctionsByDay[dayNumber]?.length > 0) {
            setModalAuctions(auctionsByDay[dayNumber]);
            setModalDate(dayNumber);
            setIsModalOpen(true);
        }
    };

    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const statusColors = { live: 'bg-green-500', upcoming: 'bg-blue-500', closed: 'bg-gray-400' };

    const navigateCalendar = (direction) => {
        setCurrentDate(prev => {
            const newDate = new Date(prev);
            newDate.setMonth(prev.getMonth() + (direction === 'previous' ? -1 : 1));
            return newDate;
        });
    };

    const getDaysInMonth = () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const firstDayOfMonth = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const days = Array(firstDayOfMonth).fill(null);
        for (let i = 1; i <= daysInMonth; i++) days.push(new Date(year, month, i));
        while (days.length % 7 !== 0) days.push(null);
        return days;
    };
    
    const isToday = (date) => date && new Date().toDateString() === date.toDateString();

    if (isLoading) {
        return <div className="text-center p-20 text-xl font-semibold">Loading...</div>;
    }

    // --- THIS IS THE FIX: Filtering to get only live auctions ---
    const liveAuctions = auctions.filter(a => a.status === 'live');
    const upcomingAuctions = auctions.filter(a => a.status === 'upcoming');
    const totalParticipants = auctions.reduce((sum, a) => sum + (a.participants_count || 0), 0);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6">
            {/* Modal for viewing multiple auctions on a day */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-lg relative">
                        <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"><X size={24} /></button>
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Auctions for {months[currentDate.getMonth()]} {modalDate}, {currentDate.getFullYear()}</h2>
                        <div className="space-y-4 max-h-96 overflow-y-auto">
                            {modalAuctions.map(auction => (
                                <Link to={`/auction/${auction.id}`} key={auction.id} className="block p-4 bg-gray-50 hover:bg-blue-50 rounded-lg border border-gray-200 transition-all">
                                    <div className="flex justify-between items-center">
                                        <span className="font-semibold text-gray-800">{auction.title}</span>
                                        <div className={`px-2 py-1 text-xs font-medium rounded-full text-white capitalize ${statusColors[auction.status]}`}>{auction.status}</div>
                                    </div>
                                    <div className="flex items-center space-x-4 text-sm text-gray-500 mt-2">
                                        <div className="flex items-center space-x-1"><Clock size={16} /><span>{auction.displayTime}</span></div>
                                        <div className="flex items-center space-x-1"><Users size={16} /><span>{auction.participants_count || 0} Participants</span></div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            )}
            
            <div className="max-w-7xl mx-auto">
                {/* Top Banner Section */}
                <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
                     <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">
                        <div className="flex items-center space-x-4 mb-4 lg:mb-0">
                            <div className="p-4 bg-gradient-to-tr from-blue-500 to-indigo-600 text-white rounded-2xl shadow-lg"><Calendar className="w-8 h-8" /></div>
                            <div>
                                <h1 className="text-3xl font-bold text-gray-800 mb-1">Smart Auction Scheduling</h1>
                                <p className="text-gray-600">AI-optimized calendar management with real-time insights</p>
                            </div>
                        </div>
                        {user && user.role === 'bank' && (
                            <Link to="/upload-asset" className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
                                <Plus className="w-4 h-4" /><span>List New Asset</span>
                            </Link>
                        )}
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Calendar Main Grid */}
                    <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6">
                        <div className="flex items-center justify-between mb-6">
                            <button onClick={() => navigateCalendar('previous')} className="p-2 rounded-full hover:bg-gray-100"><ChevronLeft /></button>
                            <h2 className="text-2xl font-bold">{months[currentDate.getMonth()]} {currentDate.getFullYear()}</h2>
                            <button onClick={() => navigateCalendar('next')} className="p-2 rounded-full hover:bg-gray-100"><ChevronRight /></button>
                        </div>
                        <div className="grid grid-cols-7 gap-1">
                            {weekDays.map(day => <div key={day} className="text-center font-semibold text-gray-500 text-sm py-2">{day}</div>)}
                            {getDaysInMonth().map((date, index) => {
                                if (!date) return <div key={index} className="border rounded-lg bg-gray-50 min-h-[100px]"></div>;
                                const dayNumber = date.getDate();
                                const todaysAuctions = auctionsByDay[dayNumber] || [];
                                const firstAuction = todaysAuctions[0];
                                return (
                                    <div key={index} onClick={() => handleDayClick(dayNumber)} className={`border rounded-lg min-h-[100px] p-2 transition-colors ${todaysAuctions.length > 0 ? 'cursor-pointer hover:bg-gray-50' : 'bg-white'} ${isToday(date) ? 'border-2 border-blue-500' : 'border-gray-200'}`}>
                                        <div className="font-semibold text-right">{dayNumber}</div>
                                        {firstAuction && (
                                            <div className="mt-1">
                                                <div className="text-xs font-bold truncate text-blue-800">{firstAuction.title}</div>
                                                {todaysAuctions.length > 1 && <div className="text-xs font-bold text-blue-600 mt-1">+{todaysAuctions.length - 1} more</div>}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                    
                    {/* Right Hand Column */}
                    <div className="space-y-6">
                        {/* Quick Stats Box */}
                        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Stats</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center"><span className="text-gray-600">Total Auctions</span><span className="font-bold">{auctions.length}</span></div>
                                <div className="flex justify-between items-center"><span className="text-gray-600">Live Now</span><span className="font-bold text-green-600">{liveAuctions.length}</span></div>
                                <div className="flex justify-between items-center"><span className="text-gray-600">Upcoming</span><span className="font-bold text-blue-600">{upcomingAuctions.length}</span></div>
                                <div className="flex justify-between items-center"><span className="text-gray-600">Total Participants</span><span className="font-bold">{totalParticipants}</span></div>
                            </div>
                        </div>

                        {/* --- THIS IS THE FIX: The new box for Live Auctions --- */}
                        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center space-x-2">
                                <Gavel className="w-5 h-5 text-green-500" />
                                <span>Live Auctions Now</span>
                            </h3>
                            {liveAuctions.length > 0 ? (
                                <div className="space-y-3">
                                    {liveAuctions.map(auction => (
                                        <Link to={`/auction/${auction.id}`} key={auction.id} className="block p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors border border-gray-200">
                                            <div className="font-medium text-sm text-gray-800 truncate">{auction.title}</div>
                                            <div className="flex items-center space-x-4 text-xs text-gray-600 mt-1">
                                                <div className="flex items-center space-x-1"><Clock className="w-3 h-3" /><span>Starts at {auction.displayTime}</span></div>
                                                <div className="flex items-center space-x-1"><Users className="w-3 h-3" /><span>{auction.participants_count || 0} Bidders</span></div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center text-sm text-gray-500 py-4">
                                    <p>No auctions are currently live.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuctionCalendar;