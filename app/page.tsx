import IndexHeader from '@/components/Header';
import IndexFooter from '@/components/Footer';

export default function IndexPage() {
  return (
    <main className="flex flex-col min-h-screen overflow-x-clip">
      <IndexHeader />
      <IndexFooter />
    </main>
  );
}
