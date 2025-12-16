import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { WateringSummaryCard } from "../components/WateringSummaryCard";
import { plantingEntries, vegetables } from "../utils/mockData";
import { Sprout, Droplets, Sun, Calendar, TrendingUp, Plus } from "lucide-react";
import { Link } from "react-router";

export function Dashboard() {
  const readyToHarvest = plantingEntries.filter(e => e.status === "Ready").length;
  const currentlyGrowing = plantingEntries.filter(e => e.status === "Growing").length;
  const recentlyPlanted = plantingEntries.filter(e => e.status === "Planted").length;
  
  // Mock data for watering - replace with actual data later
  const plantsNeedingWater = 5;

  const weatherData = {
    temp: 72,
    condition: "Partly Cloudy",
    humidity: 65,
    rainfall: 0.2
  };

  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-pastel-green-800 mb-2">แดชบอร์ดการปลูกผัก 🌱</h1>
        <p className="text-earth-600">
          EasyGrow เป็นเว็บแอปพลิเคชันที่ช่วยคุณเรียนรู้ความรู้การปลูกผักไทย 
          บันทึกการปลูกและติดตามการดูแล รวมถึงเล่นมินิเกมสนุกๆ เพื่อความเพลิดเพลิน
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="border-2 border-earth-200 shadow-lg rounded-3xl bg-gradient-to-br from-white to-pastel-green-50">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-pastel-green-700">
              <div className="w-10 h-10 bg-pastel-green-200 rounded-2xl flex items-center justify-center">
                <Sprout className="w-5 h-5 text-pastel-green-700" />
              </div>
              พร้อมเก็บเกี่ยว
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-pastel-green-800">{readyToHarvest}</p>
            <p className="text-xs text-earth-600 mt-1">ผักที่พร้อมเก็บ</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-earth-200 shadow-lg rounded-3xl bg-gradient-to-br from-white to-earth-50">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-earth-700">
              <div className="w-10 h-10 bg-earth-200 rounded-2xl flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-earth-700" />
              </div>
              กำลังเติบโต
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-earth-800">{currentlyGrowing}</p>
            <p className="text-xs text-earth-600 mt-1">ต้นที่กำลังเติบโต</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-earth-200 shadow-lg rounded-3xl bg-gradient-to-br from-white to-cream-50">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-cream-700">
              <div className="w-10 h-10 bg-cream-200 rounded-2xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-cream-700" />
              </div>
              เพิ่งปลูก
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-cream-800">{recentlyPlanted}</p>
            <p className="text-xs text-earth-600 mt-1">เพิ่งปลูกใหม่</p>
          </CardContent>
        </Card>

        <WateringSummaryCard pendingCount={plantsNeedingWater} />
      </div>

      {/* Recent Activity - full width */}
      <Card className="border-2 border-earth-200 shadow-lg rounded-3xl mb-8">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-pastel-green-800">กิจกรรมการปลูกล่าสุด</CardTitle>
          <Link to="/planting-log">
            <Button variant="outline" size="sm" className="rounded-full border-2 border-pastel-green-300 text-pastel-green-700 hover:bg-pastel-green-100">
              ดูทั้งหมด
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {plantingEntries.slice(0, 3).map((entry) => {
              const statusColors = {
                Planted: "bg-cream-200 text-cream-800",
                Growing: "bg-earth-200 text-earth-800",
                Ready: "bg-pastel-green-200 text-pastel-green-800",
                Harvested: "bg-earth-300 text-earth-900"
              };
              
              const statusLabels = {
                Planted: "เพิ่งปลูก",
                Growing: "กำลังเติบโต",
                Ready: "พร้อมเก็บ",
                Harvested: "เก็บเกี่ยวแล้ว"
              };

              return (
                <div key={entry.id} className="flex items-center justify-between p-4 bg-white border-2 border-earth-200 rounded-2xl hover:shadow-md transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-pastel-green-100 rounded-2xl flex items-center justify-center">
                      <Sprout className="w-6 h-6 text-pastel-green-600" />
                    </div>
                    <div>
                      <p className="text-pastel-green-900">{entry.vegetableName}</p>
                      <p className="text-xs text-earth-600">{
                        entry.location} • ปลูกวันที่ {new Date(entry.plantedDate).toLocaleDateString('th-TH')}
                      </p>
                    </div>
                  </div>
                  <Badge className={`rounded-full px-3 py-1 ${statusColors[entry.status]}`}>
                    {statusLabels[entry.status]}
                  </Badge>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="border-2 border-earth-200 shadow-lg rounded-3xl">
        <CardHeader>
          <CardTitle className="text-pastel-green-800">เครื่องมือด่วน</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link to="/planting-log">
              <Button className="w-full bg-pastel-green-500 hover:bg-pastel-green-600 text-white rounded-2xl h-auto py-4 shadow-lg">
                <Plus className="w-5 h-5 mr-2" />
                เพิ่มบันทึกการปลูก
              </Button>
            </Link>
            <Link to="/vegetables">
              <Button variant="outline" className="w-full border-2 border-pastel-green-300 text-pastel-green-700 hover:bg-pastel-green-50 rounded-2xl h-auto py-4">
                เรียกดูข้อมูลผัก
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}