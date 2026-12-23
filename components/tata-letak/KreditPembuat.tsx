const GAYA_TAUTAN = 'inline-flex min-h-11 items-center underline underline-offset-4 hover:text-emas-300';

export function KreditPembuat({ className = '' }: { className?: string }) {
  return (
    <p className={`text-center text-xs text-pasir ${className}`}>
      Dibuat oleh{' '}
      <a className={GAYA_TAUTAN} href="https://mooncrust.my.id/bagaskara" rel="author">
        Bagaskara Amukti Palapa
      </a>
      , pembuat{' '}
      <a className={GAYA_TAUTAN} href="https://mooncrust.my.id">
        mooncrust.my.id
      </a>
    </p>
  );
}
