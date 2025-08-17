import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { UploadCloud, FileText, Image as ImageIcon, Building, AlertCircle } from 'lucide-react';

const UploadAsset = ({ user }) => {
    const [formData, setFormData] = useState({ 
        title: '', 
        description: '', 
        initial_price: '',
        start_time: '',
        end_time: '' 
    });
    const [imageFile, setImageFile] = useState(null);
    const [documentFiles, setDocumentFiles] = useState([]);
    const [error, setError] = useState('');
    const [isUploading, setIsUploading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
    const handleImageChange = (e) => setImageFile(e.target.files[0]);
    const handleDocumentChange = (e) => setDocumentFiles([...e.target.files]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!user || !user.id) {
            setError("Authentication error: Please log in again.");
            return;
        }
        // This check was preventing the button from working
        if (!imageFile) {
            setError('Please upload an image for the asset.');
            return;
        }
        
        setIsUploading(true);
        setError('');
        
        const uploadData = new FormData();
        
        uploadData.append('title', formData.title);
        uploadData.append('description', formData.description);
        uploadData.append('initial_price', formData.initial_price);
        uploadData.append('bank_uploader_id', user.id);

        const startTimeUTC = new Date(formData.start_time).toISOString();
        const endTimeUTC = new Date(formData.end_time).toISOString();

        uploadData.append('start_time', startTimeUTC);
        uploadData.append('end_time', endTimeUTC);
        
        uploadData.append('image', imageFile);
        documentFiles.forEach(doc => uploadData.append('documents', doc));

        try {
            await axios.post('http://127.0.0.1:5000/api/assets', uploadData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            alert('Asset uploaded successfully!');
            navigate('/calendar');
        } catch (err) {
            setError(err.response?.data?.error || 'Upload failed. Please try again.');
        } finally {
            setIsUploading(false);
        }
    };
    
    if (!user || user.role !== 'bank') {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="text-center p-10 bg-white rounded-lg shadow-md border max-w-lg">
                    <AlertCircle className="mx-auto h-12 w-12 text-red-500" />
                    <h2 className="mt-4 text-2xl font-bold text-gray-800">Access Denied</h2>
                    <p className="mt-2 text-gray-600">Only authenticated users with a 'bank' role can list new assets.</p>
                    <Link to="/login" className="mt-6 inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700">
                        Login as Bank Representative
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">List a New Stressed Asset</h1>
                    <p className="text-gray-600">Provide details for the asset to be listed on the auction platform.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="p-6 border rounded-lg bg-gray-50">
                        <h2 className="text-xl font-semibold mb-4 flex items-center"><Building className="mr-2 text-blue-600" />Asset Details</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Asset Title</label>
                                <input type="text" name="title" value={formData.title} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Initial Bidding Price ($)</label>
                                <input type="number" name="initial_price" value={formData.initial_price} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Auction Start Date & Time</label>
                                <input type="datetime-local" name="start_time" value={formData.start_time} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Auction End Date & Time</label>
                                <input type="datetime-local" name="end_time" value={formData.end_time} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700">Description</label>
                                <textarea name="description" value={formData.description} onChange={handleChange} required rows="4" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"></textarea>
                            </div>
                        </div>
                    </div>

                    {/* --- THIS IS THE FIX: The missing "Uploads" section is now restored. --- */}
                    <div className="p-6 border rounded-lg bg-gray-50">
                        <h2 className="text-xl font-semibold mb-4 flex items-center"><UploadCloud className="mr-2 text-blue-600" />Uploads</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Asset Photo (Primary Image)</label>
                                <div className="mt-1 p-4 border-2 border-dashed rounded-md flex flex-col items-center">
                                    <ImageIcon size={24} className="text-gray-400 mb-2"/>
                                    <input type="file" name="image" onChange={handleImageChange} required className="text-sm block w-full file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Supporting Documents (Multi-select)</label>
                                <div className="mt-1 p-4 border-2 border-dashed rounded-md flex flex-col items-center">
                                    <FileText size={24} className="text-gray-400 mb-2"/>
                                    <input type="file" name="documents" onChange={handleDocumentChange} multiple className="text-sm block w-full file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {error && <p className="text-red-500 text-center font-semibold">{error}</p>}

                    <div className="text-center pt-4">
                        <button type="submit" disabled={isUploading} className="px-10 py-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-colors shadow-lg">
                            {isUploading ? 'Uploading Asset...' : 'List Asset for Auction'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UploadAsset;