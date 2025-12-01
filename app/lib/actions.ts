'use server';
 
import { z } from 'zod';
// import { sql } from '@vercel/postgres';
import db from '@/app/lib/db'; // konek database mysql
import { revalidatePath } from 'next/cache';
import { redirect, permanentRedirect } from 'next/navigation';
import { signIn } from '@/app/auth';
import { AuthError } from 'next-auth';
import { MongoClient } from 'mongodb'; 
import { NextResponse, NextRequest } from 'next/server';
import getSession from 'next-session';
import { createSession, deleteSession } from '@/app/lib/session';

const FormLoginSchema = z.object({
  email: z.string(),
  password: z.string(),
});
const Login = FormLoginSchema.omit({});
const FormAsetSchema = z.object({
  no_aset: z.string(),
  kode_barang: z.string(),
  id_ruang: z.string(),
  harga: z.coerce.number(),
  status: z.enum(['Ada', 'Dipinjam', 'Rusak', 'Hilang', 'Diperbaiki']),
  asal: z.enum(['Beli', 'Bantuan', 'Hibah']),
  date: z.string(),
  no_rak: z.string(),
  no_box: z.string(),
});
const CreateAset = FormAsetSchema.omit({});
const FormUpdateAsetSchema = z.object({
  idx: z.string(),
  kode_barang: z.string(),
  id_ruang: z.string(),
  harga: z.coerce.number(),
  status: z.enum(['Ada', 'Dipinjam', 'Rusak', 'Hilang', 'Diperbaiki']),
  asal: z.enum(['Beli', 'Bantuan', 'Hibah']),
  date: z.string(),
  no_rak: z.string(),
  no_box: z.string(),
});
const UpdateAset = FormUpdateAsetSchema.omit({});

// Begin Aset
export async function deleteAset(id: string) {
 
  try {
    await db.query('DELETE FROM inventaris WHERE no_inventaris = ?', [id]);
    console.log('Sukses hapus data')
  } catch (error) { 
    console.error('Error updating data:', error); ; 
  }
}

export async function createAset(formData: FormData) {
  const { no_aset, kode_barang, id_ruang, harga, status, asal, date, no_rak, no_box } = CreateAset.parse({
    no_aset: formData.get('no_aset'),
    kode_barang: formData.get('kode_barang'),
    id_ruang: formData.get('id_ruang'),
    harga: formData.get('harga'),
    status: formData.get('status'),
    asal: formData.get('asal'),
    date: formData.get('date'),
    no_rak: formData.get('no_rak'),
    no_box: formData.get('no_box'),
  });
  await db.query(`
    INSERT INTO inventaris (no_inventaris, kode_barang, id_ruang, harga, status_barang, asal_barang, tgl_pengadaan, no_rak, no_box) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [no_aset, kode_barang, id_ruang, harga, status, asal, date, no_rak, no_box]);
  redirect('/dashboard/aset');
}

export async function updateAset(id: string, formData: FormData) {
  const { idx, kode_barang, id_ruang, harga, status, asal, date, no_rak, no_box } = UpdateAset.parse({
    kode_barang: formData.get('kode_barang'),
    id_ruang: formData.get('id_ruang'),
    harga: formData.get('harga'),
    status: formData.get('status'),
    asal: formData.get('asal'),
    date: formData.get('date'),
    no_rak: formData.get('no_rak'),
    no_box: formData.get('no_box'),
    idx: formData.get('idx'),
  });
 
  await db.query(`
    UPDATE inventaris SET kode_barang = ?, id_ruang = ?, 
           harga = ?, status_barang = ?, asal_barang = ?, 
           tgl_pengadaan = ?, no_rak = ?, no_box = ? 
    WHERE no_inventaris = ?
  `, [kode_barang, id_ruang, harga, status, asal, date, no_rak, no_box, id]);
  console.log('Sukses update data ID=', id);
  redirect('/dashboard/aset');
}
// End Aset
export async function login(formData: FormData) {
  const { email, password } = Login.parse({
    email: formData.get('email'),
    password: formData.get('password'),
  });
    const user = await db.query(`SELECT * FROM pengguna WHERE username = "${email}" AND password = "${password}"`);
    // console.log(user[0][0]['username']);
    // jika username dan password benar, beralih ke halaman dashboard
    if(user){
      redirect('/dashboard');
    }else{
      console.log('Salah XXXX');
    }
}

export async function logout() {
  deleteSession();
  redirect('/login');
}