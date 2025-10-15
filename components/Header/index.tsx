import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function IndexHeader() {
  return (
    <header className="sticky top-0 pointer-events-auto left-0 right-0 z-[50] w-full">
      <div className="flex h-14 w-full flex-row items-center justify-between px-12">
        <img src="/common/logo.png" alt="UltraHub Logo" className="h-8" />
        <LanguageSwitcher />
      </div>
    </header>
  );
}