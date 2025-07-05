import React, { useState, useEffect, useRef } from 'react';
import Icon from '../Icon';
import { useAds } from '../../contexts/AdsContext';
import { API_ENDPOINTS } from '../../config/api';

interface Ad {
  _id: string;
  name: string;
  image: string;
  uploadedAt: string;
  updatedAt: string;
}

const AdsManager: React.FC = () => {
  const { refreshAd } = useAds();
  const [ad, setAd] = useState<Ad | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchAd();
  }, []);

  const fetchAd = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(API_ENDPOINTS.ADS);
      if (response.ok) {
        const data = await response.json();
        setAd(data);
      } else {
        setMessage('Error fetching ad.');
        setMessageType('error');
      }
    } catch (error) {
      setMessage('Error fetching ad.');
      setMessageType('error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setMessage('Please select a valid image file.');
      setMessageType('error');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setMessage('File size must be less than 5MB.');
      setMessageType('error');
      return;
    }

    try {
      setIsUploading(true);
      setMessage('');

      // Convert to base64
      const reader = new FileReader();
      reader.onload = async (e) => {
        const base64 = e.target?.result as string;
        
        try {
          const response = await fetch(API_ENDPOINTS.ADS, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              image: base64
            }),
          });

          if (response.ok) {
            const result = await response.json();
            setMessage(result.message);
            setMessageType('success');
            fetchAd(); // Refresh the ad data
            refreshAd(); // Refresh the ads context for popup
          } else {
            setMessage('Error uploading ad.');
            setMessageType('error');
          }
        } catch (error) {
          setMessage('Error uploading ad.');
          setMessageType('error');
        } finally {
          setIsUploading(false);
        }
      };

      reader.readAsDataURL(file);
    } catch (error) {
      setMessage('Error processing file.');
      setMessageType('error');
      setIsUploading(false);
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Advertisement Management</h2>
        <p className="text-gray-600">Manage the main advertisement image displayed on your website</p>
      </div>

      {/* Message Display */}
      {message && (
        <div className={`mb-6 p-4 rounded-lg ${
          messageType === 'success' 
            ? 'bg-green-100 text-green-800 border border-green-200' 
            : 'bg-red-100 text-red-800 border border-red-200'
        }`}>
          <div className="flex items-center">
            <Icon 
              name={messageType === 'success' ? 'check' : 'alert'} 
              className="h-5 w-5 mr-2" 
            />
            {message}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Current Ad Display */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Advertisement</h3>
          
          {ad ? (
            <div className="space-y-4">
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <img 
                  src={ad.image} 
                  alt="Current Advertisement"
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="text-sm text-gray-600">
                <p><strong>Last Updated:</strong> {new Date(ad.updatedAt).toLocaleString()}</p>
                <p><strong>Uploaded:</strong> {new Date(ad.uploadedAt).toLocaleString()}</p>
              </div>
            </div>
          ) : (
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <Icon name="image" className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No advertisement image uploaded yet</p>
            </div>
          )}
        </div>

        {/* Upload Section */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {ad ? 'Replace Advertisement' : 'Upload Advertisement'}
          </h3>
          
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <Icon name="upload" className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">
                {ad ? 'Upload a new image to replace the current advertisement' : 'Upload your first advertisement image'}
              </p>
              
              <button
                onClick={triggerFileUpload}
                disabled={isUploading}
                className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                  isUploading
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {isUploading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Uploading...
                  </div>
                ) : (
                  <div className="flex items-center">
                    <Icon name="upload" className="h-4 w-4 mr-2" />
                    {ad ? 'Replace Image' : 'Upload Image'}
                  </div>
                )}
              </button>
            </div>

            <div className="text-sm text-gray-600">
              <p><strong>Requirements:</strong></p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Image formats: JPG, PNG, GIF, WebP</li>
                <li>Maximum file size: 5MB</li>
                <li>Recommended dimensions: 1200x600px or similar aspect ratio</li>
                <li>Only one advertisement image is stored at a time</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileUpload}
        className="hidden"
      />
    </div>
  );
};

export default AdsManager;
