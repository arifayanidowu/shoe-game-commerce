"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import { toast } from "sonner";
import { cartReducer, initialState } from "../reducers/cartReducer";
import { CartItem, CartState, CheckoutData } from "../types/cart";

interface CartContextType {
  state: CartState;
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  closeCart: () => void;
  checkout: (data: CheckoutData) => Promise<void>;
  getCartTotal: () => number;
  getCartItemCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("cart");
      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);
        dispatch({ type: "LOAD_CART", payload: parsedCart });
      }
    } catch (error) {
      console.error("Error loading cart from localStorage:", error);
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(state.items));
    } catch (error) {
      console.error("Error saving cart to localStorage:", error);
    }
  }, [state.items]);

  const addItem = useCallback((item: Omit<CartItem, "quantity">) => {
    dispatch({ type: "ADD_ITEM", payload: item });
    toast.success(`${item.name} added to cart!`);
  }, []);

  const removeItem = useCallback(
    (id: string) => {
      const item = state.items.find((item) => item.id === id);
      if (item) {
        dispatch({ type: "REMOVE_ITEM", payload: id });
        toast.success(`${item.name} removed from cart`);
      }
    },
    [state.items]
  );

  const updateQuantity = useCallback(
    (id: string, quantity: number) => {
      if (quantity <= 0) {
        const item = state.items.find((item) => item.id === id);
        if (item) {
          dispatch({ type: "REMOVE_ITEM", payload: id });
          toast.success(`${item.name} removed from cart`);
        }
      } else {
        dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } });
        toast.success("Cart updated");
      }
    },
    [state.items]
  );

  const clearCart = useCallback(() => {
    dispatch({ type: "CLEAR_CART" });
    toast.success("Cart cleared");
  }, []);

  const toggleCart = useCallback(() => {
    dispatch({ type: "TOGGLE_CART" });
  }, []);

  const closeCart = useCallback(() => {
    dispatch({ type: "CLOSE_CART" });
  }, []);

  const checkout = useCallback(async (data: CheckoutData) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Simulate successful checkout
      const orderNumber = Math.random()
        .toString(36)
        .substring(2, 9)
        .toUpperCase();

      toast.success(`Order #${orderNumber} placed successfully!`, {
        description: "You will receive a confirmation email shortly.",
        duration: 5000,
      });

      // Clear cart after successful checkout
      dispatch({ type: "CLEAR_CART" });

      // Close cart
      dispatch({ type: "CLOSE_CART" });

      return Promise.resolve();
    } catch (error) {
      toast.error("Checkout failed", {
        description: "Please try again or contact support.",
      });
      return Promise.reject(error);
    }
  }, []);

  const getCartTotal = useCallback(() => {
    return state.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }, [state.items]);

  const getCartItemCount = useCallback(() => {
    return state.items.reduce((count, item) => count + item.quantity, 0);
  }, [state.items]);

  const value: CartContextType = useMemo(
    () => ({
      state,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      toggleCart,
      closeCart,
      checkout,
      getCartTotal,
      getCartItemCount,
    }),
    [
      state,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      toggleCart,
      closeCart,
      checkout,
      getCartTotal,
      getCartItemCount,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
