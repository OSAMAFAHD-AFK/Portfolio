export function BrandMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <span className={`relative grid shrink-0 place-items-center ${className}`}>
      <span className="absolute inset-0 rounded-full bg-brand/35 blur-[7px] transition group-hover:bg-brand/55" />
      <span className="relative h-full w-full overflow-hidden rounded-full bg-white ring-1 ring-brand/45 ring-offset-1 ring-offset-[#06110c]">
        <img
          src="/avatar.png?v=blank"
          alt="Your photo"
          width={72}
          height={72}
          decoding="async"
          className="h-full w-full object-contain object-center"
        />
      </span>
    </span>
  );
}
