// filled all required fields
const validator = {
    required: (field: any, value: string) => {

        console.log(field.name, field, value);

        if (!field.required) return true; // Skip validation if field is not required
        if (value === '' || value === null || value === undefined || value.trim() === '') {
            return false;
        }
        return true;
    },
    number: (field: any, value: string) => {
        if(field.type !== 'number') return true;
        if (!field.required && (value === '' || value === null || value === undefined)) return true; // Skip if not required and empty
        if(field.required && (value === '' || value === null || value === undefined || value.trim() === '')) {
            return false;
        }
        if(value && field.min && parseFloat(value) < field.min) {
            return false;
        }
        if(value && field.max && parseFloat(value) > field.max) {
            return false;
        }
        return true;
    },
    email: (field: any, value: string) => {
        if(field.name !== 'email') return true;
        if (!field.required && (value === '' || value === null || value === undefined)) return true; // Skip if not required and empty
        if (!value || value.trim() === '') return false; // Required email must have value
        return value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
    },
    phone: (field: any, value: string) => {
        if(field.name !== 'phone') return true;
        if (!field.required && (value === '' || value === null || value === undefined)) return true; // Skip if not required and empty
        if (!value || value.trim() === '') return false; // Required phone must have value
        return value.match(/^[0-9]{8}$/)
    },
}

const validateStep1 = (formFields: any, formState: any) => {
    let isValid: boolean = true;
    let errors: string[] = [];

    let allFields = [...formFields.personal, ...formFields.loan, ...formFields.expense];

    for (const field of allFields) {
        if (!validator.required(field, formState[field.name])) {
            isValid = false;
            errors.push(`${field.label} is required`);
        }
        if (!validator.number(field, formState[field.name])) {
            isValid = false;
            errors.push(`${field.label} is not a valid number`);
        }
        if (!validator.email(field, formState[field.name])) {
            isValid = false;
            errors.push(`${field.label} is not a valid email`);
        }
        if (!validator.phone(field, formState[field.name])) {
            isValid = false;
            errors.push(`${field.label} is not a valid phone`);
        }
    }

    return { isValid, errors };
}

export { validateStep1, validator };