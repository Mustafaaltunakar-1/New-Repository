"use client";

import { quotes as initialQuotesData } from "@/quotes";
import { Button } from "@/components/typography/Button";
import { useState } from "react";
import { QuoteCard } from "@/components/typography/quotecard";
import { getRandomNumber } from "@/utils/helper-functions";

export default function Home() {
  const [quotes, setQuotes] = useState(initialQuotesData);
  const [quoteIndex, setQuoteIndex] = useState(0);

  const currentQuote = quotes[quoteIndex];

  function handleNextClick() {
    const maxIndex = quotes.length - 1;
    let nextIndex;
    do {
      nextIndex = getRandomNumber(0, maxIndex);
    } while (nextIndex === quoteIndex && quotes.length > 1);
    setQuoteIndex(nextIndex);
  }

  function handleLike() {
    const updatedQuotes = [...quotes];

    const currentQuote = { ...updatedQuotes[quoteIndex] };

    currentQuote.likeCount += 1;

    updatedQuotes[quoteIndex] = currentQuote;

    setQuotes(updatedQuotes);
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-200 p-4">
      <QuoteCard
        quote={currentQuote.quote}
        author={currentQuote.author}
        likeCount={currentQuote.likeCount}
        onLike={handleLike}
      />

      <div className="mt-6">
        <Button variant={"primary"} onClick={handleNextClick}>
          Next Quote
        </Button>
      </div>
    </main>
  );
}
