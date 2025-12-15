'use client';

import React, { createContext, useContext, useReducer, ReactNode } from 'react';

// Application State Types
export interface ApplicationState {
  // Step 0: Application Start
  idNumber: string;
  mobileNumber: string;
  promoCode: string;
  
  // Step 1: Personal Information
  firstName: string;
  lastName: string;
  email: string;
  dateOfBirth: string;
  
  // Step 1: Loan Details
  loanAmount: number | '';
  loanTerm: string;
  loanPurpose: string;
  
  // Step 1: Expense
  monthlyIncome: number | '';
  monthlyExpense: number | '';
  existingLoans: number | '';
  
  // Step 2: Address
  address: string;
  region: string;
  area: string;
  housingType: string;
  contactNumber: string;
  
  // Step 2: Occupation
  employmentType: string;
  employmentStatus: string;
  companyName: string;
  jobTitle: string;
  workExperience: string;
  
  // Step 2: Company Details
  companyAddress: string;
  companyRegion: string;
  companyArea: string;
  companyContactNumber: string;
  
  // Application Flow
  currentStep: number;
  isCompleted: boolean;
  applicationId: string;
  
  // Form Fields Configuration (from CMS)
  formFields: {
    personal: any[];
    loan: any[];
    expense: any[];
    address: any[];
    occupation: any[];
    company: any[];
  };
}

// Action Types
export type ApplicationAction =
  | { type: 'UPDATE_FIELD'; field: keyof ApplicationState; value: any }
  | { type: 'UPDATE_MULTIPLE_FIELDS'; fields: Partial<ApplicationState> }
  | { type: 'NEXT_STEP' }
  | { type: 'PREVIOUS_STEP' }
  | { type: 'GO_TO_STEP'; step: number }
  | { type: 'RESET_APPLICATION' }
  | { type: 'SET_FORM_FIELDS'; formFields: ApplicationState['formFields'] }
  | { type: 'SET_APPLICATION_ID'; applicationId: string }
  | { type: 'COMPLETE_APPLICATION' };

// Initial State
const initialState: ApplicationState = {
  // Step 0
  idNumber: '',
  mobileNumber: '',
  promoCode: '',
  
  // Step 1: Personal
  firstName: '',
  lastName: '',
  email: '',
  dateOfBirth: '',
  
  // Step 1: Loan
  loanAmount: '',
  loanTerm: '',
  loanPurpose: '',
  
  // Step 1: Expense
  monthlyIncome: '',
  monthlyExpense: '',
  existingLoans: '',
  
  // Step 2: Address
  address: '',
  region: '',
  area: '',
  housingType: '',
  contactNumber: '',
  
  // Step 2: Occupation
  employmentType: '',
  employmentStatus: '',
  companyName: '',
  jobTitle: '',
  workExperience: '',
  
  // Step 2: Company
  companyAddress: '',
  companyRegion: '',
  companyArea: '',
  companyContactNumber: '',
  
  // Flow
  currentStep: 0,
  isCompleted: false,
  applicationId: '',
  
  // Form Fields
  formFields: {
    personal: [],
    loan: [],
    expense: [],
    address: [],
    occupation: [],
    company: [],
  },
};

// Reducer
const applicationReducer = (state: ApplicationState, action: ApplicationAction): ApplicationState => {
  switch (action.type) {
    case 'UPDATE_FIELD':
      return {
        ...state,
        [action.field]: action.value,
      };
    
    case 'UPDATE_MULTIPLE_FIELDS':
      return {
        ...state,
        ...action.fields,
      };
    
    case 'NEXT_STEP':
      return {
        ...state,
        currentStep: Math.min(state.currentStep + 1, 4), // Max step is 4 (thank you)
      };
    
    case 'PREVIOUS_STEP':
      return {
        ...state,
        currentStep: Math.max(state.currentStep - 1, 0),
      };
    
    case 'GO_TO_STEP':
      return {
        ...state,
        currentStep: action.step,
      };
    
    case 'RESET_APPLICATION':
      return initialState;
    
    case 'SET_FORM_FIELDS':
      return {
        ...state,
        formFields: action.formFields,
      };
    
    case 'SET_APPLICATION_ID':
      return {
        ...state,
        applicationId: action.applicationId,
      };
    
    case 'COMPLETE_APPLICATION':
      return {
        ...state,
        isCompleted: true,
        currentStep: 4, // Thank you page
      };
    
    default:
      return state;
  }
};

// Context
const ApplicationContext = createContext<{
  state: ApplicationState;
  dispatch: React.Dispatch<ApplicationAction>;
} | null>(null);

// Provider Component
export const ApplicationProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(applicationReducer, initialState);

  return (
    <ApplicationContext.Provider value={{ state, dispatch }}>
      {children}
    </ApplicationContext.Provider>
  );
};

// Custom Hook
export const useApplication = () => {
  const context = useContext(ApplicationContext);
  if (!context) {
    throw new Error('useApplication must be used within an ApplicationProvider');
  }
  return context;
};

// Helper Functions
export const getStepTitle = (step: number): string => {
  const titles = [
    'Application Start',
    'Personal Information',
    'Address & Occupation',
    'Review Application',
    'Thank You'
  ];
  return titles[step] || 'Unknown Step';
};

export const getStepDescription = (step: number): string => {
  const descriptions = [
    'Enter your ID number, mobile number, and promo code to start your loan application.',
    'Please provide your personal information, loan details, and monthly expenses.',
    'Please provide your address, occupation details, and company information.',
    'Please review all the information before submitting your application.',
    'Thank you for your application. We will process it and contact you soon.'
  ];
  return descriptions[step] || '';
};

export const isStepValid = (state: ApplicationState, step: number): boolean => {
  switch (step) {
    case 0:
      return !!(state.idNumber || state.mobileNumber);
    case 1:
      return !!(state.firstName && state.lastName && state.email && state.loanAmount);
    case 2:
      return !!(state.address && state.employmentType && state.companyName);
    case 3:
      return true; // Review step is always valid
    case 4:
      return state.isCompleted;
    default:
      return false;
  }
};
