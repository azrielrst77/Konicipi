export const formatRp = (n) =>
  `Rp. ${n.toLocaleString("id-ID")}`;

export function Stars({ count = 5 }) {
  return (
    <span className="text-yellow-400 text-sm">
      {"★".repeat(count)}
    </span>
  );
}