import type { CardWithId } from "../../hooks/useCards";
import { CardItem } from "./CardItem";

export function CardList({
  boardId,
  cards,
}: {
  boardId: string;
  cards: CardWithId[];
}) {
  if (cards.length === 0) {
    return (
      <p className="text-slate-400 light:text-slate-500">
        Todavía no hay cards. Crea la primera.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {cards.map((card) => (
        <CardItem key={card.id} boardId={boardId} card={card} />
      ))}
    </div>
  );
}
