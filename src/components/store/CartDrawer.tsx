'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useCart, useCurrency, useLanguage, CartItem } from '../../context';
import {
  ShoppingBag,
  X,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Truck,
  Sparkles,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';

export interface CartDrawerProps {
  className?: string;
}

export function CartDrawer({ className = '' }: CartDrawerProps) {
  const {
    items,
    removeItem,
    updateQty,
    clearCart,
    totalCount,
    subtotalGBP,
    subtotalTRY,
    freeShippingThresholdGBP,
    freeShippingThresholdTRY,
    freeShippingProgressGBP,
    freeShippingProgressTRY,
    isFreeShippingEligibleGBP,
    isFreeShippingEligibleTRY,
    amountNeededForFreeShippingGBP,
    amountNeededForFreeShippingTRY,
    isCartOpen,
    closeCart,
  } = useCart();

  const { lang, t, isHydrated: isLangHydrated } = useLanguage();
  const { currency, formatPrice, formatAmount } = useCurrency();

  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  const activeLang = isLangHydrated ? lang : 'tr';
  const isTRY = currency === 'TRY';

  const subtotal = isTRY ? subtotalTRY : subtotalGBP;
  const progressPercent = isTRY ? freeShippingProgressTRY : freeShippingProgressGBP;
  const isFreeShipping = isTRY ? isFreeShippingEligibleTRY : isFreeShippingEligibleGBP;
  const amountRemaining = isTRY
    ? amountNeededForFreeShippingTRY
    : amountNeededForFreeShippingGBP;

  // Lock body scroll when cart is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setCheckoutModalOpen(false);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen]);

  // Handle Escape key to close cart
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartOpen) {
        closeCart();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const handleSimulateCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutModalOpen(true);
    }, 800);
  };

  const handleFinishSimulation = () => {
    setCheckoutModalOpen(false);
    clearCart();
    closeCart();
  };

  return (
    <div
      className="cart-drawer-overlay"
      aria-modal="true"
      role="dialog"
      aria-label={t.cart.title}
    >
      {/* Backdrop */}
      <div
        className="cart-drawer-backdrop"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Slide-out Panel */}
      <div
        ref={drawerRef}
        className={`cart-drawer-panel ${className}`}
        id="cart-drawer-panel"
      >
        {/* Header */}
        <div className="cart-drawer-header">
          <div className="cart-header-title-box">
            <div className="cart-header-icon-wrap">
              <ShoppingBag size={20} className="text-gold" />
            </div>
            <div>
              <h2 className="cart-drawer-title">{t.cart.title}</h2>
              <span className="cart-item-count-badge">
                {totalCount}{' '}
                {totalCount === 1
                  ? t.cart.singleItem || 'ürün'
                  : t.cart.multipleItems || 'ürün'}
              </span>
            </div>
          </div>

          <button
            type="button"
            className="cart-close-btn"
            onClick={closeCart}
            aria-label={t.quickViewModal.close}
          >
            <X size={20} />
          </button>
        </div>

        {/* Free Shipping Progress Bar Banner */}
        <div className="cart-shipping-banner">
          <div className="cart-shipping-status-row">
            <div className="cart-shipping-icon-text">
              <Truck size={16} className="text-gold" />
              {isFreeShipping ? (
                <span className="shipping-text-earned">
                  <Sparkles size={13} className="inline-sparkle" />{' '}
                  {t.cart.freeShippingEarned}
                </span>
              ) : (
                <span className="shipping-text-needed">
                  {t.cart.freeShippingRemaining.replace(
                    '{amount}',
                    formatAmount(amountRemaining)
                  )}
                </span>
              )}
            </div>
            <span className="shipping-threshold-target">
              {formatAmount(
                isTRY ? freeShippingThresholdTRY : freeShippingThresholdGBP
              )}
            </span>
          </div>

          <div className="cart-progress-track">
            <div
              className={`cart-progress-fill ${isFreeShipping ? 'is-complete' : ''}`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Cart Body */}
        {items.length === 0 ? (
          /* Empty State */
          <div className="cart-empty-state">
            <div className="cart-empty-icon-halo">
              <BookOpen size={48} className="text-gold" />
            </div>
            <h3 className="cart-empty-title">{t.cart.emptyTitle}</h3>
            <p className="cart-empty-subtitle">{t.cart.emptySubtitle}</p>
            <Link
              href="/catalog"
              className="btn btn-gold cart-empty-cta"
              onClick={closeCart}
            >
              <span>{t.cart.continueShopping}</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          /* Line Items List */
          <div className="cart-items-container">
            <ul className="cart-items-list" aria-label="Shopping cart items">
              {items.map((item: CartItem) => {
                const itemTitle =
                  item.book.title[activeLang] ||
                  item.book.title.tr ||
                  item.book.title.en;
                const itemFormatLabel =
                  item.format === 'hardcover'
                    ? t.storeSection.formatHardcover
                    : item.format === 'paperback'
                    ? t.storeSection.formatPaperback
                    : t.storeSection.formatEbook;

                const itemUnitPrice = isTRY
                  ? item.unitPriceTRY
                  : item.unitPriceGBP;
                const itemTotalPrice = itemUnitPrice * item.quantity;

                return (
                  <li key={item.id} className="cart-item-row">
                    {/* Thumbnail */}
                    <div className="cart-item-thumb-wrapper">
                      <Link
                        href={`/books/${item.book.slug}`}
                        onClick={closeCart}
                        className="cart-item-thumb-link"
                      >
                        <img
                          src={item.book.coverImage}
                          alt={itemTitle}
                          className="cart-item-thumb-img"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src =
                              '/images/books/the-bosphorus-chronicles.svg';
                          }}
                        />
                      </Link>
                    </div>

                    {/* Details */}
                    <div className="cart-item-details">
                      <div className="cart-item-top">
                        <Link
                          href={`/books/${item.book.slug}`}
                          onClick={closeCart}
                          className="cart-item-title"
                        >
                          {itemTitle}
                        </Link>
                        <button
                          type="button"
                          className="cart-item-remove-btn"
                          onClick={() => removeItem(item.id)}
                          title={t.cart.remove}
                          aria-label={`${t.cart.remove} ${itemTitle}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <div className="cart-item-author">{item.book.author}</div>

                      <div className="cart-item-format-tag">
                        <span>{itemFormatLabel}</span>
                      </div>

                      {/* Bottom row: Stepper + Price */}
                      <div className="cart-item-bottom-bar">
                        <div
                          className="cart-stepper"
                          role="group"
                          aria-label="Item quantity"
                        >
                          <button
                            type="button"
                            className="cart-stepper-btn"
                            onClick={() => updateQty(item.id, item.quantity - 1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={13} />
                          </button>
                          <span className="cart-stepper-value">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            className="cart-stepper-btn"
                            onClick={() => updateQty(item.id, item.quantity + 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={13} />
                          </button>
                        </div>

                        <div className="cart-item-price-box">
                          <span className="cart-item-total-price">
                            {formatAmount(itemTotalPrice)}
                          </span>
                          {item.quantity > 1 && (
                            <span className="cart-item-unit-calc">
                              ({formatAmount(itemUnitPrice)} / ea)
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* Footer / Summary (Visible when items exist) */}
        {items.length > 0 && (
          <div className="cart-drawer-footer">
            {/* Subtotal Row */}
            <div className="cart-summary-row">
              <span className="cart-summary-label">{t.cart.subtotal}</span>
              <span className="cart-summary-value">
                {formatAmount(subtotal)}
              </span>
            </div>

            {/* Shipping Row */}
            <div className="cart-summary-row">
              <span className="cart-summary-label">{t.cart.shipping}</span>
              <span
                className={`cart-summary-value ${
                  isFreeShipping ? 'text-gold-light font-bold' : ''
                }`}
              >
                {isFreeShipping
                  ? t.cart.shippingFree
                  : formatAmount(isTRY ? 95 : 4.5)}
              </span>
            </div>

            {/* Total Row */}
            <div className="cart-summary-row cart-total-row">
              <span className="cart-total-label">{t.cart.total}</span>
              <span className="cart-total-amount">
                {formatAmount(
                  isFreeShipping
                    ? subtotal
                    : subtotal + (isTRY ? 95 : 4.5)
                )}
              </span>
            </div>

            {/* Checkout Action */}
            <button
              type="button"
              className="btn btn-gold btn-checkout-full"
              onClick={handleSimulateCheckout}
              disabled={isCheckingOut}
            >
              {isCheckingOut ? (
                <span>
                  {activeLang === 'tr'
                    ? 'İşlem Hazırlanıyor...'
                    : 'Securing Checkout...'}
                </span>
              ) : (
                <>
                  <ShieldCheck size={18} />
                  <span>{t.cart.checkout}</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>

            {/* Clear Cart Action */}
            <div className="cart-footer-actions-sub">
              <button
                type="button"
                className="cart-clear-link"
                onClick={clearCart}
              >
                <Trash2 size={13} />
                <span>{t.cart.clearCart}</span>
              </button>

              <div className="cart-ssl-badge">
                <ShieldCheck size={13} className="text-gold" />
                <span>{t.cart.securePayment}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Simulated Checkout Modal */}
      {checkoutModalOpen && (
        <div className="checkout-sim-overlay">
          <div className="checkout-sim-card">
            <div className="checkout-sim-icon-halo">
              <CheckCircle2 size={48} className="text-gold" />
            </div>
            <h3 className="checkout-sim-title">
              {activeLang === 'tr'
                ? 'Sipariş Simülasyonu Başarılı!'
                : 'Simulated Order Confirmed!'}
            </h3>
            <p className="checkout-sim-desc">
              {activeLang === 'tr'
                ? 'Bu bir PENNA BOOKS canlı vitrin simülasyonudur. Seçtiğiniz prestij kitapları ve yayın paketleri sipariş kaydı olarak işlenmiştir.'
                : 'This is a live preview simulation of the PENNA BOOKS store. Your prestige literary selection has been captured successfully.'}
            </p>

            <div className="checkout-sim-details-box">
              <div className="sim-row">
                <span>{activeLang === 'tr' ? 'Sipariş No:' : 'Order ID:'}</span>
                <strong className="text-gold">PENNA-{Math.floor(100000 + Math.random() * 900000)}</strong>
              </div>
              <div className="sim-row">
                <span>{activeLang === 'tr' ? 'Toplam:' : 'Total:'}</span>
                <strong>
                  {formatAmount(
                    isFreeShipping ? subtotal : subtotal + (isTRY ? 95 : 4.5)
                  )}
                </strong>
              </div>
              <div className="sim-row">
                <span>{activeLang === 'tr' ? 'Teslimat:' : 'Delivery:'}</span>
                <span>
                  {isFreeShipping
                    ? activeLang === 'tr'
                      ? 'Ücretsiz Küresel Kargo (2-4 İş Günü)'
                      : 'Free Global Express (2-4 Days)'
                    : activeLang === 'tr'
                    ? 'Standart Kargo'
                    : 'Standard Courier'}
                </span>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-gold btn-checkout-done"
              onClick={handleFinishSimulation}
            >
              {activeLang === 'tr' ? 'Alışverişi Tamamla' : 'Done & Clear Bag'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartDrawer;
