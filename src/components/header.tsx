import Link from 'next/link';
import Image from 'next/image';
import { Logo } from '@/components/icons';

export function Header() {
  return (
    <header className="py-4 px-4 sm:px-6 lg:px-8 border-b">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Logo />
          </Link>
          <Image
            src="https://www.kbuses.in/assets/img/boy.png"
            alt="Cartoon boy with luggage"
            width={60}
            height={60}
            className="hidden sm:block"
          />
        </div>
        {/* Can add nav items or theme switcher here later */}
      </div>
    </header>
  );
}
