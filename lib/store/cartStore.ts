import { create } from "zustand";
import { CartCustomization, CartItemType, CartStore } from "@/types"; // Assuming CartItem is also defined in @/types

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],

  getItem: (id: string) => {
    return get().items.find((i) => i.id === id);
  },

  addItem: (item) => {
    const customizations = item.customizations ?? [];

    set((state) => {
      const existingItemIndex = state.items.findIndex(
        (i) =>
          i.id === item.id &&
          areCustomizationsEqual(i.customizations ?? [], customizations)
      );

      if (existingItemIndex > -1) {
        return {
          items: state.items.map((i, idx) =>
            idx === existingItemIndex ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      } else {
        return {
          items: [...state.items, { ...item, quantity: 1, customizations }],
        };
      }
    });
  },

  removeItem: (id, customizations = []) => {
    set((state) => ({
      items: state.items.filter(
        (i) =>
          !(
            i.id === id &&
            areCustomizationsEqual(i.customizations ?? [], customizations)
          )
      ),
    }));
  },

  increaseQty: (id, customizations = []) => {
    set((state) => ({
      items: state.items.map((i) =>
        i.id === id &&
        areCustomizationsEqual(i.customizations ?? [], customizations)
          ? { ...i, quantity: i.quantity + 1 }
          : i
      ),
    }));
  },

  decreaseQty: (id, customizations = []) => {
    set((state) => ({
      items: state.items
        .map((i) =>
          i.id === id &&
          areCustomizationsEqual(i.customizations ?? [], customizations)
            ? { ...i, quantity: i.quantity - 1 }
            : i
        )
        .filter((i) => i.quantity > 0),
    }));
  },

  clearCart: () => set({ items: [] }),

  getTotalItems: () =>
    get().items.reduce((total, item) => total + item.quantity, 0),

  getTotalPrice: (items?: CartItemType[]) =>
    (items ?? get().items).reduce(
      (total, item) => total + calculateItemTotalPrice(item),
      0
    ),

  getTotalPriceByItemId: (id: string) => {
    return get().items.reduce((total, item) => {
      if (item.id === id) {
        return total + calculateItemTotalPrice(item);
      }
      return total;
    }, 0);
  },

  getTotalQuantityByItemId: (id: string) => {
    return get()
      .items.filter((i) => i.id === id)
      .reduce((total, item) => total + item.quantity, 0);
  },
}));

// Helper function to compare customizations for equality
function areCustomizationsEqual(
  a: CartCustomization[] = [],
  b: CartCustomization[] = []
): boolean {
  if (a.length !== b.length) return false;

  const aSorted = [...a].sort((x, y) => x.id.localeCompare(y.$id));
  const bSorted = [...b].sort((x, y) => x.id.localeCompare(y.$id));

  return aSorted.every((item, idx) => item.$id === bSorted[idx].$id);
}

// Reusable function to calculate the total price of a single cart item, including customizations
const calculateItemTotalPrice = (item: CartItemType): number => {
  const basePrice = item.price;
  const customizationPrice =
    item.customizations?.reduce(
      (sum: number, customization: CartCustomization) =>
        sum + customization.price,
      0
    ) ?? 0;
  return item.quantity * (basePrice + customizationPrice);
};
