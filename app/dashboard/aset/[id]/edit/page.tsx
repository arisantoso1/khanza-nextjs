import Form from '@/app/ui/aset/edit-form';
import Breadcrumbs from '@/app/ui/aset/breadcrumbs';
import { fetchAsetById, fetchAsetBarang, fetchAsetRuang } from '@/app/lib/data';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
 
export const metadata: Metadata = {
  title: 'Edit Aset',
};
 
export default async function Page(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const id = params.id;
    const [aset,barang,ruang ] = await Promise.all([
        fetchAsetById(id),
        fetchAsetBarang(),
        fetchAsetRuang(),
      ]);

      if (!aset) {
        notFound();
      }

  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Aset', href: '/dashboard/aset' },
          {
            label: 'Edit Aset',
            href: `/dashboard/aset/${id}/edit`,
            active: true,
          },
        ]}
      />
      <Form asets={aset} barangs={barang} ruangs={ruang} />
    </main>
  );
}