"use client";

import { createContext, useState, useEffect } from "react";
import { quotes as initialQuotesData } from "./quotes";
import { getRandomNumber } from "./utils/helper-functions";

export const QuotesContext = createContext({});

export function QuotesContextProvider({ children }) {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [quotes, setQuotes] = useState(initialQuotesData);
  const [isMounted, setIsMounted] = useState(false);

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

  function handleUnlikeQuote(quoteText) {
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

  const value = {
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
