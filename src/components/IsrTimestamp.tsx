"use client";

interface IsrTimestampProps {
  regeneratedAt: string;
}

export default function IsrTimestamp({ regeneratedAt }: IsrTimestampProps) {
  const formatted = new Date(regeneratedAt).toLocaleTimeString();

  return (
    <span className="text-[10px] text-zinc-500 font-mono">
      Last Regenerated:{" "}
      <span className="text-zinc-300 font-bold">{formatted}</span>
    </span>
  );
}
