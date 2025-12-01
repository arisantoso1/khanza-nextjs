import { Pasien_id } from '@/app/lib/definitions';
import { fetchID } from '@/app/lib/data';

export default function pasien_id({pasiens}: {pasiens: Pasien_id[]}) {
  return (
    <table className="w-full">       
          <tr>
            <td className="w-1/6">No RM</td>
            <td>:</td>
            {pasiens?.map((data) => (
              <td>{data.no_rkm_medis}</td>
            ))}
            <td>000001</td>
            <td className="w-1/6">Nama Pasien</td>
            <td>:</td>
            <td>TEST</td>
          </tr>
          <tr>
            <td className="w-1/6">Tempat, Tgl Lahir</td>
            <td>:</td>
            <td>Bogor, 1 Jan 2000</td>
            <td className="w-1/6">Jenis Kelamin</td>
            <td>:</td>
            <td>Laki-laki</td>
          </tr>
        </table>
  )
}