"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { Dorm, MOCK_DORMS } from "@/data/dorms";

interface ToastMessage {
  id: string;
  message: string;
  type?: "info" | "warning" | "success";
}

interface PlatformContextType {
  favorites: string[];
  toggleFavorite: (dormId: string) => void;
  isFavorite: (dormId: string) => boolean;
  compareList: Dorm[];
  addToCompare: (dorm: Dorm) => boolean;
  removeFromCompare: (dormId: string) => void;
  clearCompare: () => void;
  isInCompare: (dormId: string) => boolean;
  toast: ToastMessage | null;
  showToast: (message: string, type?: "info" | "warning" | "success") => void;
  dismissToast: () => void;
}

const PlatformContext = createContext<PlatformContextType | undefined>(undefined);

const FAVORITES_STORAGE_KEY = "yerin_favorites_v1";
const COMPARE_STORAGE_KEY = "yerin_compare_ids_v1";

function getInitialFavorites(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const storedFavs = localStorage.getItem(FAVORITES_STORAGE_KEY);
    return storedFavs ? JSON.parse(storedFavs) : [];
  } catch {
    return [];
  }
}

function getInitialCompareList(): Dorm[] {
  if (typeof window === "undefined") return [];
  try {
    const storedCompareIds = localStorage.getItem(COMPARE_STORAGE_KEY);
    if (!storedCompareIds) return [];
    const ids: string[] = JSON.parse(storedCompareIds);
    return ids
      .map((id) => MOCK_DORMS.find((d) => d.id === id))
      .filter((d): d is Dorm => Boolean(d))
      .slice(0, 3);
  } catch {
    return [];
  }
}

export function PlatformProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(getInitialFavorites);
  const [compareList, setCompareList] = useState<Dorm[]>(getInitialCompareList);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  // Sync favorites to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage errors
    }
  }, [favorites]);

  // Sync compare list to localStorage
  useEffect(() => {
    try {
      const ids = compareList.map((d) => d.id);
      localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // Ignore storage errors
    }
  }, [compareList]);

  const showToast = useCallback((message: string, type: "info" | "warning" | "success" = "info") => {
    const id = Date.now().toString();
    setToast({ id, message, type });
    setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 3500);
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  const isFavorite = useCallback(
    (dormId: string) => favorites.includes(dormId),
    [favorites]
  );

  const toggleFavorite = useCallback(
    (dormId: string) => {
      setFavorites((prev) => {
        const exists = prev.includes(dormId);
        if (exists) {
          showToast("Yurt favorilerinizden çıkarıldı.", "info");
          return prev.filter((id) => id !== dormId);
        } else {
          showToast("Yurt favorilerinize eklendi.", "success");
          return [...prev, dormId];
        }
      });
    },
    [showToast]
  );

  const isInCompare = useCallback(
    (dormId: string) => compareList.some((d) => d.id === dormId),
    [compareList]
  );

  const addToCompare = useCallback(
    (dorm: Dorm): boolean => {
      if (isInCompare(dorm.id)) {
        showToast("Bu yurt zaten karşılaştırma listenizde.", "warning");
        return false;
      }
      if (compareList.length >= 3) {
        showToast("Aynı anda en fazla 3 yurt karşılaştırabilirsiniz.", "warning");
        return false;
      }
      setCompareList((prev) => [...prev, dorm]);
      showToast(`${dorm.name} karşılaştırma listesine eklendi.`, "success");
      return true;
    },
    [compareList.length, isInCompare, showToast]
  );

  const removeFromCompare = useCallback(
    (dormId: string) => {
      setCompareList((prev) => prev.filter((d) => d.id !== dormId));
      showToast("Yurt karşılaştırma listesinden çıkarıldı.", "info");
    },
    [showToast]
  );

  const clearCompare = useCallback(() => {
    setCompareList([]);
    showToast("Karşılaştırma listesi temizlendi.", "info");
  }, [showToast]);

  return (
    <PlatformContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
        compareList,
        addToCompare,
        removeFromCompare,
        clearCompare,
        isInCompare,
        toast,
        showToast,
        dismissToast,
      }}
    >
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 right-6 z-50 flex items-center gap-3 rounded-2xl border border-[#173F3A]/10 bg-[#173F3A] px-5 py-3.5 text-sm font-medium text-white shadow-2xl transition-all duration-300"
        >
          <span className="text-base">
            {toast.type === "success" ? "✓" : toast.type === "warning" ? "!" : "ℹ"}
          </span>
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={dismissToast}
            className="ml-2 text-xs text-white/70 hover:text-white"
            aria-label="Bildirimi kapat"
          >
            ✕
          </button>
        </div>
      )}
    </PlatformContext.Provider>
  );
}

export function usePlatform() {
  const context = useContext(PlatformContext);
  if (!context) {
    throw new Error("usePlatform must be used within a PlatformProvider");
  }
  return context;
}
