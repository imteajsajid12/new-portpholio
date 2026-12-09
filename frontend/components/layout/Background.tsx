export function Background() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="blob animate-blob absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-brand-600/30" />
        <div
          className="blob animate-blob absolute -right-40 top-1/3 h-[600px] w-[600px] rounded-full bg-cyan-500/20"
          style={{ animationDelay: '2s' }}
        />
        <div
          className="blob animate-blob absolute bottom-0 left-1/3 h-[500px] w-[500px] rounded-full bg-purple-500/20"
          style={{ animationDelay: '4s' }}
        />
      </div>
      <div className="grid-pattern pointer-events-none fixed inset-0 -z-10 opacity-40" />
    </>
  );
}
