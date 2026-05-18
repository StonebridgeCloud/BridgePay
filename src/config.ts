export const appConfig = {
  port: process.env.PORT ? Number (process.env.PORT) : 4000,
  supportedCurrencies: ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'SGD', 'JPY', 'MXN', 'INR'],
  transferFeeRate: 0.005,
  minimumTransferAmount: 1,
  exchangeApiUrl: 'https://api.exchangerate.host',
  amlRiskCountries: ['IR', 'KP', 'SY', 'CU'],
  amlAmountThreshold: 10000,
  kycMinDocumentLength: 6
};
