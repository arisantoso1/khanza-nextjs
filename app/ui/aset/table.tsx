import { fetchFilteredAset } from '@/app/lib/data';
import { UpdateAset, DeleteAset } from '@/app/ui/aset/buttons';
import AsetStatus from '@/app/ui/aset/status';

export default async function AsetTable({
  query,
  currentPage,
}: {
  query: string;
  currentPage: number;
}) {
  const asets = await fetchFilteredAset(query, currentPage);

  return (
    <div className="mt-6 flow-root">
      <div className="inline-block min-w-full align-middle">
        <div className="rounded-lg bg-gray-50 p-2 md:pt-0">
          <table className="hidden min-w-full text-gray-900 md:table">
            <thead className="rounded-lg text-left text-sm font-normal">
              <tr>
                <th scope="col" className="px-3 py-5 font-medium">
                  Kode Barang
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Nama Barang
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Ruang
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Harga
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {asets?.map((item) => (
                <tr
                  key={item.id}
                  className="w-full border-b py-3 text-sm last-of-type:border-none [&:first-child>td:first-child]:rounded-tl-lg [&:first-child>td:last-child]:rounded-tr-lg [&:last-child>td:first-child]:rounded-bl-lg [&:last-child>td:last-child]:rounded-br-lg"
                >
                  <td className="whitespace-nowrap px-3 py-3">
                    {item.kode}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {item.nama_barang}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {item.ruang}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {item.harga}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    <AsetStatus status={item.status} />
                  </td>
                  <td className="flex justify-end gap-2 whitespace-nowrap px-6 py-4 text-sm">
                    <UpdateAset id={item.id} />
                    <DeleteAset id={item.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
