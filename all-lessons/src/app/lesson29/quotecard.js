import { H3 } from "./components/typography/H3";
import { Button} from "./components/typography/Button";

export function QuoteCard({ quote, author, likeCount, onLike }) {
  return (
    <section className="bg-slate-50/50 rounded-md p-10 flex flex-col max-w-lg w-full shadow-sm">
      <H3 element="p">{quote}</H3>
      <span className="text-md font-semibold text-slate-900 self-end mt-2">
        -{author}
      </span>

      <div className="mt-4 flex items-center justify-between border-t pt-4">
        <span className="text-sm font-medium text-slate-600">Likes: {likeCount}</span>
        
        {/* Like Button */}
        <Button variant="secondary" onClick={onLike}>
          ❤️ Like
        </Button>
      </div>
    </section>
  );
}