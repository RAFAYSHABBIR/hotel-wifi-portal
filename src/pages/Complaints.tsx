import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Upload } from 'lucide-react';
import { api } from '../lib/api';
import { toast } from 'sonner';
const COMPLAINT_CATEGORIES = [{
  key: 'ac',
  label: 'Air Conditioning'
}, {
  key: 'tv',
  label: 'TV/Entertainment'
}, {
  key: 'plumbing',
  label: 'Plumbing'
}, {
  key: 'noise',
  label: 'Noise'
}, {
  key: 'internet',
  label: 'Internet'
}, {
  key: 'cleanliness',
  label: 'Cleanliness'
}, {
  key: 'other',
  label: 'Other'
}];
export default function ComplaintsPage() {
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    // In a real app, this would upload the file to a server
    // For now, we'll just simulate it with a fake URL
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = event => {
        if (event.target?.result) {
          setPhotoUrl(event.target.result.toString());
        }
      };
      reader.readAsDataURL(file);
    }
  };
  const handleSubmit = async () => {
    if (!category) {
      toast.error('Please select a category');
      return;
    }
    if (!description) {
      toast.error('Please provide a description');
      return;
    }
    setIsSubmitting(true);
    try {
      const complaint = {
        category,
        description,
        media_url: photoUrl || null
      };
      // In a real app, this would send the complaint to the backend
      await api('/v1/complaints', {
        method: 'POST',
        body: JSON.stringify(complaint)
      });
      toast.success('Complaint submitted successfully!');
      navigate('/requests');
    } catch (error) {
      toast.error('Failed to submit complaint. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
  return <div className="page-container">
      <h1 className="page-title">Report an Issue</h1>
      <div className="luxury-card mb-4">
        <h2 className="font-medium mb-3 p-4 border-b border-color text-text">
          Category
        </h2>
        <div className="grid grid-cols-2 gap-2 p-4">
          {COMPLAINT_CATEGORIES.map(cat => <button key={cat.key} onClick={() => setCategory(cat.key)} className={`border rounded-xl p-4 text-left ${category === cat.key ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800' : 'border-color'}`}>
              <span className="text-text">{cat.label}</span>
            </button>)}
        </div>
      </div>
      <div className="luxury-card mb-4">
        <h2 className="font-medium mb-3 p-4 border-b border-color text-text">
          Description
        </h2>
        <div className="p-4">
          <textarea value={description} onChange={e => setDescription(e.target.value)} className="w-full p-2 border border-color rounded-lg bg-card text-text" rows={4} placeholder="Please describe the issue in detail" />
        </div>
      </div>
      <div className="luxury-card mb-4">
        <h2 className="font-medium mb-3 p-4 border-b border-color text-text">
          Add Photo (Optional)
        </h2>
        <div className="p-4">
          {photoUrl ? <div className="mt-2">
              <img src={photoUrl} alt="Uploaded" className="w-full h-48 object-cover rounded-lg mb-2" />
              <button onClick={() => setPhotoUrl('')} className="text-red-600 dark:text-red-400 text-sm font-medium">
                Remove Photo
              </button>
            </div> : <div className="flex flex-col items-center justify-center border-2 border-dashed border-color rounded-lg p-6">
              <Camera size={32} className="text-text-secondary mb-2" />
              <p className="text-sm text-text-secondary mb-2">
                Take a photo or upload an image
              </p>
              <label className="cursor-pointer luxury-button text-white px-4 py-2 rounded-lg flex items-center">
                <Upload size={16} className="mr-2" />
                <span>Upload</span>
                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              </label>
            </div>}
        </div>
      </div>
      <button onClick={handleSubmit} disabled={isSubmitting || !category || !description} className="w-full luxury-button text-white disabled:opacity-50">
        {isSubmitting ? 'Submitting...' : 'Submit Report'}
      </button>
    </div>;
}