const inputTextFields = (handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void, name:string, label:string, required:boolean, value?: string | number) => {
    return (
      <div>
        <label className="block text-sm font-medium text-gray-700">{label} {required ? '*' : ''}</label>
        <input type="text" name={name} value={value || ''} placeholder={label} required={required} className="form-input" onChange={handleInputChange} />
      </div>
    )
  }

  const inputNumberFields = (handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void, name:string, label:string, required:boolean, value?: string | number) => {
    return (
      <div>
        <label className="block text-sm font-medium text-gray-700">{label} {required ? '*' : ''}</label>
        <input type="number" name={name} value={value || ''} placeholder={label} required={required} className="form-input" onChange={handleInputChange} />
      </div>
    )
  }

  const inputSelectFields = (handleInputChange: (e: React.ChangeEvent<HTMLSelectElement>) => void, name:string, label:string, required:boolean, options:any[], value?: string | number) => {
    return (
      <div>
        <label className="block text-sm font-medium text-gray-700">{label} {required ? '*' : ''}</label>
        <select value={value || ''} name={name} required={required} className="form-input" onChange={handleInputChange}>
          <option value="" disabled={true}>請選擇{label}</option>
          {options.map((option: { label: string, value: string }) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </div>
    )
  }

  const inputDateFields = (handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void, name:string, label:string, required:boolean, value?: string | number) => {
    return (
      <div>
        <label className="block text-sm font-medium text-gray-700">{label} {required ? '*' : ''}</label>
        <input type="date" name={name} value={value || ''} required={required} className="form-input" onChange={handleInputChange} />
      </div>
    )
  }

const inputField = (field: any, handleInputChange: any, value?: string | number) => {
    switch (field.type) {
        case 'text':
            return inputTextFields(handleInputChange, field.name, field.label, field.required, value)
        case 'number':
            return inputNumberFields(handleInputChange, field.name, field.label, field.required, value)
        case 'select':
            return inputSelectFields(handleInputChange, field.name, field.label, field.required, field.options, value)
        case 'date':
            return inputDateFields(handleInputChange, field.name, field.label, field.required, value)
    }
    return (
        null
    )
}

  export {inputField }