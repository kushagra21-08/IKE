// Finance data conforming to public.settings and public.transactions:
// public.settings: opening_bank, opening_dean, opening_bitsaa, financial_year
// public.transactions: id (uuid), date (date), account ('bank'|'dean'|'bitsaa'), type ('income'|'expense'), amount (numeric), description, vendor_source, payment_method, is_reimbursable, remarks

export const SETTINGS = {
  id: 'singleton',
  opening_bank: 28450,
  opening_dean: 9200,
  opening_bitsaa: 5000,
  financial_year: '2025-26',
  updated_at: '2026-10-26T00:00:00Z',
};

export const FINANCIAL_ACCOUNTS = [
  {
    id: 'bank',
    account: 'bank',
    name: 'Bank Account',
    subname: 'Primary Club Account (SBI)',
    balance: 28450,
    accountNumber: '•••• 4892',
    color: 'blue',
  },
  {
    id: 'dean',
    account: 'dean',
    name: 'Dean Student Affairs',
    subname: 'Institutional Grant & Reimbursements',
    balance: 9200,
    accountNumber: 'DEAN-GR-2025-26',
    color: 'emerald',
  },
  {
    id: 'bitsaa',
    account: 'bitsaa',
    name: 'BITSAA Alumni Fund',
    subname: 'Motorsport Chapter Endowment',
    balance: 5000,
    accountNumber: 'BITSAA-MS-11',
    color: 'amber',
  },
];

export const MONTHLY_DATA = [
  { month: 'Jan', income: 16500, expenses: 13200 },
  { month: 'Feb', income: 20400, expenses: 15800 },
  { month: 'Mar', income: 21800, expenses: 16900 },
  { month: 'Apr', income: 24200, expenses: 18100 },
  { month: 'May', income: 23600, expenses: 17400 },
  { month: 'Jun', income: 28300, expenses: 18300 },
];

export const EXPENSE_CATEGORIES = [
  'Parts & Consumables',
  'Tools & Equipment',
  'Safety & Race Gear',
  'Competition & Registration',
  'Workshop Maintenance',
  'Marketing & Merchandise',
  'Electronics & Sensors',
  'Logistics & Travel',
];

export const INCOME_CATEGORIES = [
  'Corporate Sponsorship',
  'University / Dean Grant',
  'Alumni Endowment (BITSAA)',
  'Club Merchandise',
  'Member Contributions',
  'Crowdfunding',
];

export const PAYMENT_METHODS = [
  'Cash',
  'Bank Transfer (UPI / NEFT)',
  'Debit / Credit Card',
  'Institutional Voucher',
];

export const INITIAL_TRANSACTIONS = [
  {
    id: 'e0000000-0000-4000-8000-000000000001',
    date: '2026-10-24',
    account: 'bank',
    type: 'expense',
    amount: 3200,
    description: 'High-voltage copper busbars and heat-shrink sleeving',
    vendor_source: 'Apex Electrical Suppliers',
    payment_method: 'Bank Transfer (UPI / NEFT)',
    is_reimbursable: false,
    remarks: 'Tractive battery pack assembly line',
  },
  {
    id: 'e0000000-0000-4000-8000-000000000002',
    date: '2026-10-23',
    account: 'dean',
    type: 'income',
    amount: 15000,
    description: 'Quarterly Formula Student Research Allocation',
    vendor_source: 'Dean of Student Affairs',
    payment_method: 'Institutional Voucher',
    is_reimbursable: false,
    remarks: 'Disbursed directly into Dean SWD grant ledger',
  },
  {
    id: 'e0000000-0000-4000-8000-000000000003',
    date: '2026-10-22',
    account: 'bitsaa',
    type: 'income',
    amount: 25000,
    description: 'BITSAA Motorsport Alumni Sponsorship Grant',
    vendor_source: 'BITSAA Global Alumni Network',
    payment_method: 'Bank Transfer (UPI / NEFT)',
    is_reimbursable: false,
    remarks: 'Endowment for electric vehicle telemetry and datalogging',
  },
  {
    id: 'e0000000-0000-4000-8000-000000000004',
    date: '2026-10-21',
    account: 'bank',
    type: 'expense',
    amount: 1850,
    description: 'Chassis TIG welding argon gas refilling cylinder',
    vendor_source: 'National Industrial Gases',
    payment_method: 'Debit / Credit Card',
    is_reimbursable: true,
    remarks: 'Roll cage fabrication setup',
  },
  {
    id: 'e0000000-0000-4000-8000-000000000005',
    date: '2026-10-18',
    account: 'bank',
    type: 'expense',
    amount: 4500,
    description: 'CAN-bus logging shield & isolated transceivers',
    vendor_source: 'RoboElements Hub',
    payment_method: 'Bank Transfer (UPI / NEFT)',
    is_reimbursable: false,
    remarks: 'ECU telemetry bench harness testing',
  },
];
