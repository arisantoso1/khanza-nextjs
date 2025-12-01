import { inter } from '../../../fonts';
import { fetchID } from '@/app/lib/data';
import { Metadata } from 'next';
import Tabss from '@/app/ui/rajal/tabss';
import Pasien_id from '@/app/ui/rajal/pasien_id';
import {
  FormattedPasien,
} from '@/app/lib/definitions';

export const metadata: Metadata = {
  title: 'Pasien',
};

export default async function Page() {
  // const datas = await fetchID();
  return (
    <div className="w-full">
      <div className="flex w-full items-center justify-between">
        <h1 className={`${inter.className} text-2xl`}>Data Pasien</h1>
      </div>
      <div className="mt-5 flex w-full">
        <Pasien_id />
      </div>
      <div className="mt-5 flex w-full">
        <Tabss />
      </div>
    </div>
  );
}