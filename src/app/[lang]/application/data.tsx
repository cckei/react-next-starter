const sampleFormFields = {
    personal: [
        {
            name: 'lastName',
            label: '姓氏(英文)',
            required: true,
            type: 'text',
        },
        {
            name: 'firstName',
            label: '名字(英文)',
            required: true,
            type: 'text',
        },
        {
            name: 'idNumber',
            label: '身份證號碼',
            required: true,
            type: 'text',
        },
        {
            name: 'phone',
            label: '手機號碼',
            required: true,
            type: 'text',
        },
        {
            name: 'email',
            label: '電郵地址',
            required: true,
            type: 'text',
        },
    ],
    loan: [
        {
            name: 'loanAmount',
            label: '貸款金額(HKD)',
            required: true,
            type: 'number',
            min: 10000,
            max: 1000000,
            step: 1000,
        },
        {
            name: 'loanTerm',
            label: '貸款期限',
            required: true,
            type: 'select',
            options: [
                { label: '1年', value: '1' },
                { label: '2年', value: '2' },
                { label: '3年', value: '3' },
                { label: '4年', value: '4' },
                { label: '5年', value: '5' }
            ]
        }
    ],
    expense: [
        {
            name: 'monthlyInstallment',
            label: '每月貸款總供款額(本公司之每月供款除外)HK$',
            required: true,
            type: 'number',
            min: 1000,
            max: 1000000,
            step: 1000,
        },
        {
            name: 'monthlyExpense',
            label: '每月支出(HKD)',
            required: true,
            type: 'number',
            min: 1000,
            max: 1000000,
            step: 1000,
        },
    ],
    address: [
        {
            name: 'address',
            label: '地址',
            required: true,
            type: 'text',
        },
        {
            name: 'region',
            label: '區域',
            required: true,
            type: 'select',
            options: [
            ]
        },
        {
            name: 'area',
            label: '地區',
            required: true,
            type: 'select',
            options: [
            ]
        },
        {
            name: 'housingType',
            label: '住宅類型',
            required: true,
            type: 'select',
            options: [
            ]
        },
        {
            name: 'contactNumber',
            label: '住宅電話號碼',
            required: false,
            type: 'number'
        }
    ],
    employment: [
        {
            name: 'employmentType',
            label: '職業類型',
            required: true,
            type: 'select',
            options: [
            ]
        },
        {
            name: 'employmentStatus',
            label: '職業狀態',
            required: true,
            type: 'select',
            options: [
            ]
        },
        {
            name: 'employmentIncome',
            label: '月入',
            required: true,
            type: 'number',
        }
    ],
    company: [
        {
            name: 'company_address',
            label: '地址',
            required: true,
            type: 'text',
        },
        {
            name: 'company_region',
            label: '區域',
            required: true,
            type: 'select',
            options: [
            ]
        },
        {
            name: 'company_area',
            label: '地區',
            required: true,
            type: 'select',
            options: [
            ]
        },
        {
            name: 'company_contactNumber',
            label: '公司電話號碼',
            required: false,
            type: 'number'
        }
    ],
}

export { sampleFormFields }