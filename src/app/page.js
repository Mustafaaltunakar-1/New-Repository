"use client";

import { Button } from "./components/typography/Button";
import { useContext } from "react";
import { QuotesContext } from "./QuotesContext";

const QuoteText = ({ children }) => {
  return (
    <p className="text-2xl font-bold text-slate-800 italic mb-4">
      "{children}"
    </p>
  );
};

export default function Home() {
  const {
    quotes,
    quoteIndex,
    handleQuoteIndexUpdate,
    handleLikeQuote,
    handleUnlikeQuote,
    isMounted,
  } = useContext(QuotesContext);

  if (!isMounted) return null;

  const currentQuote = quotes[quoteIndex];

  if (!currentQuote) return <div className="p-10">Quote not found...</div>;

  const { quote, author, likedBy } = currentQuote;

  return (
    <main className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-slate-200">
      <section className="bg-slate-50/50 rounded-md p-10 flex flex-col shadow-lg max-w-lg w-full mx-4">
        <div className="flex gap-3 self-end items-center mb-6">
          <Button
            variant={"icon"}
            onClick={handleUnlikeQuote}
            title="Beğeniyi Geri Al"
          >
            👎
          </Button>

          <span className="font-bold text-xl text-slate-700 min-w-[20px] text-center">
            {likedBy || 0}
          </span>

          <Button variant={"icon"} onClick={handleLikeQuote} title="Beğen">
            ❤️
          </Button>
        </div>

        <QuoteText>{quote}</QuoteText>

        <span className="text-md font-semibold text-slate-600 self-end">
          — {author}
        </span>

        <div className="mt-8 flex flex-col">
          <Button variant={"primary"} onClick={handleQuoteIndexUpdate}>
            Next Quote
          </Button>
        </div>
      </section>
    </main>
  );
}
