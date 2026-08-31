function renderInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) {
      return (
        <strong key={index} className="font-semibold text-neutral-900">
          {bold[1]}
        </strong>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

export default function MarkdownLite({ text, className = '' }) {
  const lines = String(text || '').split('\n');

  return (
    <div className={className}>
      {lines.map((line, index) => {
        const bullet = line.match(/^\s*[-*]\s+(.*)$/);
        if (bullet) {
          return (
            <p key={index} className="flex gap-2 text-sm leading-6">
              <span aria-hidden="true">•</span>
              <span>{renderInline(bullet[1])}</span>
            </p>
          );
        }
        if (!line.trim()) {
          return <div key={index} className="h-2" />;
        }
        return (
          <p key={index} className="text-sm leading-6">
            {renderInline(line)}
          </p>
        );
      })}
    </div>
  );
}
