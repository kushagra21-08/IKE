// Club Settings conforming to public.settings schema:
// id (text: 'singleton'), opening_bank (numeric), opening_dean (numeric),
// opening_bitsaa (numeric), financial_year (text), updated_at, updated_by

export const INITIAL_SETTINGS = {
  id: 'singleton',
  opening_bank: 145000,
  opening_dean: 85000,
  opening_bitsaa: 45000,
  financial_year: '2025-26',
  low_stock_threshold: 2,
  default_loan_days: 7,
  updated_at: new Date().toISOString(),
};
