import { FileText } from "lucide-react";

export function SourceCard({ source }: { source: string }) {
  return (
    <div className="source-card">
      <FileText size={16} aria-hidden="true" />
      <span>{source}</span>
    </div>
  );
}
