'use client';

import React from 'react';
import { ApplicationProvider, useApplication, getStepTitle, getStepDescription } from './context/ApplicationContext';
import Step0Start from './components/Step0Start';
import Step1Personal from './components/Step1Personal';
import Step2Address from './components/Step2Address';
import Step3Review from './components/Step3Review';
import Step4ThankYou from './components/Step4ThankYou';
import StateMonitor from './components/StateMonitor';

// Main Application Component
const ApplicationFlow = () => {
  const { state } = useApplication();

  const renderCurrentStep = () => {
    switch (state.currentStep) {
      case 0:
        return <Step0Start />;
      case 1:
        return <Step1Personal />;
      case 2:
        return <Step2Address />;
      case 3:
        return <Step3Review />;
      case 4:
        return <Step4ThankYou />;
      default:
        return <Step0Start />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Application Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {getStepTitle(state.currentStep)}
              </h1>
              <p className="text-gray-600 mt-1">
                {getStepDescription(state.currentStep)}
              </p>
            </div>
            
            {/* Application ID Display */}
            {state.applicationId && (
              <div className="text-right">
                <p className="text-sm text-gray-500">Application ID</p>
                <p className="text-lg font-semibold text-gray-900">{state.applicationId}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4">
            <div className="flex items-center justify-between">
              {[0, 1, 2, 3, 4].map((step, index) => (
                <div key={step} className="flex items-center">
                  <div className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step < state.currentStep
                        ? 'bg-primary text-white'
                        : step === state.currentStep
                        ? 'bg-white text-primary border-2 border-primary'
                        : 'bg-gray-300 text-gray-600'
                    }`}>
                      {step < state.currentStep ? '✓' : step + 1}
                    </div>
                    <span className={`ml-2 text-sm font-medium ${
                      step <= state.currentStep ? 'text-gray-900' : 'text-gray-500'
                    }`}>
                      {getStepTitle(step)}
                    </span>
                  </div>
                  {index < 4 && (
                    <div className={`w-16 h-0.5 mx-4 ${
                      step < state.currentStep ? 'bg-primary' : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-8">
        {renderCurrentStep()}
      </div>

      {/* State Monitor Overlay */}
      <StateMonitor />

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-500 text-sm">
            <p>
              © 2025 UA Finance. All rights reserved.
            </p>
            <p className="mt-2">
              Need help? Contact us at{' '}
              <a href="tel:+852-1234-5678" className="text-primary-600 hover:underline">
                +852-1234-5678
              </a>
              {' '}or{' '}
              <a href="mailto:support@loancompany.com" className="text-primary-600 hover:underline">
                support@loancompany.com
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Main Page Component with Provider
const ApplyPage = () => {
  return (
    <ApplicationProvider>
      <ApplicationFlow />
    </ApplicationProvider>
  );
};

export default ApplyPage;
