import { Users, Briefcase, DollarSign } from "lucide-react";
import Chart from "@/adminComponents/chart";
import ChartUpgrow from "@/adminComponents/ChartUpgrow";
import OurClient from "@/adminComponents/OurClient"
import ShowActiveProject from "@/adminComponents/ShowActiveProjects"
export default function DashboardPage() {
  const stats = [
    {
      title: "Total Clients",
      value: "1,240",
      icon: <Users size={24} className="text-blue-600" />,
      bg: "bg-blue-50",
    },
    {
      title: "Active Projects",
      value: "4",
      icon: <Briefcase size={24} className="text-orange-600" />,
      bg: "bg-orange-50",
    },
    {
      title: "Revenue",
      value: "$12,500",
      icon: <DollarSign size={24} className="text-emerald-600" />,
      bg: "bg-emerald-50",
    },
  ];

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-slate-800 tracking-tight">
        Dashboard Overview
      </h1>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((item, idx) => (
          <div
            key={idx}
            className="p-6 bg-white shadow-sm rounded-xl border border-slate-200 flex items-center justify-between"
          >
            <div>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">
                {item.title}
              </p>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-1">
                {item.value}
              </h2>
            </div>
            <div className={`p-4 ${item.bg} rounded-full`}>
              {item.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="flex  bg-white  overflow-hidden flex-col lg:flex-row  w-full">
        
          <div className="w-full h-full min-w-fit   ">
            <ChartUpgrow />
          </div>
          <div className="w-full lg:max-w-[400px]   ">
            <Chart />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row w-full gap-3 overflow-hidden pt-6">
            
          <div className="w-full lg:h-[400px] ">
            <ShowActiveProject />
          </div>
          <div className="w-full lg:max-w-[400px] h-[400px]">
            <OurClient />
          </div>
        </div>
    </div>
  );
}