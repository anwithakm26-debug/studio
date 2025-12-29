import Link from 'next/link';
import { Logo } from '@/components/icons';
import { LanguageSwitcher } from './language-switcher';

export function Header() {
  return (
    <header className="py-4 px-4 sm:px-6 lg:px-8 border-b">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Logo />
          </Link>
        </div>
        <LanguageSwitcher />
      </div>
    </header>
  );
}
