const inputTextFields = (handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void, name:string, label:string, required:boolean) => {
    return (
      <div>
        <label className="block text-sm font-medium text-gray-700">{label} {required ? '*' : ''}</label>
        <input type="text" name={name} placeholder={label} required={required} className="w-full block border border-gray-300 p-2" onChange={handleInputChange} />
      </div>
    )
  }

  const inputNumberFields = (handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void, name:string, label:string, required:boolean) => {
    return (
      <div>
        <label className="block text-sm font-medium text-gray-700">{label} {required ? '*' : ''}</label>
        <input type="number" name={name} placeholder={label} required={required} className="w-full block border border-gray-300 p-2" onChange={handleInputChange} />
      </div>
    )
  }

  const inputSelectFields = (handleInputChange: (e: React.ChangeEvent<HTMLSelectElement>) => void, name:string, label:string, required:boolean, options:any[]) => {
    return (
      <div>
        <label className="block text-sm font-medium text-gray-700">{label} {required ? '*' : ''}</label>
        <select defaultValue={''} name={name} required={required} className="w-full block border border-gray-300 p-2" onChange={handleInputChange}>
          <option value="" disabled={true}>請選擇{label}</option>
          {options.map((option: { label: string, value: string }) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </div>
    )
  }

  const inputDateFields = (handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void, name:string, label:string, required:boolean) => {
    return (
      <div>
        <label className="block text-sm font-medium text-gray-700">{label} {required ? '*' : ''}</label>
        <input type="date" name={name} required={required} className="w-full block border border-gray-300 p-2" onChange={handleInputChange} />
      </div>
    )
  }

const inputField = (field: any, handleInputChange: any) => {
    switch (field.type) {
        case 'text':
            return inputTextFields(handleInputChange, field.name, field.label, field.required)
        case 'number':
            return inputNumberFields(handleInputChange, field.name, field.label, field.required)
        case 'select':
            return inputSelectFields(handleInputChange, field.name, field.label, field.required, field.options)
        case 'date':
            return inputDateFields(handleInputChange, field.name, field.label, field.required)
    }
    return (
        null
    )
}

  export {inputField }