import Link from 'next/link';
import { Settings } from 'lucide-react';
import { Logo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { useTranslations } from '@/hooks/use-translations';

export function Header({ onSettingsClick }: { onSettingsClick?: () => void }) {
  const { t } = useTranslations();
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Logo className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg font-headline">Her Connect</span>
        </Link>
        <Button variant="ghost" size="icon" onClick={onSettingsClick}>
          <Settings className="h-5 w-5" />
          <span className="sr-only">{t('header.settings')}</span>
        </Button>
      </div>
    </header>
  );
}
