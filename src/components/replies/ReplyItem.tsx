import Markdown, { type Components } from "react-markdown";
import type { ReplyWithId } from "../../hooks/useReplies";

// Tailwind resetea márgenes y bullets por defecto (preflight), así que estilamos
// manualmente los elementos de Markdown en vez de instalar el plugin @tailwindcss/typography
const markdownComponents: Components = {
  p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
  ul: ({ children }) => <ul className="mb-2 list-disc pl-5">{children}</ul>,
  ol: ({ children }) => (
    <ol className="mb-2 list-decimal pl-5">{children}</ol>
  ),
  code: ({ children }) => (
    <code className="rounded bg-slate-900 px-1 py-0.5 font-mono text-xs light:bg-slate-100">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="mb-2 overflow-x-auto rounded-md bg-slate-900 p-3 text-xs light:bg-slate-100">
      {children}
    </pre>
  ),
};

export function ReplyItem({ reply }: { reply: ReplyWithId }) {
  return (
    <div
      className={`rounded-lg border p-3 ${
        reply.isAI
          ? "border-purple-500/50 bg-purple-500/10"
          : "border-slate-700 bg-slate-800 light:border-slate-200 light:bg-white"
      }`}
    >
      <div className="mb-1 flex items-center gap-2">
        <span className="text-sm font-medium text-slate-100 light:text-slate-900">
          {reply.authorName}
        </span>
        {reply.isAI && (
          <span className="rounded-full bg-purple-500/20 px-2 py-0.5 text-xs font-medium text-purple-300">
            Tutor IA
          </span>
        )}
      </div>
      {reply.isAI ? (
        <div className="text-sm text-slate-300 light:text-slate-700">
          <Markdown components={markdownComponents}>{reply.content}</Markdown>
        </div>
      ) : (
        <p className="whitespace-pre-wrap text-sm text-slate-300 light:text-slate-700">
          {reply.content}
        </p>
      )}
    </div>
  );
}
