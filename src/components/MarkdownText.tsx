interface Props {
  text: string;
  className?: string;
}

export default function MarkdownText({ text, className = "" }: Props) {
  const lines = text.split("\n");

  const renderInline = (line: string) => {
    const parts = line.split(/\*\*(.*?)\*\*/g);
    return parts.map((part, i) =>
      i % 2 === 1 ? (
        <strong key={i} className="font-semibold text-white">
          {part}
        </strong>
      ) : (
        part
      )
    );
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {lines.map((line, i) => {
        if (line.startsWith("# ")) {
          return (
            <h2 key={i} className="text-xl font-bold text-white mt-3 mb-1">
              {line.slice(2)}
            </h2>
          );
        }
        if (line.startsWith("## ")) {
          return (
            <h3 key={i} className="text-lg font-semibold text-purple-300 mt-2">
              {line.slice(3)}
            </h3>
          );
        }
        if (line.startsWith("### ")) {
          return (
            <h4 key={i} className="text-base font-semibold text-purple-200 mt-2">
              {line.slice(4)}
            </h4>
          );
        }
        if (line.trim() === "") {
          return <div key={i} className="h-1" />;
        }
        return (
          <p key={i} className="text-gray-100 leading-relaxed">
            {renderInline(line)}
          </p>
        );
      })}
    </div>
  );
}
