'use client';

import React from 'react';
import { useApplication } from '../context/ApplicationContext';

const Step4ThankYou = () => {
  const { state, dispatch } = useApplication();

  const handleStartNewApplication = () => {
    dispatch({ type: 'RESET_APPLICATION' });
  };

  const handleDownloadApplication = () => {
    // Create a summary of the application
    const applicationSummary = {
      applicationId: state.applicationId,
      submittedAt: new Date().toISOString(),
      personalInfo: {
        firstName: state.firstName,
        lastName: state.lastName,
        email: state.email,
        dateOfBirth: state.dateOfBirth,
      },
      loanDetails: {
        amount: state.loanAmount,
        term: state.loanTerm,
        purpose: state.loanPurpose,
      },
      monthlyExpenses: {
        income: state.monthlyIncome,
        expenses: state.monthlyExpense,
        existingLoans: state.existingLoans,
      },
      address: {
        address: state.address,
        region: state.region,
        area: state.area,
        housingType: state.housingType,
        contactNumber: state.contactNumber,
      },
      occupation: {
        employmentType: state.employmentType,
        employmentStatus: state.employmentStatus,
        companyName: state.companyName,
        jobTitle: state.jobTitle,
        workExperience: state.workExperience,
      },
      company: {
        address: state.companyAddress,
        region: state.companyRegion,
        area: state.companyArea,
        contactNumber: state.companyContactNumber,
      },
    };

    // Create and download JSON file
    const dataStr = JSON.stringify(applicationSummary, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `loan-application-${state.applicationId}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center">
        {/* Success Icon */}
        <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-primary-100 mb-6">
          <svg
            className="h-12 w-12 text-primary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        {/* Success Message */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Application Submitted Successfully!
        </h1>
        
        <p className="text-xl text-gray-600 mb-8">
          Thank you for your loan application. We have received your information and will process it shortly.
        </p>

        {/* Application Details */}
        <div className="bg-white shadow-lg rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Application Summary</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Application ID</label>
                <p className="text-lg font-semibold text-gray-900">{state.applicationId}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500">Submitted On</label>
                <p className="text-gray-900">{new Date().toLocaleDateString('en-HK', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500">Applicant Name</label>
                <p className="text-gray-900">{state.firstName} {state.lastName}</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Loan Amount</label>
                <p className="text-lg font-semibold text-gray-900">
                  {state.loanAmount ? new Intl.NumberFormat('en-HK', {
                    style: 'currency',
                    currency: 'HKD',
                    minimumFractionDigits: 0,
                  }).format(Number(state.loanAmount)) : 'Not specified'}
                </p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500">Loan Term</label>
                <p className="text-gray-900">{state.loanTerm ? `${state.loanTerm} years` : 'Not specified'}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500">Status</label>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                  Under Review
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="border border-gray-200 bg-white rounded-lg p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">What happens next?</h3>
          <div className="space-y-3 text-left">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <div className="w-6 h-6 bg-gray-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                  1
                </div>
              </div>
              <div className="ml-3">
                <p className="text-gray-800">
                  <strong>Initial Review:</strong> Our team will review your application within 1-2 business days.
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <div className="w-6 h-6 bg-gray-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                  2
                </div>
              </div>
              <div className="ml-3">
                <p className="text-gray-800">
                  <strong>Document Verification:</strong> We may request additional documents for verification.
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <div className="w-6 h-6 bg-gray-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                  3
                </div>
              </div>
              <div className="ml-3">
                <p className="text-gray-800">
                  <strong>Decision:</strong> You will receive our decision via email and SMS within 3-5 business days.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-gray-50 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Need Help?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-gray-500">Customer Service</p>
              <p className="text-gray-900">+852-1234-5678</p>
              <p className="text-sm text-gray-600">Mon-Fri 9AM-6PM</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Email Support</p>
              <p className="text-gray-900">support@loancompany.com</p>
              <p className="text-sm text-gray-600">24/7 Response</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={handleDownloadApplication}
            className="btn-primary flex items-center justify-center"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Application
          </button>
          
          <button
            onClick={handleStartNewApplication}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Start New Application
          </button>
        </div>

      </div>
    </div>
  );
};

export default Step4ThankYou;
