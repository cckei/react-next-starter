'use client';

import React, { useState } from 'react';
import { useApplication } from '../context/ApplicationContext';

const Step0Start = () => {
  const { state, dispatch } = useApplication();
  const [isValidating, setIsValidating] = useState(false);
  const [validationError, setValidationError] = useState('');

  // Simulate 3rd party validation (blank function returning true)
  const validateWithThirdParty = async (idNumber: string, mobileNumber: string, promoCode: string): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simulate validation logic
    if (idNumber && idNumber.length >= 8) return true;
    if (mobileNumber && mobileNumber.length === 8) return true;
    if (promoCode && promoCode.length >= 3) return true;
    
    return false;
  };

  const handleInputChange = (field: 'idNumber' | 'mobileNumber' | 'promoCode') => (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: 'UPDATE_FIELD', field, value: e.target.value });
    setValidationError(''); // Clear error when user types
  };

  const handleStartApplication = async () => {
    if (!state.idNumber || !state.mobileNumber) {
      setValidationError('Please enter either ID number or mobile number');
      return;
    }

    setIsValidating(true);
    setValidationError('');

    try {
      const isValid = await validateWithThirdParty(state.idNumber, state.mobileNumber, state.promoCode);
      
      if (isValid) {
        // Generate application ID
        const applicationId = `APP-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        dispatch({ type: 'SET_APPLICATION_ID', applicationId });
        dispatch({ type: 'NEXT_STEP' });
      } else {
        setValidationError('Invalid credentials. Please check your ID number, mobile number, or promo code.');
      }
    } catch (error) {
      setValidationError('Validation failed. Please try again.');
    } finally {
      setIsValidating(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Start Your Loan Application</h1>
        <p className="text-gray-600">
          Enter your ID number, mobile number, and promo code to begin your loan application process.
        </p>
      </div>

      <div className="bg-white shadow-lg rounded-lg p-8">
        <div className="space-y-6">
          {/* ID Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Hong Kong ID Number
            </label>
            <input
              type="text"
              value={state.idNumber}
              onChange={handleInputChange('idNumber')}
              placeholder="e.g., A1234567"
              className="form-input"
            />
            <p className="text-sm text-gray-500 mt-1">
              Enter your Hong Kong ID number (format: A1234567)
            </p>
          </div>

          {/* OR Divider */}
          {/* <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">OR</span>
            </div>
          </div> */}

          {/* Mobile Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mobile Number
            </label>
            <input
              type="tel"
              value={state.mobileNumber}
              onChange={handleInputChange('mobileNumber')}
              placeholder="e.g., 91234567"
              className="form-input"
            />
            <p className="text-sm text-gray-500 mt-1">
              Enter your 8-digit mobile number
            </p>
          </div>

          <hr className="my-4 border-gray-300 my-8" />

          {/* Promo Code */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Promo Code (Optional)
            </label>
            <input
              type="text"
              value={state.promoCode}
              onChange={handleInputChange('promoCode')}
              placeholder="Enter promo code if you have one"
              className="form-input"
            />
          </div>

          {/* Error Message */}
          {validationError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-700 text-sm">{validationError}</p>
            </div>
          )}

          {/* Start Button */}
          <button
            onClick={handleStartApplication}
            disabled={isValidating || (!state.idNumber || !state.mobileNumber)}
            className="btn-primary block w-full"
          >
            {isValidating ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Validating...
              </div>
            ) : (
              'Start Application'
            )}
          </button>
        </div>

        {/* Application ID Display */}
        {state.applicationId && (
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-700 text-sm">
              <strong>Application ID:</strong> {state.applicationId}
            </p>
            <p className="text-green-600 text-xs mt-1">
              Please save this ID for your reference
            </p>
          </div>
        )}
      </div>

      {/* Help Section */}
      <div className="mt-8 text-center">
        <p className="text-sm text-gray-500">
          Need help? Contact our support team at{' '}
          <a href="tel:+852-1234-5678" className="text-primary-600 hover:underline">
            +852-1234-5678
          </a>
        </p>
      </div>
    </div>
  );
};

export default Step0Start;
