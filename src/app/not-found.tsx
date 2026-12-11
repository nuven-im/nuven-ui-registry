import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-start gap-3 py-16">
      <h1 className="font-sans text-3xl font-bold">Bileşen bulunamadı</h1>
      <Link href="/" className="text-primary">
        Kuruluma dön
      </Link>
    </div>
  );
}
