// Utility to transform categorized form data to flat array for API submission

export interface FormField {
  name: string;
  label: string;
  required: boolean;
  type: string;
  value?: any;
  options?: Array<{ label: string; value: string }>;
  min?: number;
  max?: number;
}

export interface CategorizedFormData {
  personal: FormField[];
  loan: FormField[];
  expense: FormField[];
  address: FormField[];
  occupation: FormField[];
  company: FormField[];
}

export interface FlatFormData {
  [key: string]: any;
}

/**
 * Transform categorized form data from CMS structure to flat array for API submission
 * @param categorizedData - The categorized form data from CMS
 * @param applicationState - The current application state with field values
 * @returns Flat object with all field values
 */
export const transformToFlatFormData = (
  categorizedData: CategorizedFormData,
  applicationState: any
): FlatFormData => {
  const flatData: FlatFormData = {};

  // Process each category
  Object.keys(categorizedData).forEach(category => {
    const fields = categorizedData[category as keyof CategorizedFormData];
    
    fields.forEach(field => {
      // Get the value from application state
      const value = applicationState[field.name];
      
      // Transform the value based on field type
      let transformedValue = value;
      
      if (field.type === 'number' && value !== '') {
        transformedValue = parseFloat(value) || 0;
      } else if (field.type === 'date' && value) {
        // Ensure date is in proper format
        transformedValue = new Date(value).toISOString().split('T')[0];
      } else if (field.type === 'select' && value) {
        // Keep the selected value as is
        transformedValue = value;
      } else if (field.type === 'text' && value) {
        // Trim whitespace for text fields
        transformedValue = value.toString().trim();
      }
      
      // Only include fields that have values or are required
      if (transformedValue !== '' && transformedValue !== null && transformedValue !== undefined) {
        flatData[field.name] = transformedValue;
      }
    });
  });

  return flatData;
};

/**
 * Transform application state directly to flat form data
 * @param applicationState - The current application state
 * @returns Flat object with all field values
 */
export const transformApplicationStateToFlat = (applicationState: any): FlatFormData => {
  const flatData: FlatFormData = {};
  
  // List of all possible field names from the application state
  const fieldNames = [
    // Step 0
    'idNumber',
    'mobileNumber', 
    'promoCode',
    
    // Step 1: Personal
    'firstName',
    'lastName',
    'email',
    'dateOfBirth',
    
    // Step 1: Loan
    'loanAmount',
    'loanTerm',
    'loanPurpose',
    
    // Step 1: Expense
    'monthlyIncome',
    'monthlyExpense',
    'existingLoans',
    
    // Step 2: Address
    'address',
    'region',
    'area',
    'housingType',
    'contactNumber',
    
    // Step 2: Occupation
    'employmentType',
    'employmentStatus',
    'companyName',
    'jobTitle',
    'workExperience',
    
    // Step 2: Company
    'companyAddress',
    'companyRegion',
    'companyArea',
    'companyContactNumber',
  ];

  fieldNames.forEach(fieldName => {
    const value = applicationState[fieldName];
    
    if (value !== '' && value !== null && value !== undefined) {
      // Transform values based on field type
      if (fieldName.includes('Amount') || fieldName.includes('Income') || fieldName.includes('Expense') || fieldName.includes('Loans')) {
        // Number fields
        flatData[fieldName] = parseFloat(value) || 0;
      } else if (fieldName.includes('Date') || fieldName === 'dateOfBirth') {
        // Date fields
        flatData[fieldName] = new Date(value).toISOString().split('T')[0];
      } else {
        // Text and select fields
        flatData[fieldName] = value.toString().trim();
      }
    }
  });

  return flatData;
};

/**
 * Create API submission payload with metadata
 * @param applicationState - The current application state
 * @param applicationId - The application ID
 * @returns Complete API payload
 */
export const createApiSubmissionPayload = (
  applicationState: any,
  applicationId: string
): any => {
  const flatFormData = transformApplicationStateToFlat(applicationState);
  
  return {
    applicationId,
    submittedAt: new Date().toISOString(),
    status: 'submitted',
    formData: flatFormData,
    metadata: {
      totalFields: Object.keys(flatFormData).length,
      submissionSource: 'web_application',
      version: '1.0.0'
    }
  };
};

/**
 * Validate flat form data before submission
 * @param flatData - The flat form data
 * @param requiredFields - Array of required field names
 * @returns Validation result
 */
export const validateFlatFormData = (
  flatData: FlatFormData,
  requiredFields: string[]
): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  requiredFields.forEach(fieldName => {
    if (!flatData[fieldName] || flatData[fieldName] === '') {
      errors.push(`${fieldName} is required`);
    }
  });
  
  // Additional validations
  if (flatData.email && !flatData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
    errors.push('Invalid email format');
  }
  
  if (flatData.loanAmount && (flatData.loanAmount < 1000 || flatData.loanAmount > 1000000)) {
    errors.push('Loan amount must be between 1,000 and 1,000,000');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export default {
  transformToFlatFormData,
  transformApplicationStateToFlat,
  createApiSubmissionPayload,
  validateFlatFormData
};
