import React from 'react';
import { WifiOffIcon } from 'lucide-react';
export default function OfflinePage() {
  return <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50">
      <div className="w-full max-w-md p-6 bg-white rounded-xl shadow-sm text-center">
        <div className="mb-4 flex justify-center">
          <div className="bg-red-100 p-4 rounded-full">
            <WifiOffIcon size={32} className="text-red-600" />
          </div>
        </div>
        <h1 className="text-xl font-semibold mb-2">You're Offline</h1>
        <p className="text-gray-600 mb-6">
          Please connect to the hotel Wi-Fi network to access the guest portal.
        </p>
        <div className="bg-gray-100 rounded-lg p-4 text-left mb-6">
          <h2 className="font-medium mb-2">How to Connect</h2>
          <ol className="text-sm text-gray-700 space-y-2 list-decimal pl-4">
            <li>Open your device's Wi-Fi settings</li>
            <li>Select "Hotel_Guest" from the list of networks</li>
            <li>Enter the password from your welcome package</li>
            <li>Once connected, refresh this page</li>
          </ol>
        </div>
        <button onClick={() => window.location.reload()} className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg font-medium">
          Try Again
        </button>
      </div>
    </div>;
}