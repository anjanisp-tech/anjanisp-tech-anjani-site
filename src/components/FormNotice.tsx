// One short privacy line at every place that asks for personal details (DPDP Act, notice at collection).
// The full notice is on /privacy, section 4A. Added 2026-12-31.
export default function FormNotice({ children, className = '' }: { children: string; className?: string }) {
  return (
    <p className={`text-xs leading-relaxed text-accent-light mb-0 ${className}`}>
      {children} You can ask me to delete your details at any time.{' '}
      <a href="/privacy#india" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">How I use your details</a>.
    </p>
  );
}
