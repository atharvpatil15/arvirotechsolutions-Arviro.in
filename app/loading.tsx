export default function Loading() {
  const letters = "Claura".split("");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#f6f0e9]">
      <div className="flex overflow-hidden">
        {letters.map((char, index) => (
          <span
            key={index}
            className="text-[#2b180a] font-serif font-medium text-4xl tracking-wide opacity-0"
            style={{
              animation: "reveal-letter 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards",
              animationDelay: `${index * 0.1}s`,
            }}
          >
            {char}
          </span>
        ))}
      </div>
    </div>
  );
}
