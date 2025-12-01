import { fetchFiltered } from '@/app/lib/data';
import { UpdateAset, DeleteAset } from '@/app/ui/aset/buttons';
import Status from '@/app/ui/rajal/status';
import { formatDateToLocal } from '@/app/lib/utils';
import { Link } from 'lucide-react';

export default async function Table({
  query,
  currentPage,
}: {
  query: string;
  currentPage: number;
}) {
  const asets = await fetchFiltered(query, currentPage);

  return (
    <div className="mt-6 flow-root">
      <div className="inline-block min-w-full align-middle">
        <div className="rounded-lg bg-gray-50 p-2 md:pt-0">
          <table className="hidden min-w-full text-gray-900 md:table">
            <thead className="rounded-lg text-left text-sm font-normal">
              <tr>
                <th scope="col" className="px-3 py-5 font-medium">
                  No. RM
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Nama Pasien
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Dokter
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Tanggal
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
                    <a href={`/dashboard/rajal/pasien`}>
                      {item.rm}
                    </a>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {item.nama_pasien}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {item.dokter}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {item.tgl}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    <Status status={item.status} />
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
