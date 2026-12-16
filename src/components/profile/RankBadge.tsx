type Props = {
  rank: string;
};

export default function RankBadge({ rank }: Props) {
  return (
    <span className="rounded-lg border border-[#444b38] px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#c4f06b]">
      {rank}
    </span>
  );
}
