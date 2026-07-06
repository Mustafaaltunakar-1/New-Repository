"use client";

import { Button } from "./components/typography/Button";
import { useContext } from "react";
import { QuotesContext } from "./QuotesContext";

interface QuoteTextProps {
  children: React.ReactNode;
}

const QuoteText = ({ children }: QuoteTextProps) => {
  return (
    <p className="text-2xl font-serif font-medium text-slate-800 italic mb-4 text-center leading-relaxed">
      "{children}"
    </p>
  );
};

export default function Home() {
  const context = useContext(QuotesContext);

  if (!context) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-red-500">QuotesContext not found!</p>
      </div>
    );
  }

  const {
    quotes,
    quoteIndex,
    handleQuoteIndexUpdate,
    handleLikeQuote,
    handleUnlikeQuote,
    isMounted,
  } = context;

  if (!isMounted) return null;

  const currentQuote = quotes[quoteIndex];

  if (!currentQuote) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="alert alert-error max-w-md shadow-lg">
          <span>No words found...</span>
        </div>
      </div>
    );
  }

  const { quote, author, likedBy } = currentQuote;

  return (
    <main className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-slate-200 p-4">
      <section className="card w-full max-w-lg bg-white shadow-2xl border border-slate-100 rounded-2xl">
        <div className="card-body p-8 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <span className="badge badge-primary badge-outline font-semibold gap-1">
              ✨ Word of the day
            </span>

            <div className="flex items-center gap-2 bg-slate-100 rounded-full px-3 py-1 shadow-sm">
              <button
                className="btn btn-circle btn-xs btn-ghost hover:bg-red-100"
                onClick={() => handleUnlikeQuote()} 
                title="Undo Like"
              >
                👎
              </button>

              <span className="font-bold text-md text-slate-700 min-w-[20px] text-center">
                {likedBy || 0}
              </span>

              <button
                className="btn btn-circle btn-xs btn-ghost hover:bg-green-100"
                onClick={handleLikeQuote}
                title="Like"
              >
                ❤️
              </button>
            </div>
          </div>

          <div className="my-4">
            <QuoteText>{quote}</QuoteText>
            <div className="flex justify-end mt-2">
              <span className="text-sm font-semibold text-slate-500 tracking-wider">
                — {author || "Unknown"}
              </span>
            </div>
          </div>

          <div className="card-actions mt-8">
            <button
              className="btn btn-primary btn-block shadow-md text-white tracking-wide normal-case"
              onClick={handleQuoteIndexUpdate}
            >
              Next Quote ➜
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
