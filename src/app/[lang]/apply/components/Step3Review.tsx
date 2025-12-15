'use client';

import React, { useState } from 'react';
import { useApplication } from '../context/ApplicationContext';

const Step3Review = () => {
  const { state, dispatch } = useApplication();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError('');

    try {
      // Simulate API submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate success
      dispatch({ type: 'COMPLETE_APPLICATION' });
    } catch (error) {
      setSubmitError('Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (step: number) => {
    dispatch({ type: 'GO_TO_STEP', step });
  };

  const formatCurrency = (amount: number | string) => {
    if (typeof amount === 'string') amount = parseFloat(amount) || 0;
    return new Intl.NumberFormat('en-HK', {
      style: 'currency',
      currency: 'HKD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Not provided';
    return new Date(dateString).toLocaleDateString('en-HK');
  };

  const getOptionLabel = (value: string, options: any[]) => {
    const option = options.find(opt => opt.value === value);
    return option ? option.label : value;
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Review Your Application</h1>
        <p className="text-gray-600">
          Please review all the information before submitting your loan application.
        </p>
      </div>

      {/* Application ID */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-blue-800 font-medium">Application ID</h3>
            <p className="text-blue-600 text-sm">{state.applicationId}</p>
          </div>
          <div className="text-right">
            <p className="text-blue-600 text-sm">Status: Draft</p>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {submitError && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <p className="text-red-700 text-sm">{submitError}</p>
        </div>
      )}

      <div className="space-y-6">
        {/* Personal Information */}
        <div className="bg-white shadow-lg rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Personal Information</h2>
            <button
              onClick={() => handleEdit(1)}
              className="text-primary hover:text-primary-800 text-sm font-medium"
            >
              Edit
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-500">First Name</label>
              <p className="text-gray-900">{state.firstName || 'Not provided'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Last Name</label>
              <p className="text-gray-900">{state.lastName || 'Not provided'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Email</label>
              <p className="text-gray-900">{state.email || 'Not provided'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Date of Birth</label>
              <p className="text-gray-900">{formatDate(state.dateOfBirth)}</p>
            </div>
          </div>
        </div>

        {/* Loan Details */}
        <div className="bg-white shadow-lg rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Loan Details</h2>
            <button
              onClick={() => handleEdit(1)}
              className="text-primary hover:text-primary-800 text-sm font-medium"
            >
              Edit
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-500">Loan Amount</label>
              <p className="text-gray-900 text-lg font-semibold">
                {state.loanAmount ? formatCurrency(state.loanAmount) : 'Not provided'}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Loan Term</label>
              <p className="text-gray-900">{state.loanTerm ? `${state.loanTerm} years` : 'Not provided'}</p>
            </div>
            <div className="md:col-span-2">
              <label className="text-sm font-medium text-gray-500">Loan Purpose</label>
              <p className="text-gray-900">
                {getOptionLabel(state.loanPurpose, [
                  { label: 'Home Purchase', value: 'home' },
                  { label: 'Business Investment', value: 'business' },
                  { label: 'Education', value: 'education' },
                  { label: 'Medical Expenses', value: 'medical' },
                  { label: 'Other', value: 'other' },
                ])}
              </p>
            </div>
          </div>
        </div>

        {/* Monthly Expenses */}
        <div className="bg-white shadow-lg rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Monthly Expenses</h2>
            <button
              onClick={() => handleEdit(1)}
              className="text-primary hover:text-primary-800 text-sm font-medium"
            >
              Edit
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-500">Monthly Income</label>
              <p className="text-gray-900 text-lg font-semibold">
                {state.monthlyIncome ? formatCurrency(state.monthlyIncome) : 'Not provided'}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Monthly Expenses</label>
              <p className="text-gray-900 text-lg font-semibold">
                {state.monthlyExpense ? formatCurrency(state.monthlyExpense) : 'Not provided'}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Existing Loans</label>
              <p className="text-gray-900 text-lg font-semibold">
                {state.existingLoans ? formatCurrency(state.existingLoans) : 'None'}
              </p>
            </div>
          </div>
        </div>

        {/* Address Information */}
        <div className="bg-white shadow-lg rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Address Information</h2>
            <button
              onClick={() => handleEdit(2)}
              className="text-primary hover:text-primary-800 text-sm font-medium"
            >
              Edit
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="text-sm font-medium text-gray-500">Address</label>
              <p className="text-gray-900">{state.address || 'Not provided'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Region</label>
              <p className="text-gray-900">{state.region || 'Not provided'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Area</label>
              <p className="text-gray-900">{state.area || 'Not provided'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Housing Type</label>
              <p className="text-gray-900">
                {getOptionLabel(state.housingType, [
                  { label: 'Private Housing', value: 'private' },
                  { label: 'Public Housing', value: 'public' },
                  { label: 'Rented Property', value: 'rented' },
                  { label: 'Owned Property', value: 'owned' },
                ])}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Contact Number</label>
              <p className="text-gray-900">{state.contactNumber || 'Not provided'}</p>
            </div>
          </div>
        </div>

        {/* Occupation Details */}
        <div className="bg-white shadow-lg rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Occupation Details</h2>
            <button
              onClick={() => handleEdit(2)}
              className="text-primary hover:text-primary-800 text-sm font-medium"
            >
              Edit
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-500">Employment Type</label>
              <p className="text-gray-900">
                {getOptionLabel(state.employmentType, [
                  { label: 'Full-time Employee', value: 'fulltime' },
                  { label: 'Part-time Employee', value: 'parttime' },
                  { label: 'Self-employed', value: 'selfemployed' },
                  { label: 'Freelancer', value: 'freelancer' },
                  { label: 'Business Owner', value: 'businessowner' },
                  { label: 'Unemployed', value: 'unemployed' },
                ])}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Employment Status</label>
              <p className="text-gray-900">
                {getOptionLabel(state.employmentStatus, [
                  { label: 'Permanent', value: 'permanent' },
                  { label: 'Contract', value: 'contract' },
                  { label: 'Temporary', value: 'temporary' },
                  { label: 'Probation', value: 'probation' },
                ])}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Company Name</label>
              <p className="text-gray-900">{state.companyName || 'Not provided'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Job Title</label>
              <p className="text-gray-900">{state.jobTitle || 'Not provided'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Work Experience</label>
              <p className="text-gray-900">
                {getOptionLabel(state.workExperience, [
                  { label: 'Less than 1 year', value: '0-1' },
                  { label: '1-2 years', value: '1-2' },
                  { label: '2-5 years', value: '2-5' },
                  { label: '5-10 years', value: '5-10' },
                  { label: 'More than 10 years', value: '10+' },
                ])}
              </p>
            </div>
          </div>
        </div>

        {/* Company Details */}
        <div className="bg-white shadow-lg rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Company Details</h2>
            <button
              onClick={() => handleEdit(2)}
              className="text-primary hover:text-primary-800 text-sm font-medium"
            >
              Edit
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="text-sm font-medium text-gray-500">Company Address</label>
              <p className="text-gray-900">{state.companyAddress || 'Not provided'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Company Region</label>
              <p className="text-gray-900">{state.companyRegion || 'Not provided'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Company Area</label>
              <p className="text-gray-900">{state.companyArea || 'Not provided'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Company Contact Number</label>
              <p className="text-gray-900">{state.companyContactNumber || 'Not provided'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-8">
        <button
          onClick={() => dispatch({ type: 'PREVIOUS_STEP' })}
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Previous
        </button>
        
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="btn-primary"
        >
          {isSubmitting ? (
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Submitting...
            </div>
          ) : (
            'Submit Application'
          )}
        </button>
      </div>

    </div>
  );
};

export default Step3Review;
