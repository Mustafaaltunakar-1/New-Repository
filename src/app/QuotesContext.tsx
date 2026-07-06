"use client";

import {
  createContext,
  useState,
  useEffect,
  ReactNode,
  Dispatch,
  SetStateAction,
} from "react";
import { quotes as initialQuotesData } from "./quotes";
import { getRandomNumber } from "./utils/helper-functions";

interface Quote {
  quote: string;
  author: string;
  likedBy?: number;
}

interface QuotesContextType {
  quotes: Quote[];
  setQuotes: Dispatch<SetStateAction<Quote[]>>;
  quoteIndex: number;
  handleQuoteIndexUpdate: () => void;
  handleLikeQuote: () => void;
  handleUnlikeQuote: (quoteText?: string) => void;
  isMounted: boolean;
}

export const QuotesContext = createContext<QuotesContextType | undefined>(
  undefined,
);

interface QuotesContextProviderProps {
  children: ReactNode;
}

export function QuotesContextProvider({
  children,
}: QuotesContextProviderProps) {
  const [quoteIndex, setQuoteIndex] = useState<number>(0);
  const [quotes, setQuotes] = useState<Quote[]>(initialQuotesData);
  const [isMounted, setIsMounted] = useState<boolean>(false);

  useEffect(() => {
    setIsMounted(true);

    const firstIndex = getRandomNumber(0, initialQuotesData.length - 1);
    setQuoteIndex(firstIndex);
  }, []);

  function handleQuoteIndexUpdate() {
    const nextIndex = getRandomNumber(0, quotes.length - 1);
    setQuoteIndex(nextIndex);
  }

  function handleLikeQuote() {
    setQuotes((prevQuotes) =>
      prevQuotes.map((quote, index) => {
        if (index === quoteIndex) {
          const currentLikes = Number(quote.likedBy) || 0;
          return { ...quote, likedBy: currentLikes + 1 };
        }
        return quote;
      }),
    );
  }

  function handleUnlikeQuote(quoteText?: string) {
    setQuotes((prevQuotes) =>
      prevQuotes.map((quote, index) => {
        const isTargetQuote = quoteText
          ? quote.quote === quoteText
          : index === quoteIndex;

        if (isTargetQuote) {
          const currentLikes = Number(quote.likedBy) || 0;
          return { ...quote, likedBy: Math.max(0, currentLikes - 1) };
        }
        return quote;
      }),
    );
  }

  const value: QuotesContextType = {
    quotes,
    setQuotes,
    quoteIndex,
    handleQuoteIndexUpdate,
    handleLikeQuote,
    handleUnlikeQuote,
    isMounted,
  };

  return (
    <QuotesContext.Provider value={value}>{children}</QuotesContext.Provider>
  );
}
