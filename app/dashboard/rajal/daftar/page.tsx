import Form from '@/app/ui/aset/create-form';
import Breadcrumbs from '@/app/ui/aset/breadcrumbs';
import { fetchAsetBarang, fetchAsetRuang } from '@/app/lib/data';
import { Metadata } from 'next';
 
export const metadata: Metadata = {
  title: 'Daftar',
};
 
export default async function Page() {
  const barang = await fetchAsetBarang();
  const ruang = await fetchAsetRuang();
 
  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Rawat Jalan', href: '/dashboard/rajal' },
          { label: 'Daftar', href: '/dashboard/rajal/create', active: true },
        ]}
      />
      <Form barangs={barang} ruangs={ruang}  />
    </main>
  );
}