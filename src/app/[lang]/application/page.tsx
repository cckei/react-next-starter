"use client"

import { use, useReducer, useState } from 'react'
import { LocalePageProps, Language } from "@/app/types/locales";
import { sampleFormFields } from './data'
import { inputField } from './inputs'
import { validateStep1 } from './validation'


interface formSubmission {
  lastName: string
  firstName: string
  idNumber: string
  phone: string
  email: string
  loanAmount: number | string
  loanTerm: string
  monthlyInstallment: number | string
  monthlyExpense: number | string
}

// create action/reducer/dispatch/state to handle the form input changes
const initialFormState: formSubmission = {
  lastName: '',
  firstName: '',
  idNumber: '',
  phone: '',
  email: '',
  loanAmount: '',
  loanTerm: '',
  monthlyInstallment: '',
  monthlyExpense: ''
}
type formAction = {
  type: 'UPDATE_FORM'
  payload: formSubmission
}
const formReducer = (state: formSubmission, action: formAction) => {
  switch (action.type) {
    case 'UPDATE_FORM':
      return { ...state, ...action.payload }
    default:
      return state
  }
}

export default function Page({ params }: LocalePageProps) {
  const { lang, slug } = use(params)
  const [step, setStep] = useState(0)
  const [formState, formDispatch] = useReducer(formReducer, initialFormState)
  const [errors, setErrors] = useState<string[]>([])
  const formFields = sampleFormFields;
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    formDispatch({ type: 'UPDATE_FORM', payload: { [name as keyof formSubmission]: value as string | number | string[] } })
  }

  const activeNextButton = () => {
    return true;
    // return step === 0 && validateStep1(formFields, formState).isValid ;
  }

  const handleNextStep = () => {
    const { isValid, errors } = validateStep1(formFields, formState)
    setErrors(errors)
    if (step === 0 && isValid) {
      setStep(step + 1)
    }
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log(formState)
  }

  const errorMessages = () => {
    if (errors.length > 0) {
      return (
        <div className="text-red-500">
          {errors.map((error) => (
            <div key={error}>{error}<br /></div>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="container mx-auto">
      <h1>Preview</h1>
      <pre>{JSON.stringify(formState, null, 2)}</pre>

      <form onSubmit={handleSubmit} className="max-w-[640px] mx-auto">
      {
        // step login: personal + loan + expense
        step === 0 && (
          <div>
            { errorMessages() }

            <div>
              <h2 className="mt-10 mb-4">個人資料</h2>
              <div className="grid grid-cols-1 gap-4 p-4 border border-gray-300 rounded-md">
                {formFields.personal.map((field) => (
                  <div key={field.name}>
                    {inputField(field, handleInputChange)}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="mt-10 mb-4">貸款資料</h2>
              <div className="grid grid-cols-1 gap-4 p-4 border border-gray-300 rounded-md">
                {formFields.loan.map((field) => (
                  <div key={field.name}>
                    {inputField(field, handleInputChange)}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="mt-10 mb-4">每月支出</h2>
              <div className="grid grid-cols-1 gap-4 p-4 border border-gray-300 rounded-md">
                {formFields.expense.map((field) => (
                  <div key={field.name}>
                    {inputField(field, handleInputChange)}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mt-[200px]"></div>

            <div className="fixed p-4 border-t border-gray-300 bottom-0 left-0 right-0 bg-white w-full flex justify-end">
              <button onClick={handleNextStep} className={` bg-blue-500 text-white px-4 py-2 rounded-md ${activeNextButton() ? 'opacity-100' : 'opacity-50'}`}>下一頁</button>
            </div>
          </div>
        )
      }
      </form>
    </div>
  )
}