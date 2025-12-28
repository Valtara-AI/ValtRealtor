import { Homepage } from '@/components/auth/homepage';
import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <Homepage />
      <div className="px-6 py-4 flex gap-4">
        <Link href="/login" className="underline">Login</Link>
        <Link href="/signup" className="underline">Sign Up</Link>
        <Link href="/app" className="underline">Enter App</Link>
      </div>
    </div>
  );
}
