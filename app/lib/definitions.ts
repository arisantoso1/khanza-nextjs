// This file contains type definitions for your data.
// It describes the shape of the data, and what data type each property should accept.
// For simplicity of teaching, we're manually defining these types.
// However, these types are generated automatically if you're using an ORM such as Prisma.
export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  image_url: string;
};

export type Invoice = {
  id: string;
  customer_id: string;
  amount: number;
  date: string;
  // In TypeScript, this is called a string union type.
  // It means that the "status" property can only be one of the two strings: 'pending' or 'paid'.
  status: 'pending' | 'paid';
};

export type Revenue = {
  _id: string;
  month: string;
  revenue: number;
};

export type LatestInvoice = {
  id: string;
  name: string;
  image_url: string;
  email: string;
  amount: string;
};

// The database returns a number for amount, but we later format it to a string with the formatCurrency function
export type LatestInvoiceRaw = Omit<LatestInvoice, 'amount'> & {
  amount: number;
};

export type InvoicesTable = {
  id: string;
  customer_id: string;
  name: string;
  email: string;
  image_url: string;
  date: string;
  amount: number;
  status: 'pending' | 'paid';
};

export type CustomersTableType = {
  id: string;
  name: string;
  email: string;
  image_url: string;
  total_invoices: number;
  total_pending: number;
  total_paid: number;
};

export type FormattedCustomersTable = {
  id: string;
  name: string;
  email: string;
  image_url: string;
  total_invoices: number;
  total_pending: string;
  total_paid: string;
};

export type FormattedPasien = {
  no_rkm_medis: number;
  nm_pasien: string;
};

export type FormattedIDTable = {
  id: string;
  kodekelas: string;
  namaruang: string;
  kapasitas: string;
  tersedia: string;
};

export type CustomerField = {
  email: string;
  id: string;
  name: string;
  image_url: string;
  total_invoices: number;
  total_pending: string;
  total_paid: string;
};

export type InvoiceForm = {
  id: string;
  customer_id: string;
  amount: number;
  status: 'pending' | 'paid';
};

export type Aset = {
  idx: string,
  kode_barang: string,
  id_ruang: string,
  harga: string,
  status_barang: string,
  asal_barang: string,
  tgl_pengadaan: string,
  no_rak: string,
  no_box: string,
};

export type AsetBarang = {
  kode_barang: string;
  nama_barang: string;
};

export type AsetRuang = {
  id_ruang: string;
  nama_ruang: string;
};

export type MongodbBarang = {
  _id: string;
  kode_barang: string;
  nama_barang: string;
};

export type MongodbRuang = {
  _id: string;
  id_ruang: string;
  nama_ruang: string;
};

export type Mongodb = {
  no_inventaris: string,
  kode_barang: string,
  id_ruang: string,
  harga: string,
  status_barang: string,
  asal_barang: string,
  tgl_pengadaan: string,
  no_rak: string,
  no_box: string,
};

export type Pasien_id = {
  no_rkm_medis: string;
};
