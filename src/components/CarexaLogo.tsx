export function CarexaLogo({
  className = 'h-[28px] w-auto',
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  return (
    <img
      src="/assets/carexa-logo.png"
      alt="CareXa"
      className={`block object-contain transition ${
        dark ? 'brightness-0 invert' : ''
      } ${className}`}
    />
  );
}
