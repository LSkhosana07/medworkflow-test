interface StatCardProps {
  title: string;
  value: string;
}

export default function StatCard({ title, value }: StatCardProps) {
  return (
    <div className="bg-blue-100 rounded-2xl shadow p-4">
      <p className="text-base text-gray-600 mb-1">{title}</p>
      <p className="text-3xl font-medium text-gray-800">{value}</p>
    </div>
  );
}