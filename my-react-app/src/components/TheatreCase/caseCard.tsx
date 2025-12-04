interface CaseCardProps {
  patientName?: string;
  procedure?: string;
  doctor?: string;
  time?: string;
  status?: string;
}

export default function CaseCard({ 
  patientName = "Patient Name",
  procedure = "Procedure",
  doctor = "Dr. Name",
  time = "00:00",
  status = "In Progress"
}: CaseCardProps) {
  return (
    <div className="bg-white rounded-lg shadow p-4 border border-gray-200">
      <div className="flex justify-between items-start mb-3">
        <h4 className="font-semibold text-blue-900">{patientName}</h4>
        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
          {status}
        </span>
      </div>
      <p className="text-sm text-gray-600 mb-2">{procedure}</p>
      <div className="flex justify-between text-sm text-gray-500">
        <span>{doctor}</span>
        <span>{time}</span>
      </div>
    </div>
  );
}