import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';
import { Button } from './ui/button';

export function LanguageToggle() {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'es' ? 'en' : 'es';
    i18n.changeLanguage(newLang);
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLanguage}
      className="glass-card gap-2 h-10 px-4 font-bold border-none shadow-sm"
      aria-label="Toggle language"
    >
      <Globe className="h-4 w-4" aria-hidden="true" />
      {i18n.language.toUpperCase()}
    </Button>
  );
}
