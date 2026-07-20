import { redirect } from 'next/navigation';

export default function SignupPage() {
  // Langsung arahkan ke halaman login secara instan dari sisi server
  redirect('/login');
}