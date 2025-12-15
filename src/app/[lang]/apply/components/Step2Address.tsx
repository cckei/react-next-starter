'use client';

import React, { useState, useEffect } from 'react';
import { useApplication } from '../context/ApplicationContext';
import { inputField } from './inputs';

const Step2Address = () => {
  const { state, dispatch } = useApplication();
  const [errors, setErrors] = useState<string[]>([]);
  const [addressOptions, setAddressOptions] = useState<any>({});
  const [isLoadingAddress, setIsLoadingAddress] = useState(false);

  // Sample form fields (in real app, these would come from Strapi CMS)
  const formFields = {
    address: [
      { name: 'address', label: 'Address', required: true, type: 'text' },
      { name: 'region', label: 'Region', required: true, type: 'select', options: [] },
      { name: 'area', label: 'Area', required: true, type: 'select', options: [] },
      { name: 'housingType', label: 'Housing Type', required: true, type: 'select', options: [
        { label: 'Private Housing', value: 'private' },
        { label: 'Public Housing', value: 'public' },
        { label: 'Rented Property', value: 'rented' },
        { label: 'Owned Property', value: 'owned' },
      ]},
      { name: 'contactNumber', label: 'Contact Number', required: false, type: 'text' },
    ],
    occupation: [
      { name: 'employmentType', label: 'Employment Type', required: true, type: 'select', options: [
        { label: 'Full-time Employee', value: 'fulltime' },
        { label: 'Part-time Employee', value: 'parttime' },
        { label: 'Self-employed', value: 'selfemployed' },
        { label: 'Freelancer', value: 'freelancer' },
        { label: 'Business Owner', value: 'businessowner' },
        { label: 'Unemployed', value: 'unemployed' },
      ]},
      { name: 'employmentStatus', label: 'Employment Status', required: true, type: 'select', options: [
        { label: 'Permanent', value: 'permanent' },
        { label: 'Contract', value: 'contract' },
        { label: 'Temporary', value: 'temporary' },
        { label: 'Probation', value: 'probation' },
      ]},
      { name: 'companyName', label: 'Company Name', required: true, type: 'text' },
      { name: 'jobTitle', label: 'Job Title', required: true, type: 'text' },
      { name: 'workExperience', label: 'Work Experience (Years)', required: false, type: 'select', options: [
        { label: 'Less than 1 year', value: '0-1' },
        { label: '1-2 years', value: '1-2' },
        { label: '2-5 years', value: '2-5' },
        { label: '5-10 years', value: '5-10' },
        { label: 'More than 10 years', value: '10+' },
      ]},
    ],
    company: [
      { name: 'companyAddress', label: 'Company Address', required: true, type: 'text' },
      { name: 'companyRegion', label: 'Company Region', required: true, type: 'select', options: [] },
      { name: 'companyArea', label: 'Company Area', required: true, type: 'select', options: [] },
      { name: 'companyContactNumber', label: 'Company Contact Number', required: false, type: 'text' },
    ],
  };

  // Simulate fetching address options from 3rd party API
  const fetchAddressOptions = async () => {
    setIsLoadingAddress(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simulate 3rd party API response
      const mockAddressData = {
        regions: [
          { label: 'Hong Kong Island', value: 'hk_island' },
          { label: 'Kowloon', value: 'kowloon' },
          { label: 'New Territories', value: 'new_territories' },
        ],
        areas: {
          hk_island: [
            { label: 'Central', value: 'central' },
            { label: 'Wan Chai', value: 'wan_chai' },
            { label: 'Causeway Bay', value: 'causeway_bay' },
            { label: 'Admiralty', value: 'admiralty' },
          ],
          kowloon: [
            { label: 'Tsim Sha Tsui', value: 'tsim_sha_tsui' },
            { label: 'Mong Kok', value: 'mong_kok' },
            { label: 'Yau Ma Tei', value: 'yau_ma_tei' },
            { label: 'Jordan', value: 'jordan' },
          ],
          new_territories: [
            { label: 'Sha Tin', value: 'sha_tin' },
            { label: 'Tai Po', value: 'tai_po' },
            { label: 'Tuen Mun', value: 'tuen_mun' },
            { label: 'Yuen Long', value: 'yuen_long' },
          ],
        }
      };

      // Update form fields with fetched data
      const updatedFormFields = {
        ...formFields,
        address: formFields.address.map(field => {
          if (field.name === 'region') {
            return { ...field, options: mockAddressData.regions };
          }
          if(state.region) {
            return { ...field, options: mockAddressData.areas[state.region as keyof typeof mockAddressData.areas] };
          }
          return field;
        }),
        company: formFields.company.map(field => {
          if (field.name === 'companyRegion') {
            return { ...field, options: mockAddressData.regions };
          }
          if(state.companyRegion) {
            return { ...field, options: mockAddressData.areas[state.companyRegion as keyof typeof mockAddressData.areas] };
          }
          return field;
        })
      };

      setAddressOptions(mockAddressData.areas);      
      
      // Update form fields with address options but preserve existing values
      const fullFormFields = {
        personal: state.formFields.personal || [],
        loan: state.formFields.loan || [],
        expense: state.formFields.expense || [],
        address: updatedFormFields.address,
        occupation: updatedFormFields.occupation,
        company: updatedFormFields.company,
      };
      dispatch({ type: 'SET_FORM_FIELDS', formFields: fullFormFields });

    } catch (error) {
      console.error('Failed to fetch address options:', error);
    } finally {
      setIsLoadingAddress(false);
    }
  };

  // Initialize form fields and load address options on component mount
  useEffect(() => {
    // Initialize form fields with current state if they exist
    if (state.formFields.address.length === 0) {
      const fullFormFields = {
        personal: state.formFields.personal || [],
        loan: state.formFields.loan || [],
        expense: state.formFields.expense || [],
        address: formFields.address,
        occupation: formFields.occupation,
        company: formFields.company,
      };
      dispatch({ type: 'SET_FORM_FIELDS', formFields: fullFormFields });
    }
    
    // Load address options only if not already loaded
    if (Object.keys(addressOptions).length === 0) {
      fetchAddressOptions();
    }
  }, []);

  const handleInputChange = (fieldName: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = e.target.value;
    dispatch({ type: 'UPDATE_FIELD', field: fieldName as keyof typeof state, value });
    
    // Clear errors when user starts typing
    if (errors.length > 0) {
      setErrors([]);
    }

    // Update area options when region changes
    if (fieldName === 'region' || fieldName === 'companyRegion') {
      
      const regionValue = value;
      const areaOptions = addressOptions[regionValue as keyof typeof addressOptions] || [];

      let updatedFormFields = state.formFields;

      if(fieldName === 'region') {
        updatedFormFields = {
          ...state.formFields,
          address: state.formFields.address.map(field => {
            if (field.name === 'area') {
              return { ...field, options: areaOptions };
            }
            return field;
          }),
        };
      }
      if(fieldName === 'companyRegion') {
        updatedFormFields = {
          ...state.formFields,
          company: state.formFields.company.map(field => {
            if (field.name === 'companyArea') {
              return { ...field, options: areaOptions };
            }
            return field;
          }),
        }
      }

      const fullFormFields = {
        personal: state.formFields.personal,
        loan: state.formFields.loan,
        expense: state.formFields.expense,
        address: updatedFormFields.address,
        occupation: updatedFormFields.occupation,
        company: updatedFormFields.company,
      };
      
      dispatch({ type: 'SET_FORM_FIELDS', formFields: fullFormFields });
    }
  };

  const validateStep = () => {
    const newErrors: string[] = [];
    
    // Validate address fields
    if (!state.address) newErrors.push('Address is required');
    if (!state.region) newErrors.push('Region is required');
    if (!state.area) newErrors.push('Area is required');
    if (!state.housingType) newErrors.push('Housing type is required');
    
    // Validate occupation fields
    if (!state.employmentType) newErrors.push('Employment type is required');
    if (!state.employmentStatus) newErrors.push('Employment status is required');
    if (!state.companyName) newErrors.push('Company name is required');
    if (!state.jobTitle) newErrors.push('Job title is required');
    // workExperience is not required, so skip validation
    
    // Validate company fields
    if (!state.companyAddress) newErrors.push('Company address is required');
    if (!state.companyRegion) newErrors.push('Company region is required');
    if (!state.companyArea) newErrors.push('Company area is required');
    // companyContactNumber is not required, so skip validation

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
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Address & Occupation Details</h1>
        <p className="text-gray-600">
          Please provide your address, occupation details, and company information.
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
        {/* Address Information */}
        <div className="bg-white shadow-lg rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 border-b pb-2">
            Address Information
          </h2>
          {isLoadingAddress ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
              <span className="ml-2 text-gray-600">Loading address options...</span>
            </div>
          ) : (
            <div className="space-y-4">
              {state.formFields.address && state.formFields.address.map(renderField)}
            </div>
          )}
        </div>

        {/* Occupation Details */}
        <div className="bg-white shadow-lg rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 border-b pb-2">
            Occupation Details
          </h2>
          <div className="space-y-4">
            {state.formFields.occupation && state.formFields.occupation.map(renderField)}
          </div>
        </div>

        {/* Company Details */}
        <div className="bg-white shadow-lg rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 border-b pb-2">
            Company Details
          </h2>
          {isLoadingAddress ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
              <span className="ml-2 text-gray-600">Loading address options...</span>
            </div>
          ) : (
            <div className="space-y-4">
              {state.formFields.company && state.formFields.company.map(renderField)}
            </div>
          )}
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

export default Step2Address;
