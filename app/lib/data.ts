import { sql } from '@vercel/postgres'; // konek database vercel postgres
import db from '@/app/lib/db'; // konek database mysql
import {
  CustomerField,
  CustomersTableType,
  InvoiceForm,
  InvoicesTable,
  LatestInvoiceRaw,
  Revenue, 
} from './definitions';
import { formatCurrency, formatCurr } from './utils';

export async function fetchChart() {
    const chartData = [
      { month: "January", desktop: 186, mobile: 80 },
      { month: "February", desktop: 305, mobile: 200 },
      { month: "March", desktop: 237, mobile: 120 },
      { month: "April", desktop: 73, mobile: 190 },
      { month: "May", desktop: 209, mobile: 130 },
      { month: "June", desktop: 214, mobile: 140 },
    ]
    const chartConfig = {
      desktop: {
        label: "Desktop",
        color: "hsl(var(--chart-1))",
      },
      mobile: {
        label: "Mobile",
        color: "hsl(var(--chart-2))",
      },
    }
}

export async function fetchRevenue() {
  try {
    // Artificially delay a response for demo purposes.
    // Don't do this in production :)

    // console.log('Fetching revenue data...');
    // await new Promise((resolve) => setTimeout(resolve, 3000));

    // const data = await sql<Revenue>`SELECT * FROM revenue`;
    const data = await db.query(`SELECT
      SUM(biaya_rawat) AS revenue,
      DATE_FORMAT(tgl_perawatan, '%m') AS month
      FROM rawat_jl_dr
      GROUP BY month`);
    return data[0];
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch revenue data.');
  }
}

export async function fetchLatestInvoices() {
  try {
    const data = await sql<LatestInvoiceRaw>`
      SELECT invoices.amount, customers.name, customers.image_url, customers.email, invoices.id
      FROM invoices
      JOIN customers ON invoices.customer_id = customers.id
      ORDER BY invoices.date DESC
      LIMIT 5`;

    const latestInvoices = data.rows.map((invoice) => ({
      ...invoice,
      amount: formatCurrency(invoice.amount),
    }));
    return latestInvoices;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch the latest invoices.');
  }
}

export async function fetchCardData() {
  try {
    const pasien = await db.query(`SELECT COUNT(*) as count FROM pasien`);
    const bill = await db.query(`SELECT
      SUM(CASE WHEN stts_bayar = 'Sudah' THEN biaya_rawat ELSE 0 END) AS "sudah",
      SUM(CASE WHEN stts_bayar = 'Belum' THEN biaya_rawat ELSE 0 END) AS "belum",
      count(*) as jml
      FROM rawat_jl_dr`);

    const numberOfInvoices = Number(bill[0][0]['jml']);
    const numberOfCustomers = Number(pasien[0][0]['count']);
    const totalPaidInvoices = formatCurr(bill[0][0]['sudah']);
    const totalPendingInvoices = formatCurr(bill[0][0]['belum']);

    return {
      numberOfCustomers,
      numberOfInvoices,
      totalPaidInvoices,
      totalPendingInvoices,
    };
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch card data.');
  }
}

const ITEMS_PER_PAGE = 10;
// Begin Aset
 export async function fetchAsetPages(query: string) {
  try {
    const hitung = await db.query(`
      SELECT COUNT(*) as total
      FROM inventaris
      LEFT JOIN inventaris_barang ON inventaris.kode_barang=inventaris_barang.kode_barang
      LEFT JOIN inventaris_ruang ON inventaris.id_ruang=inventaris_ruang.id_ruang
      WHERE
      inventaris_barang.nama_barang LIKE '%${query}%' OR
      inventaris_ruang.nama_ruang LIKE '%${query}%'
    `);
    const total = hitung[0][0]['total'];
    const totalPages = Math.ceil(hitung[0][0]['total'] / ITEMS_PER_PAGE);
    return totalPages;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch total number of aset.');
  }
 }

 export async function fetchFilteredAset(
  query: string,
  currentPage: number,
) {
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;

  try {
    const data = await db.query(`
      SELECT 
        inventaris.no_inventaris AS id,
        inventaris.kode_barang AS kode,
        inventaris_barang.nama_barang AS nama_barang,
        inventaris.harga AS harga,
        inventaris_ruang.nama_ruang AS ruang,
        inventaris.status_barang AS status
      FROM inventaris
      LEFT JOIN inventaris_barang ON inventaris.kode_barang=inventaris_barang.kode_barang
      LEFT JOIN inventaris_ruang ON inventaris.id_ruang=inventaris_ruang.id_ruang
      WHERE
      inventaris_barang.nama_barang LIKE '%${query}%' OR
      inventaris_ruang.nama_ruang LIKE '%${query}%'
      LIMIT ${ITEMS_PER_PAGE} OFFSET ${offset}
    `);
    
    const asets = data[0];
    return asets;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch aset.');
  }
 }

 export async function fetchAsetBarang() {
  try {
    const data = await db.query(`
      SELECT * FROM inventaris_barang
    `);
    
    const barangs = data[0];
    return barangs;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all inventaris barang.');
  }
 }

 export async function fetchAsetRuang() {
  try {
    const data = await db.query(`
      SELECT * FROM inventaris_ruang
    `);
    
    const ruangs = data[0];
    return ruangs;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all inventaris ruang.');
  }
 }

 export async function fetchAsetById(encodedId: string) {
  const id = decodeURIComponent(encodedId);
  try {
    const data = await db.query(`
      SELECT
      no_inventaris AS idx,
      kode_barang, asal_barang, tgl_pengadaan, harga, status_barang, id_ruang, no_rak, no_box 
      FROM inventaris
      WHERE no_inventaris = '${id}';
    `);

    const asets = data[0];
    console.log(asets); 
    return asets;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch data aset.');
  }
 }
// End Aset

// Begin Reg Periksa
export async function fetchPages(query: string) {
  try {
    const hitung = await db.query(`
      SELECT COUNT(*) as total
      FROM reg_periksa
      LEFT JOIN pasien ON reg_periksa.no_rkm_medis=pasien.no_rkm_medis
      LEFT JOIN dokter ON reg_periksa.kd_dokter=dokter.kd_dokter
      WHERE
      pasien.nm_pasien LIKE '%${query}%' OR
      dokter.nm_dokter LIKE '%${query}%'
    `);
    const total = hitung[0][0]['total'];
    const totalPages = Math.ceil(hitung[0][0]['total'] / ITEMS_PER_PAGE);
    return totalPages;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch total number of aset.');
  }
}

export async function fetchFiltered(
  query: string,
  currentPage: number,
 ) {
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;

  try {
    const data = await db.query(`
      SELECT 
        reg_periksa.no_rawat AS id,
        reg_periksa.no_rkm_medis AS rm,
        pasien.nm_pasien AS nama_pasien,
        CONCAT(reg_periksa.tgl_registrasi, ' ',reg_periksa.jam_reg) AS tgl,
        dokter.nm_dokter AS dokter,
        reg_periksa.stts AS status
      FROM reg_periksa
      LEFT JOIN pasien ON reg_periksa.no_rkm_medis=pasien.no_rkm_medis
      LEFT JOIN dokter ON reg_periksa.kd_dokter=dokter.kd_dokter
      WHERE
      pasien.nm_pasien LIKE '%${query}%' OR
      dokter.nm_dokter LIKE '%${query}%'
      ORDER BY reg_periksa.tgl_registrasi
      DESC
      LIMIT ${ITEMS_PER_PAGE} OFFSET ${offset}
    `);
    
    const asets = data[0];
    return asets;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch aset.');
  }
}

export async function fetchID() {
  try {
    const data = await db.query(`
      SELECT * FROM pasien WHERE no_rkm_medis = '020371';
    `);
    const pasiens = data;
    console.log(pasiens);
    return pasiens;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch total number of aset.');
  }
}
// End Reg Periksa

