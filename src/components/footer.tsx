import { useTranslations } from '@/hooks/use-translations';

export function Footer() {
  const { t } = useTranslations();
  return (
    <footer className="py-6 md:px-8 md:py-0 bg-background/95">
      <div className="container flex flex-col items-center justify-center gap-4 md:h-24 md:flex-row">
        <p className="text-balance text-center text-sm leading-loose text-muted-foreground">
          {t('footer.copyright', { year: new Date().getFullYear() })}
        </p>
      </div>
    </footer>
  );
}
