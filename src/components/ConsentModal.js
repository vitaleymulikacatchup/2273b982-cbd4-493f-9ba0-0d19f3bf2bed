import React from 'react';
import { X, User, Settings } from 'lucide-react';

function ConsentModal({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Welcome</h2>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            This site asks for consent to use your data
          </h3>
          
          <div className="space-y-4 mb-6">
            <div className="flex items-start space-x-3">
              <User className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Personalised advertising and content, advertising and content measurement, audience research and services development
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Settings className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Store and/or access information on a device
                </p>
              </div>
            </div>
          </div>
          
          <div className="mb-6">
            <button className="text-blue-600 text-sm font-medium hover:underline mb-2">
              Learn more
            </button>
            <p className="text-xs text-gray-600">
              Your personal data will be processed and information from your device (cookies, unique identifiers, and other device data) may be stored by, accessed by and shared with 141 TCF vendor(s) and 69 ad partner(s), or used specifically by this site or app.
            </p>
            <p className="text-xs text-gray-600 mt-2">
              Some vendors may process your personal data on the basis of legitimate interest, which you can object to by managing your options below. Look for a link at the bottom of this page or in the site menu to manage or withdraw consent in privacy and cookie settings.
            </p>
          </div>
          
          <div className="flex space-x-3">
            <button 
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Do not consent
            </button>
            <button 
              onClick={onClose}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Consent
            </button>
          </div>
          
          <div className="text-center mt-4">
            <button className="text-blue-600 text-sm font-medium hover:underline">
              Manage options
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConsentModal;