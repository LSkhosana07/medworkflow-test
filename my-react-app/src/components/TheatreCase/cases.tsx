import StatCard from "./statCard";
import { CiFilter } from "react-icons/ci";
import Filters from "./Filters";

import CaseCard from "./caseCard";

export default function Dashboard() {
  return (
    <div className="grid grid-cols-[1fr_400px] gap-4 p-4 h-screen bg-gray-100">
      {/* Left Column */}
      <div className="flex flex-col gap-4 ">
        {/* Stats Cards */}
        <div className="bg-white p-4 rounded-xl shadow space-y-4">
            <div className="grid grid-cols-4 gap-3">
            <StatCard title="Total Cases" value="5" />
            <StatCard title="In Progress" value="2" />
            <StatCard title="Upcoming" value="2" />
            <StatCard title="Delayed" value="1" />
            </div>

            {/* Search & Filters */}
                <div className="flex items-center gap-1 ">
                    <CiFilter className="h-8 w-8 text-blue-950 font-bold"/>
                    <h3 className="font-bold text-blue-950">Search & Filters</h3>
                </div>
                <input 
                    type="text" 
                    placeholder="Search patients..." 
                    className="w-full border border-gray-400 rounded-3xl px-3 py-2 mb-4"
                />
             <Filters />
        </div>

        {/* Theatre Cases Grid */}
        <div className="flex-1 overflow-auto">
          <h3 className="font-semibold mb-4 text-blue-900 text-2xl">Theatre Cases</h3>
          <div className="grid grid-cols-2 gap-4">
            <CaseCard />
            {/* <CaseCard />
            <CaseCard />
            <CaseCard /> */}
          </div>
        </div>
      </div>

      {/* Right Column - Detail Panel */}
      <div className="bg-gray-200 rounded-xl p-8 flex items-center justify-center">
        <h2 className="text-2xl font-semibold text-blue-900">
          Select Theatre Case
        </h2>
      </div>
    </div>
  );
}