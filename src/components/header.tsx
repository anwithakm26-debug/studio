import Link from 'next/link';
import { Logo } from '@/components/icons';

export function Header() {
  return (
    <header className="py-4 px-4 sm:px-6 lg:px-8 border-b">
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/">
          <Logo />
        </Link>
        {/* Can add nav items or theme switcher here later */}
      </div>
    </header>
  );
}
