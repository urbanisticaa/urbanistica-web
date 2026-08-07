interface DividerProps {
  className?: string;
}

export default function Divider({
  className = "",
}: DividerProps) {
  return (
    <div
      className={`h-[2px] w-full ${className}`}
      style={{
        background:
          "linear-gradient(90deg,#A52E3F 0%,#EE9E44 50%,#94E3E7 100%)",
      }}
    />
  );
}