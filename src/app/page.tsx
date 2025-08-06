import { ChartBarMixed } from "@/components/chartBarMixed";
import { ChartLineLabel } from "@/components/chartLineLabel";
import Head from "@/components/Head";
import { MemberTable } from "@/components/MemberTable";
import Title from "@/components/Title";
import { ChartNoAxesCombined } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex items-center gap-2 flex-col">
       <Head title="Dashboard" discription="Overview of activities" btn={true} />
      <div className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="min-h-40 rounded p-2 shadow-md shadow-background
         transition-all duration-100 ease-linear hover:shadow-chart-2 hover:bg-gradient-to-br from-chart-2 to-chart-2/50
         cursor-default
         "
          >
            <div className="flex flex-col gap-2">
              <Title title="Total sales" />
              <div className="flex items-center justify-start py-2">
                <p className="text-3xl">657.36 $</p>
              </div>
              <div className="flex items-center justify-start gap-1">
                <ChartNoAxesCombined size={16} className="text-chart-2" />
                <div className="text-sm flex items-center gap-1">
                  <span>16%</span>
                  <span>increased from last month</span>
                </div>
              </div>
            </div>
          </div>
        ))}
        <div
          className="md:col-span-2 rounded p-2 shadow-md shadow-background
         transition-all duration-100 ease-linear hover:shadow-chart-2 hover:bg-gradient-to-br from-chart-2/40 to-chart-2/20
         cursor-default"
        >
          <ChartLineLabel />
        </div>
        <div
          className="md:col-span-2 rounded p-2 shadow-md shadow-background
         transition-all duration-100 ease-linear hover:shadow-chart-2 hover:bg-gradient-to-br from-chart-2/40 to-chart-2/20
         cursor-default"
        >
          <ChartBarMixed />
        </div>
        <div
          className="md:col-span-full rounded p-2 shadow-md shadow-background
         transition-all duration-100 ease-linear hover:shadow-chart-2 hover:bg-gradient-to-br from-chart-2/40 to-chart-2/20
         cursor-default"
        >
          <MemberTable />
        </div>
      </div>
    </div>
  );
}
