'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Currency = 'GBP' | 'TRY';

export interface CurrencyDetails {
  code: Currency;
  symbol: string;
  name: string;
  locale: string;
}

export const CURRENCIES: Record<Currency, CurrencyDetails> = {
  GBP: {
    code: 'GBP',
    symbol: '£',
    name: 'British Pound',
    locale: 'en-GB',
  },
  TRY: {
    code: 'TRY',
    symbol: '₺',
    name: 'Turkish Lira',
    locale: 'tr-TR',
  },
};

export interface CurrencyContextType {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  toggleCurrency: () => void;
  symbol: string;
  currencyDetails: CurrencyDetails;
  formatPrice: (priceGBP: number, priceTRY: number) => string;
  formatAmount: (amount: number, currencyOverride?: Currency) => string;
  isHydrated: boolean;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

const STORAGE_KEY = 'penna_currency';

export interface CurrencyProviderProps {
  children: ReactNode;
  defaultCurrency?: Currency;
}

export function CurrencyProvider({
  children,
  defaultCurrency = 'GBP',
}: CurrencyProviderProps) {
  const [currency, setCurrencyState] = useState<Currency>(defaultCurrency);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCurrency = localStorage.getItem(STORAGE_KEY) as Currency | null;
      if (savedCurrency && (savedCurrency === 'GBP' || savedCurrency === 'TRY')) {
        setCurrencyState(savedCurrency);
      }
    } catch {
      // Ignore localStorage errors
    } finally {
      setIsHydrated(true);
    }
  }, []);

  const setCurrency = (newCurrency: Currency) => {
    setCurrencyState(newCurrency);
    try {
      localStorage.setItem(STORAGE_KEY, newCurrency);
    } catch {
      // Ignore localStorage errors
    }
  };

  const toggleCurrency = () => {
    setCurrency(currency === 'GBP' ? 'TRY' : 'GBP');
  };

  const formatPrice = (priceGBP: number, priceTRY: number): string => {
    if (currency === 'GBP') {
      const gbpVal = priceGBP ?? 0;
      return `£${gbpVal.toFixed(2)}`;
    }
    const tryVal = priceTRY ?? 0;
    return `₺${Number.isInteger(tryVal) ? tryVal.toLocaleString('tr-TR') : tryVal.toFixed(2)}`;
  };

  const formatAmount = (amount: number, currencyOverride?: Currency): string => {
    const activeCurrency = currencyOverride || currency;
    const val = amount ?? 0;
    if (activeCurrency === 'GBP') {
      return `£${val.toFixed(2)}`;
    }
    return `₺${Number.isInteger(val) ? val.toLocaleString('tr-TR') : val.toFixed(2)}`;
  };

  const currencyDetails = CURRENCIES[currency];
  const symbol = currencyDetails.symbol;

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        toggleCurrency,
        symbol,
        currencyDetails,
        formatPrice,
        formatAmount,
        isHydrated,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextType {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
}

export { CurrencyContext };
