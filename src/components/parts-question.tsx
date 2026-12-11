"use client";

import { CardHtml } from "@/components/card-html";
import { isBlank } from "@/components/card-fields";
import { ownPart, partLetter, type PartsPayload } from "@/lib/parts";
import { PartQuestionText } from "@/components/part-answer";

/**
 * A lettered question as it is studied: every part listed, this card's part
 * picked out, and every answer hidden — this card's shows on the answer side.
 *
 * The other parts stay in view because they are the context a worksheet gives
 * — the question reads as it was set — but their answers stay hidden, since
 * each is a card of its own still to come.
 */
export function PartsQuestion({
  html,
  parts,
  className,
}: {
  html: string;
  parts: PartsPayload;
  className?: string;
}) {
  const own = ownPart(parts);
  return (
    <div className={className}>
      {!isBlank(html) && <CardHtml className="rich-content mb-2" html={html} />}
      <ol className="grid gap-1">
        {parts.items.map((part, index) => {
          const mine = part.id === own?.id;
          return (
            <li
              key={part.id}
              className={`flex flex-wrap items-baseline gap-x-2 rounded-md px-2 py-1 ${
                mine ? "bg-violet-500/10 ring-2 ring-violet-500" : "text-muted-foreground"
              }`}
            >
              <span className="font-semibold">{partLetter(index)})</span>
              <PartQuestionText part={part} />
              <span>=</span>
              {/* This part's answer is never filled in here: it shows on the
                  answer side, as written, and once is enough. */}
              {mine ? (
                <span className="rounded bg-violet-600 px-2 text-sm font-bold text-white">
                  ?
                </span>
              ) : (
                <span
                  aria-label="Hidden"
                  className="inline-block h-4 w-10 rounded bg-muted-foreground/25"
                />
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
