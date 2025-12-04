import Dropdown from "./Dropdown";
import All from "../../assets/All.svg";
import Doctors from "../../assets/Doctors.svg";
import Procedures from "../../assets/procedures.svg";   

export default function Filters() {

    // PULL FROM API LATER
  const filterOptions = [
    { label: "All" },
    { label: "Available" },
    { label: "Unavailable" },
  ];

  const doctorOptions = [
    { label: "All Doctors" },
    { label: "General Surgeons" },
    { label: "Anaesthetists" },
    { label: "Cardiologists" },
  ];

  const procedureOptions = [
    { label: "All Procedures" },
    { label: "Endoscopy" },
    { label: "Arthroscopy" },
    { label: "Cataract Removal" },
  ];

  return (
    <div className="grid grid-cols-3 gap-12">
      <Dropdown icon={All} label="All" options={filterOptions} />
      <Dropdown icon={Doctors} label="All Doctors" options={doctorOptions} />
      <Dropdown icon={Procedures} label="All Procedures" options={procedureOptions} />
    </div>
  );
}
