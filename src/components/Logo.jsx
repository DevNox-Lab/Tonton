export default function Logo({ className = 'h-9 w-9' }) {
  return (
    <img
      src="/tonton-logo.png"
      alt="Tonton Shawarma"
      width={128}
      height={128}
      loading="eager"
      decoding="async"
      className={`${className} object-contain shrink-0 select-none drop-shadow-[0_4px_18px_rgba(246,178,58,0.25)]`}
    />
  );
}
