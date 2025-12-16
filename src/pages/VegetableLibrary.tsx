import { useState } from "react";
import { Link } from "react-router";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { vegetables } from "../utils/mockData";
import { Search } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function VegetableLibrary() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredVegetables = vegetables.filter(veg =>
    veg.nameThai.toLowerCase().includes(searchQuery.toLowerCase()) ||
    veg.nameEnglish.toLowerCase().includes(searchQuery.toLowerCase()) ||
    veg.commonName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      {/* Header with Search on the right */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-pastel-green-800 mb-2">ข้อมูลผักและพืช</h1>
          <p className="text-earth-600">รวบรวมข้อมูลผักไทย 20 ชนิด ที่เหมาะกับการปลูกในครัวเรือน</p>
        </div>
        
        {/* Search - moved to top right */}
        <div className="relative w-80">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-earth-500" />
          <Input
            type="text"
            placeholder="ค้นหาพืชผัก..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-12 rounded-lg border-2 border-gray-400 focus:border-pastel-green-600 shadow-sm"
          />
        </div>
      </div>

      {/* Grid - tighter spacing, bigger images, clear borders */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {filteredVegetables.map((vegetable) => (
          <Link key={vegetable.id} to={`/vegetables/${vegetable.id}`}>
            <Card className="border-2 border-black shadow-sm rounded-lg hover:shadow-md transition-all duration-200 overflow-hidden h-full">
              {/* Bigger image - increased aspect ratio */}
              <div className="aspect-[4/3] overflow-hidden bg-gray-50 border-b-2 border-black">
                <ImageWithFallback
                  src={vegetable.image}
                  alt={vegetable.nameThai}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              {/* Tighter card content */}
              <CardContent className="p-3">
                <div className="mb-2">
                  <h4 className="text-pastel-green-900 mb-0.5">{vegetable.nameThai}</h4>
                  <p className="text-xs text-gray-600">{vegetable.nameEnglish}</p>
                </div>

                <div className="space-y-1 text-sm">
                  <div className="flex items-start gap-2 text-gray-700">
                    <span className="font-medium min-w-[70px] text-xs">ระยะเวลา:</span>
                    <span className="text-xs">{vegetable.harvestTime}</span>
                  </div>
                  <div className="flex items-start gap-2 text-gray-700">
                    <span className="font-medium min-w-[70px] text-xs">ฤดูกาล:</span>
                    <span className="text-xs">{vegetable.season}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {filteredVegetables.length === 0 && (
        <div className="text-center py-20">
          <p className="text-earth-600">ไม่พบผักที่ตรงกับการค้นหา</p>
        </div>
      )}
    </div>
  );
}
