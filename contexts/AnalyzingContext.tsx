"use client";

import { createContext, useContext, useState } from "react";

type AnalyzingContextValue = {
  isAnalyzing: boolean;
  setIsAnalyzing: (value: boolean) => void;
};

const AnalyzingContext = createContext<AnalyzingContextValue>({
  isAnalyzing: false,
  setIsAnalyzing: () => {},
});

export function AnalyzingProvider({ children }: { children: React.ReactNode }) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  return (
    <AnalyzingContext.Provider value={{ isAnalyzing, setIsAnalyzing }}>
      {children}
    </AnalyzingContext.Provider>
  );
}

export const useAnalyzing = () => useContext(AnalyzingContext);
