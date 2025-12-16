import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Droplets, MapPin } from "lucide-react";
import { Badge } from "../components/ui/badge";

interface WateringPlant {
  id: string;
  name: string;
  location: string;
  lastWatered: string;
}

const initialPlants: WateringPlant[] = [
  { id: "1", name: "มะเขือเทศ", location: "แปลงผัก A", lastWatered: "3 วันที่แล้ว" },
  { id: "2", name: "แตงกวา", location: "แปลงผัก B", lastWatered: "2 วันที่แล้ว" },
  { id: "3", name: "พริก", location: "กระถาง 1", lastWatered: "3 วันที่แล้ว" },
  { id: "4", name: "ผักกาดหอม", location: "กระถาง 2", lastWatered: "2 วันที่แล้ว" },
  { id: "5", name: "แครอท", location: "แปลงยกสูง 2", lastWatered: "3 วันที่แล้ว" },
];

export function Watering() {
  const [plants, setPlants] = useState<WateringPlant[]>(initialPlants);

  const handleMarkWatered = (plantId: string) => {
    setPlants((prev) => prev.filter((plant) => plant.id !== plantId));
  };

  const pendingCount = plants.length;

  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center border-2 border-blue-300">
            <Droplets className="w-8 h-8 text-blue-700" />
          </div>
          <div>
            <h1 className="text-blue-800">การรดน้ำพืช</h1>
            <p className="text-earth-600">
              บันทึกการรดน้ำพืชของคุณ
            </p>
          </div>
        </div>
      </div>

      {/* Summary Card */}
      <Card className="border-2 border-black shadow-sm rounded-lg mb-8 bg-white">
        <CardContent className="pt-6">
          <div className="text-center">
            {pendingCount > 0 ? (
              <>
                <p className="text-blue-800 mb-2">วันนี้มีพืชที่ต้องรดน้ำ {pendingCount} ต้น</p>
                <p className="text-earth-600">กรุณาบันทึกการรดน้ำเมื่อเสร็จสิ้นแล้ว</p>
              </>
            ) : (
              <p className="text-pastel-green-800">
                วันนี้ทุกต้นได้รับน้ำเรียบร้อยแล้ว
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Plants List */}
      {pendingCount > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plants.map((plant) => (
            <Card
              key={plant.id}
              className="border-2 border-black shadow-sm rounded-lg hover:shadow-md transition-all"
            >
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="text-pastel-green-800">{plant.name}</span>
                  <Badge className="bg-blue-100 text-blue-800 rounded-lg border border-blue-300 px-3 py-1">
                    ต้องรดน้ำ
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-2 text-earth-600">
                  <MapPin className="w-4 h-4 mt-1" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">ตำแหน่ง:</p>
                    <p className="text-sm">{plant.location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2 text-earth-600">
                  <Droplets className="w-4 h-4 mt-1" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">รดน้ำครั้งสุดท้าย:</p>
                    <p className="text-sm">{plant.lastWatered}</p>
                  </div>
                </div>
                <Button
                  onClick={() => handleMarkWatered(plant.id)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm"
                >
                  ✓ บันทึกว่ารดแล้ว
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border-2 border-black shadow-sm rounded-lg">
          <CardContent className="py-12 text-center">
            <div className="w-20 h-20 bg-pastel-green-100 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-pastel-green-300">
              <Droplets className="w-10 h-10 text-pastel-green-700" />
            </div>
            <p className="text-pastel-green-800 mb-2">เยี่ยมเลย!</p>
            <p className="text-earth-600">ทุกต้นได้รับการดูแลเป็นอย่างดีแล้ววันนี้</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}