"use client";

import { useContext } from "react";
import { QuotesContext } from "../../../QuotesContext";

export default function LikedQuotesPage() {
  const context = useContext(QuotesContext);

  if (!context) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-red-500">QuotesContext not found!</p>
      </div>
    );
  }

  const { quotes, handleUnlikeQuote, isMounted } = context;

  if (!isMounted) return null;

  const likedQuotes = quotes.filter((q) => q.likedBy && q.likedBy > 0);

  return (
    <main className="min-h-[calc(100vh-64px)] bg-base-200 p-6 transition-colors duration-300">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-base-content">
            ❤️ Favorite Words
          </h1>
          <span className="badge badge-primary font-semibold">
            {likedQuotes.length} Words
          </span>
        </div>

        {likedQuotes.length === 0 ? (
          <div className="card bg-base-100 shadow-xl border border-base-300/50 p-10 text-center">
            <p className="text-lg opacity-70 text-base-content">
              You haven't liked any of the quotes yet. Go to the homepage and
              discover amazing quotes! ✨
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {likedQuotes.map((item, index) => (
              <div
                key={index}
                className="card bg-base-100 shadow-md border border-base-300/50 hover:shadow-lg transition-all duration-200"
              >
                <div className="card-body p-6 flex flex-row justify-between items-center gap-4">
                  <div className="flex-1">
                    <p className="text-lg font-serif italic text-base-content mb-2">
                      "{item.quote}"
                    </p>
                    <span className="text-sm font-semibold opacity-60 text-base-content">
                      — {item.author || "Unknown"}
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-1">
                    <span className="text-xs font-bold opacity-50">
                      {item.likedBy}
                    </span>
                    <button
                      className="btn btn-circle btn-sm btn-ghost hover:bg-error/20"
                      onClick={() => {
                        handleUnlikeQuote(item.quote);
                      }}
                      title="Remove Liked Quote"
                      aria-label="Remove Liked"
                    >
                      👎
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
