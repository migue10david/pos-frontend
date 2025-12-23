import Graphic from "@/components/dashboard/Graphic";
import PopularProducts from "@/components/dashboard/PopularProducts";
import RecentSales from "@/components/dashboard/RecentSales";
import TodaySales from "@/components/dashboard/TodaySales";

export default function Home() {
  return (
    <div className="bg-[#F4F3EC]">
      <div className="p-8 space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <div className="text-md font-medium text-black bg-white border border-gray-200 rounded-md px-4 py-2 shadow-sm">
            {new Date().toLocaleDateString("es-ES", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
        </div>

        <TodaySales />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <RecentSales />
          <PopularProducts />
        </div>
        <Graphic />
      </div>
    </div>
  );
}
