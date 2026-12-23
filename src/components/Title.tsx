/** A title that breaks after its comma, never in the middle of a word. */
export default function Title({ text }: { text: string }) {
  return text.split(/(?<=[，：])/).map((part) => <span key={part} className="clause">{part}</span>);
}
