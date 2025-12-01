import Form from '@/app/ui/aset/create-form';
import Breadcrumbs from '@/app/ui/aset/breadcrumbs';
import { fetchAsetBarang, fetchAsetRuang } from '@/app/lib/data';
import { Metadata } from 'next';
 
export const metadata: Metadata = {
  title: 'Create Aset',
};
 
export default async function Page() {
  const barang = await fetchAsetBarang();
  const ruang = await fetchAsetRuang();
 
  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Aset', href: '/dashboard/aset' },
          { label: 'Create Aset', href: '/dashboard/aset/create', active: true },
        ]}
      />
      <Form barangs={barang} ruangs={ruang}  />
    </main>
  );
}