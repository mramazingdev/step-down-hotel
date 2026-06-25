// src/components/common/Button.tsx
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "outline";
}

export default function Button({
  children,
  variant = "primary",
}: ButtonProps) {
  const styles = {
    primary:
      "bg-yellow-600 hover:bg-yellow-700 text-white",
    outline:
      "border border-yellow-600 text-yellow-600 hover:bg-yellow-600 hover:text-white",
  };

  return (
    <button
      className={`px-6 py-3 rounded-full transition-all duration-300 font-medium ${styles[variant]}`}
    >
      {children}
    </button>
  );
}