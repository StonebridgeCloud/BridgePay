import { appConfig } from '../config';
import { Currency, ExchangeQuote } from '../models/types';

interface ExchangeResponse {
  info: { rate: number };
  query: { from: string; to: string; amount: number };
}

export const getExchangeQuote = async (
  fromCurrency: Currency,
  toCurrency: Currency,
  amount: number
): Promise<ExchangeQuote> => {
  const url = `${appConfig.exchangeApiUrl}/convert?from=${fromCurrency}&to=${toCurrency}&amount=${amount}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Unable to retrieve exchange rate');
  }

  const result = (await response.json()) as ExchangeResponse;
  return {
    fromCurrency,
    toCurrency,
    rate: result.info.rate,
    originalAmount: amount,
    convertedAmount: Number((result.info.rate * amount).toFixed(2))
  };
};
