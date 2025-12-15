'use client';

import React, { useState, useEffect } from 'react';
import { useApplication } from '../context/ApplicationContext';
import { inputField } from './inputs';

const Step1Personal = () => {
  const { state, dispatch } = useApplication();
  const [errors, setErrors] = useState<string[]>([]);
  const [isValidating, setIsValidating] = useState(false);

  // Sample form fields (in real app, these would come from Strapi CMS)
  const formFields = {
    personal: [
      { name: 'firstName', label: 'First Name', required: true, type: 'text' },
      { name: 'lastName', label: 'Last Name', required: true, type: 'text' },
      { name: 'email', label: 'Email Address', required: true, type: 'text' },
      { name: 'dateOfBirth', label: 'Date of Birth', required: true, type: 'date' },
    ],
    loan: [
      { name: 'loanAmount', label: 'Loan Amount (HKD)', required: true, type: 'number', min: 1000, max: 1000000 },
      { name: 'loanTerm', label: 'Loan Term', required: true, type: 'select', options: [
        { label: '1 year', value: '1' },
        { label: '2 years', value: '2' },
        { label: '3 years', value: '3' },
        { label: '4 years', value: '4' },
        { label: '5 years', value: '5' },
      ]},
      { name: 'loanPurpose', label: 'Loan Purpose', required: true, type: 'select', options: [
        { label: 'Home Purchase', value: 'home' },
        { label: 'Business Investment', value: 'business' },
        { label: 'Education', value: 'education' },
        { label: 'Medical Expenses', value: 'medical' },
        { label: 'Other', value: 'other' },
      ]},
    ],
    expense: [
      { name: 'monthlyIncome', label: 'Monthly Income (HKD)', required: true, type: 'number', min: 0 },
      { name: 'monthlyExpense', label: 'Monthly Expenses (HKD)', required: true, type: 'number', min: 0 },
      { name: 'existingLoans', label: 'Existing Loan Payments (HKD)', required: false, type: 'number', min: 0 },
    ],
  };

  // Load form fields from CMS (simulated)
  useEffect(() => {
    const fullFormFields = {
      personal: formFields.personal,
      loan: formFields.loan,
      expense: formFields.expense,
      address: [],
      occupation: [],
      company: [],
    };
    dispatch({ type: 'SET_FORM_FIELDS', formFields: fullFormFields });
  }, [dispatch]);

  const handleInputChange = (fieldName: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = e.target.value;
    dispatch({ type: 'UPDATE_FIELD', field: fieldName as keyof typeof state, value });
    
    // Clear errors when user starts typing
    if (errors.length > 0) {
      setErrors([]);
    }
  };

  const validateStep = () => {
    const newErrors: string[] = [];
    
    // Validate personal fields
    if (!state.firstName) newErrors.push('First name is required');
    if (!state.lastName) newErrors.push('Last name is required');
    if (!state.email) newErrors.push('Email is required');
    if (!state.dateOfBirth) newErrors.push('Date of birth is required');
    
    // Validate loan fields
    if (!state.loanAmount) newErrors.push('Loan amount is required');
    if (!state.loanTerm) newErrors.push('Loan term is required');
    if (!state.loanPurpose) newErrors.push('Loan purpose is required');
    
    // Validate expense fields
    if (!state.monthlyIncome) newErrors.push('Monthly income is required');
    if (!state.monthlyExpense) newErrors.push('Monthly expense is required');
    // existingLoans is not required, so skip validation
    
    // Additional validation for email format
    if (state.email && !state.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.push('Please enter a valid email address');
    }
    
    // Additional validation for loan amount
    if (state.loanAmount && (parseFloat(state.loanAmount.toString()) < 1000 || parseFloat(state.loanAmount.toString()) > 1000000)) {
      newErrors.push('Loan amount must be between HKD 1,000 and HKD 1,000,000');
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      dispatch({ type: 'NEXT_STEP' });
    }
  };

  const handlePrevious = () => {
    dispatch({ type: 'PREVIOUS_STEP' });
  };

  const renderField = (field: any) => {
    const value = state[field.name as keyof typeof state];
    const fieldValue = typeof value === 'string' || typeof value === 'number' ? value : '';
    return (
      <div key={field.name} className="mb-4">
        {inputField(field, handleInputChange(field.name), fieldValue)}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Personal Information & Loan Details</h1>
        <p className="text-gray-600">
          Please provide your personal information, loan requirements, and monthly expenses.
        </p>
      </div>

      {/* Error Summary */}
      {errors.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <h3 className="text-red-800 font-medium mb-2">Please fix the following errors:</h3>
          <ul className="text-red-700 text-sm space-y-1">
            {errors.map((error, index) => (
              <li key={index}>• {error}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Personal Information */}
        <div className="bg-white shadow-lg rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 border-b pb-2">
            Personal Information
          </h2>
          <div className="space-y-4">
            {formFields.personal.map(renderField)}
          </div>
        </div>

        {/* Loan Details */}
        <div className="bg-white shadow-lg rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 border-b pb-2">
            Loan Details
          </h2>
          <div className="space-y-4">
            {formFields.loan.map(renderField)}
          </div>
        </div>

        {/* Monthly Expenses */}
        <div className="bg-white shadow-lg rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 border-b pb-2">
            Monthly Expenses
          </h2>
          <div className="space-y-4">
            {formFields.expense.map(renderField)}
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-8">
        <button
          onClick={handlePrevious}
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Previous
        </button>
        
        <button
          onClick={handleNext}
          className="btn-primary"
        >
          Next Step
        </button>
      </div>

      
    </div>
  );
};

export default Step1Personal;
