import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { MongoClient } from 'mongodb'; 

const FormLoginSchema = z.object({
  email: z.string(),
  password: z.string(),
});
const Login = FormLoginSchema.omit({});

// Begin Mongodb
async function mongodb0() {
  const uri = process.env.MONGODB_URI0;
  if (!uri) {
    throw new Error('MONGODB_URI is not defined');
  }
  const clients = new MongoClient(uri);
  await clients.connect();
  return clients;
}

export async function loginMongodb(formData: FormData) {
  const { email, password } = Login.parse({
    email: formData.get('email'),
    password: formData.get('password'),
  });
  try {
    const client = await mongodb0();
    const database = client.db('TEST');
    const collection = database.collection('pengguna');
    // const router = useRouter();
    await collection.findOne({ username: email });
    // router.push('/dashboard');
  } catch (error) { 
    console.error('Error fetch data:', error); ; 
  }
}
// End Mongodb