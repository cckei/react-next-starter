'use client';

import React, { useState } from 'react';
import { useApplication } from '../context/ApplicationContext';
import { transformApplicationStateToFlat, createApiSubmissionPayload } from '../utils/formDataTransformer';

const StateMonitor = () => {
  const { state } = useApplication();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [copySuccess, setCopySuccess] = useState(false);

  // Don't show in production
  if (process.env.NODE_ENV === 'production') {
    // return null;
  }

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  const copyApiPayload = async () => {
    try {
      const apiPayload = createApiSubmissionPayload(state, state.applicationId);
      await navigator.clipboard.writeText(JSON.stringify(apiPayload, null, 2));
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy API payload:', err);
    }
  };

  const formatValue = (value: any): string => {
    if (value === null || value === undefined) return 'null';
    if (typeof value === 'boolean') return value.toString();
    if (typeof value === 'object') return JSON.stringify(value, null, 2);
    if (typeof value === 'string' && value === '') return '""';
    return value.toString();
  };

  const getFieldStatus = (fieldName: string, value: any): 'filled' | 'empty' | 'required' => {
    if (value === '' || value === null || value === undefined) {
      // Check if it's a required field
      const requiredFields = [
        'firstName', 'lastName', 'email', 'dateOfBirth',
        'loanAmount', 'loanTerm', 'loanPurpose',
        'monthlyIncome', 'monthlyExpense',
        'address', 'region', 'area', 'housingType',
        'employmentType', 'employmentStatus', 'companyName', 'jobTitle',
        'companyAddress', 'companyRegion', 'companyArea'
      ];
      return requiredFields.includes(fieldName) ? 'required' : 'empty';
    }
    return 'filled';
  };

  const getStatusColor = (status: 'filled' | 'empty' | 'required'): string => {
    switch (status) {
      case 'filled': return 'text-green-600';
      case 'empty': return 'text-gray-400';
      case 'required': return 'text-red-500';
      default: return 'text-gray-600';
    }
  };

  const getStatusIcon = (status: 'filled' | 'empty' | 'required'): string => {
    switch (status) {
      case 'filled': return '✓';
      case 'empty': return '○';
      case 'required': return '!';
      default: return '?';
    }
  };

  const renderField = (fieldName: string, value: any) => {
    const status = getFieldStatus(fieldName, value);
    const statusColor = getStatusColor(status);
    const statusIcon = getStatusIcon(status);

    return (
      <div key={fieldName} className="flex items-center justify-between py-1 px-2 hover:bg-gray-100 rounded">
        <div className="flex items-center space-x-2">
          <span className={`text-xs font-mono ${statusColor}`}>{statusIcon}</span>
          <span className="text-xs font-mono text-gray-700">{fieldName}:</span>
        </div>
        <span className={`text-xs font-mono ${statusColor} max-w-32 truncate`} title={formatValue(value)}>
          {formatValue(value)}
        </span>
      </div>
    );
  };

  const renderFormFields = () => {
    const fields = state.formFields;
    return (
      <div className="space-y-2">
        {Object.keys(fields).map(category => (
          <div key={category} className="border border-gray-300 rounded p-2">
            <h4 className="text-xs font-bold text-gray-800 mb-2 uppercase">{category}</h4>
            <div className="space-y-1">
              {fields[category as keyof typeof fields].map((field: any) => (
                <div key={field.name} className="flex items-center justify-between py-1 px-2 hover:bg-gray-100 rounded">
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs ${field.required ? 'text-red-500' : 'text-gray-400'}`}>
                      {field.required ? '!' : '○'}
                    </span>
                    <span className="text-xs font-mono text-gray-700">{field.name}:</span>
                    <span className="text-xs text-gray-500">({field.type})</span>
                  </div>
                  <span className="text-xs text-gray-500">{field.label}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  if (!isVisible) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={toggleVisibility}
          className="bg-gray-800 text-white p-2 rounded-full shadow-lg hover:bg-gray-700 transition-colors"
          title="Show State Monitor"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 bg-white border border-gray-300 rounded-lg shadow-xl max-w-sm">
      {/* Header */}
      <div className="bg-gray-800 text-white p-3 rounded-t-lg flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <span className="text-sm font-bold">State Monitor</span>
        </div>
        <div className="flex items-center space-x-1">
          <button
            onClick={toggleExpanded}
            className="text-white hover:text-gray-300 transition-colors"
            title={isExpanded ? "Collapse" : "Expand"}
          >
            <svg className={`w-4 h-4 transform transition-transform ${isExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <button
            onClick={toggleVisibility}
            className="text-white hover:text-gray-300 transition-colors"
            title="Hide"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className={`transition-all duration-300 ${isExpanded ? '' : 'max-h-[90px]'} overflow-hidden`}>
        <div className="p-3 space-y-3">
          {/* Application Info */}
          <div className="bg-blue-50 border border-blue-200 rounded p-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-blue-800">Step:</span>
              <span className="text-xs text-blue-600">{state.currentStep}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-blue-800">App ID:</span>
              <span className="text-xs text-blue-600 font-mono">{state.applicationId || 'None'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-blue-800">Completed:</span>
              <span className={`text-xs ${state.isCompleted ? 'text-green-600' : 'text-red-500'}`}>
                {state.isCompleted ? 'Yes' : 'No'}
              </span>
            </div>
          </div>

          {/* Form Data */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-gray-800 uppercase">Form Data</h4>
            <div className="space-y-1">
              {Object.keys(state).map(key => {
                if (key === 'formFields' || key === 'currentStep' || key === 'isCompleted' || key === 'applicationId') {
                  return null;
                }
                return renderField(key, state[key as keyof typeof state]);
              })}
            </div>
          </div>

          {/* Flat Form Data for API */}
          {/* {isExpanded && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-gray-800 uppercase">Flat Form Data (API)</h4>
                <button
                  onClick={copyApiPayload}
                  className={`text-xs px-2 py-1 rounded ${
                    copySuccess 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-primary-100 text-primary-700 hover:bg-primary-200'
                  } transition-colors`}
                  title="Copy API Payload to Clipboard"
                >
                  {copySuccess ? 'Copied!' : 'Copy API'}
                </button>
              </div>
              <div className="max-h-32 overflow-y-auto space-y-1">
                {Object.entries(transformApplicationStateToFlat(state)).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between py-1 px-2 hover:bg-gray-100 rounded">
                    <span className="text-xs font-mono text-gray-700">{key}:</span>
                    <span className="text-xs font-mono text-gray-600 max-w-32 truncate" title={formatValue(value)}>
                      {formatValue(value)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )} */}

          {/* Form Fields Configuration */}
          {/* {isExpanded && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-gray-800 uppercase">Form Fields Config</h4>
              <div className="max-h-32 overflow-y-auto">
                {renderFormFields()}
              </div>
            </div>
          )} */}

          {/* Legend */}
          {/* <div className="bg-gray-50 border border-gray-200 rounded p-2">
            <h5 className="text-xs font-bold text-gray-800 mb-1">Legend:</h5>
            <div className="space-y-1 text-xs">
              <div className="flex items-center space-x-2">
                <span className="text-green-600">✓</span>
                <span className="text-gray-600">Filled</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-gray-400">○</span>
                <span className="text-gray-600">Empty (Optional)</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-red-500">!</span>
                <span className="text-gray-600">Required (Empty)</span>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default StateMonitor;
