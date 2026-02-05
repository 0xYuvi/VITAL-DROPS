"use client";

import { useToast } from "@/hooks/use-toast";

export function Toaster() {
  const { success, error, warning, info } = useToast();
  return null; // The toasts are rendered by the ToastProvider
}
