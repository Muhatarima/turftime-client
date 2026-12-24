import TurfList from '@/components/TurfList';

// The home page search opens /turfs?search=green&city=Dhaka
export default async function TurfsPage({ searchParams }) {
  const { search, city } = await searchParams;
  return <TurfList firstSearch={search || ''} firstCity={city || ''} />;
}
