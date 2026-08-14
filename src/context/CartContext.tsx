'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';
import { Book, BookFormat } from '../data/books';

export interface CartItem {
  id: string; // Composite key: `${book.id}-${format}`
  book: Book;
  format: BookFormat;
  quantity: number;
  unitPriceGBP: number;
  unitPriceTRY: number;
}

export const FREE_SHIPPING_THRESHOLD_GBP = 50;
export const FREE_SHIPPING_THRESHOLD_TRY = 1500;

export function getFormatPrice(
  book: Book,
  format: BookFormat = 'hardcover'
): { priceGBP: number; priceTRY: number } {
  if (format === 'ebook') {
    return {
      priceGBP: Math.round(book.priceGBP * 0.45 * 100) / 100 || 9.99,
      priceTRY: Math.round(book.priceTRY * 0.45) || 350,
    };
  }
  if (format === 'paperback') {
    return {
      priceGBP: Math.round(book.priceGBP * 0.75 * 100) / 100 || 16.99,
      priceTRY: Math.round(book.priceTRY * 0.75) || 600,
    };
  }
  // Default / Hardcover
  return {
    priceGBP: book.priceGBP,
    priceTRY: book.priceTRY,
  };
}

export interface CartContextType {
  items: CartItem[];
  addItem: (book: Book, format?: BookFormat, quantity?: number) => void;
  removeItem: (itemId: string) => void;
  updateQty: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  totalCount: number;
  subtotalGBP: number;
  subtotalTRY: number;
  freeShippingThresholdGBP: number;
  freeShippingThresholdTRY: number;
  freeShippingProgressGBP: number;
  freeShippingProgressTRY: number;
  isFreeShippingEligibleGBP: boolean;
  isFreeShippingEligibleTRY: boolean;
  amountNeededForFreeShippingGBP: number;
  amountNeededForFreeShippingTRY: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  isHydrated: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = 'penna_cart_v1';

export interface CartProviderProps {
  children: ReactNode;
  initialItems?: CartItem[];
}

export function CartProvider({ children, initialItems = [] }: CartProviderProps) {
  const [items, setItems] = useState<CartItem[]>(initialItems);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  // Load cart from localStorage on mount (hydration safe)
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignore localStorage read errors
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Sync cart to localStorage whenever items change after initial hydration
  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore localStorage write errors
    }
  }, [items, isHydrated]);

  const addItem = (
    book: Book,
    format: BookFormat = 'hardcover',
    quantity: number = 1
  ) => {
    if (quantity <= 0) return;
    const selectedFormat: BookFormat =
      format || (book.formats && book.formats[0]) || 'hardcover';
    const itemId = `${book.id}-${selectedFormat}`;
    const { priceGBP, priceTRY } = getFormatPrice(book, selectedFormat);

    setItems((prevItems) => {
      const existingIndex = prevItems.findIndex((item) => item.id === itemId);
      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prevItems,
        {
          id: itemId,
          book,
          format: selectedFormat,
          quantity,
          unitPriceGBP: priceGBP,
          unitPriceTRY: priceTRY,
        },
      ];
    });
  };

  const removeItem = (itemId: string) => {
    setItems((prevItems) =>
      prevItems.filter((item) => item.id !== itemId && item.book.id !== itemId)
    );
  };

  const updateQty = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemId || item.book.id === itemId
          ? { ...item, quantity: Math.min(99, quantity) }
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const toggleCart = () => setIsCartOpen((prev) => !prev);

  // Derived calculations
  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotalGBP = useMemo(
    () =>
      Math.round(
        items.reduce(
          (sum, item) => sum + item.unitPriceGBP * item.quantity,
          0
        ) * 100
      ) / 100,
    [items]
  );

  const subtotalTRY = useMemo(
    () =>
      Math.round(
        items.reduce(
          (sum, item) => sum + item.unitPriceTRY * item.quantity,
          0
        ) * 100
      ) / 100,
    [items]
  );

  const freeShippingProgressGBP = useMemo(
    () =>
      Math.min(
        100,
        Math.round((subtotalGBP / FREE_SHIPPING_THRESHOLD_GBP) * 100)
      ),
    [subtotalGBP]
  );

  const freeShippingProgressTRY = useMemo(
    () =>
      Math.min(
        100,
        Math.round((subtotalTRY / FREE_SHIPPING_THRESHOLD_TRY) * 100)
      ),
    [subtotalTRY]
  );

  const isFreeShippingEligibleGBP = subtotalGBP >= FREE_SHIPPING_THRESHOLD_GBP;
  const isFreeShippingEligibleTRY = subtotalTRY >= FREE_SHIPPING_THRESHOLD_TRY;

  const amountNeededForFreeShippingGBP = Math.max(
    0,
    Math.round((FREE_SHIPPING_THRESHOLD_GBP - subtotalGBP) * 100) / 100
  );

  const amountNeededForFreeShippingTRY = Math.max(
    0,
    Math.round((FREE_SHIPPING_THRESHOLD_TRY - subtotalTRY) * 100) / 100
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQty,
        clearCart,
        totalCount,
        subtotalGBP,
        subtotalTRY,
        freeShippingThresholdGBP: FREE_SHIPPING_THRESHOLD_GBP,
        freeShippingThresholdTRY: FREE_SHIPPING_THRESHOLD_TRY,
        freeShippingProgressGBP,
        freeShippingProgressTRY,
        isFreeShippingEligibleGBP,
        isFreeShippingEligibleTRY,
        amountNeededForFreeShippingGBP,
        amountNeededForFreeShippingTRY,
        isCartOpen,
        setIsCartOpen,
        openCart,
        closeCart,
        toggleCart,
        isHydrated,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextType {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

export { CartContext };
