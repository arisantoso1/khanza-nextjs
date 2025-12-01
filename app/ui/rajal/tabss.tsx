import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
 
export default async function Tabss() {
  return (
    <div className="w-full">
      <Tabs defaultValue="data" className="w-full">
        <TabsList>
            <TabsTrigger value="data">Data Identitas</TabsTrigger>
            <TabsTrigger value="riwayat">Riwayat</TabsTrigger>
        </TabsList>
        <TabsContent value="data">
          <table className="w-full">
            <tr>
              <td className="w-1/6">Nama Pasien</td>
              <td>:</td>
              <td>TEST</td>
            </tr>
            <tr>
              <td className="w-1/6">Tempat, Tgl Lahir</td>
              <td>:</td>
              <td>Bogor, 1 Jan 2000</td>
            </tr>
            <tr>
              <td className="w-1/6">Jenis Kelamin</td>
              <td>:</td>
              <td>Laki-laki</td>
            </tr>
            <tr>
              <td className="w-1/6">Alamat</td>
              <td>:</td>
              <td>Jl. Raya Parung KM. 42 Kab Bogor</td>
            </tr>
          </table>
        </TabsContent>
        <TabsContent value="riwayat">
          <table className="hidden min-w-full text-gray-900 md:table">
            <thead className="rounded-lg text-left text-sm font-normal">
              <tr>
                <th scope="col" className="px-3 py-5 font-medium">
                  No. Kunjungan
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Tgl Masuk
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Tgl Keluar
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Unit
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Dokter
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Penjamin
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white">
              <tr>
                <td>XXXXXX</td>
                <td>2025/02/13 13:00</td>
                <td>2025/02/14 15:00</td>
                <td>IGD</td>
                <td>dr. Nabila</td>
                <td>BPJS Kesehatan</td>
                <td>Belum</td>
              </tr>
            </tbody>
          </table>
        </TabsContent>
      </Tabs>
    </div>
  );
}