import { useParams, Link, useOutletContext } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { vegetables } from "../utils/mockData";
import { ArrowLeft, Sprout, Lightbulb, AlertCircle, MapPin, BookOpen } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useAuth } from "../utils/AuthContext";

export function VegetableDetail() {
  const { id } = useParams();
  const { role } = useAuth();
  const { onRestrictedClick } = useOutletContext<{ onRestrictedClick: (e: React.MouseEvent) => void }>();
  const vegetable = vegetables.find(v => v.id === id);

  if (!vegetable) {
    return (
      <div className="p-8 max-w-[1440px] mx-auto">
        <div className="text-center py-20">
          <p className="text-earth-600">ไม่พบข้อมูลผัก</p>
          <Link to="/vegetables">
            <Button className="mt-4 bg-pastel-green-500 hover:bg-pastel-green-600 rounded-2xl">
              กลับไปหน้าข้อมูลผัก
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToLog = (e: React.MouseEvent) => {
    if (role === "guest") {
      onRestrictedClick(e);
    }
  };

  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      {/* Back Button */}
      <Link to="/vegetables">
        <Button variant="ghost" className="mb-6 rounded-lg hover:bg-earth-100 border border-gray-300">
          <ArrowLeft className="w-4 h-4 mr-2" />
          กลับไปหน้าข้อมูลผัก
        </Button>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Image - Bigger */}
        <Card className="border-2 border-black shadow-sm rounded-lg overflow-hidden lg:col-span-1">
          <div className="aspect-square bg-gray-50">
            <ImageWithFallback
              src={vegetable.image}
              alt={vegetable.nameThai}
              className="w-full h-full object-cover"
            />
          </div>
        </Card>

        {/* Info */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h1 className="text-pastel-green-900 mb-2">{vegetable.nameThai}</h1>
            <p className="text-gray-600 mb-1">ชื่อสามัญ: {vegetable.commonName}</p>
            <p className="text-gray-600 mb-3 italic text-sm">ชื่อวิทยาศาสตร์: {vegetable.scientificName}</p>
            <Badge className="bg-pastel-green-100 text-pastel-green-800 border border-pastel-green-300">
              เหมาะกับการปลูกในประเทศไทย
            </Badge>
          </div>

          {/* Quick Stats Grid - removed difficulty and weather, changed water display */}
          <Card className="border-2 border-black shadow-sm rounded-lg">
            <CardHeader>
              <CardTitle className="text-pastel-green-800">ข้อมูลทั่วไปของพืช</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-300">
                  <p className="text-sm text-gray-600 mb-1">ระยะเวลาเก็บเกี่ยว</p>
                  <p className="text-pastel-green-900">{vegetable.harvestTime}</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-300">
                  <p className="text-sm text-gray-600 mb-1">แสงแดด</p>
                  <p className="text-pastel-green-900 text-sm">{vegetable.sunlightText}</p>
                </div>
                <div className="col-span-2 p-3 bg-gray-50 rounded-lg border border-gray-300">
                  <p className="text-sm text-gray-600 mb-1">การให้น้ำ</p>
                  <p className="text-pastel-green-900 text-sm">{vegetable.wateringText}</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-300">
                  <p className="text-sm text-gray-600 mb-1">ภาคที่เหมาะสม</p>
                  <p className="text-pastel-green-900 text-sm">{vegetable.region}</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-300">
                  <p className="text-sm text-gray-600 mb-1">ฤดูกาลแนะนำ</p>
                  <p className="text-pastel-green-900 text-sm">{vegetable.season}</p>
                </div>
                <div className="col-span-2 p-3 bg-gray-50 rounded-lg border border-gray-300">
                  <p className="text-sm text-gray-600 mb-1">ดินที่เหมาะสม</p>
                  <p className="text-pastel-green-900 text-sm">{vegetable.soilType}</p>
                </div>
                <div className="col-span-2 p-3 bg-gray-50 rounded-lg border border-gray-300">
                  <p className="text-sm text-gray-600 mb-1">ปุ๋ยที่แนะนำ</p>
                  <p className="text-pastel-green-900 text-sm">{vegetable.fertilizer}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Button */}
          {role === "guest" ? (
            <Button 
              onClick={handleAddToLog}
              className="w-full bg-pastel-green-700 hover:bg-pastel-green-800 text-white rounded-lg h-12 shadow-sm"
            >
              <Sprout className="w-5 h-5 mr-2" />
              เพิ่มลงในบันทึกการปลูก
            </Button>
          ) : (
            <Link to="/planting-log">
              <Button className="w-full bg-pastel-green-700 hover:bg-pastel-green-800 text-white rounded-lg h-12 shadow-sm">
                <Sprout className="w-5 h-5 mr-2" />
                เพิ่มลงในบันทึกการปลูก
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Detailed Info Cards */}
      <div className="mt-8 space-y-6">
        {/* Suitable Space */}
        <Card className="border-2 border-black shadow-sm rounded-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-pastel-green-800">
              <MapPin className="w-6 h-6" />
              พื้นที่ที่เหมาะกับการปลูก
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {vegetable.suitableSpace.map((space, index) => (
                <Badge
                  key={index}
                  className="bg-cream-100 text-cream-900 border border-cream-300 rounded-lg px-3 py-1.5"
                >
                  {space}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Planting Method - detailed sections */}
        <Card className="border-2 border-black shadow-sm rounded-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-pastel-green-800">
              <Sprout className="w-6 h-6" />
              วิธีการปลูกและการดูแลรักษา
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-pastel-green-800 mb-2">การเพาะเมล็ด</h3>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">{vegetable.plantingMethod.seedPropagation}</p>
            </div>
            <div>
              <h3 className="text-pastel-green-800 mb-2">การเตรียมดินและปลูก</h3>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">{vegetable.plantingMethod.soilPreparation}</p>
            </div>
            <div>
              <h3 className="text-pastel-green-800 mb-2">การดูแลรักษา</h3>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">{vegetable.plantingMethod.maintenance}</p>
            </div>
            <div>
              <h3 className="text-pastel-green-800 mb-2">การป้องกันโรคและแมลง</h3>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">{vegetable.plantingMethod.diseaseControl}</p>
            </div>
            <div>
              <h3 className="text-pastel-green-800 mb-2">การเก็บเกี่ยว</h3>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">{vegetable.plantingMethod.harvesting}</p>
            </div>
          </CardContent>
        </Card>

        {/* Tips */}
        <Card className="border-2 border-black shadow-sm rounded-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-pastel-green-800">
              <Lightbulb className="w-6 h-6" />
              ทริค/เคล็ดลับ
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 list-disc list-inside">
              {vegetable.tips.map((tip, index) => (
                <li key={index} className="text-gray-700 leading-relaxed">
                  {tip}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Important Conditions */}
        <Card className="border-2 border-black shadow-sm rounded-lg bg-cream-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-earth-800">
              <AlertCircle className="w-6 h-6" />
              เงื่อนไขสำคัญ (อ่านก่อนปลูก)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 list-disc list-inside">
              {vegetable.importantConditions.map((condition, index) => (
                <li key={index} className="text-gray-700 leading-relaxed">
                  {condition}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* References - only show if available */}
        {vegetable.references && vegetable.references.length > 0 && (
          <Card className="border-2 border-black shadow-sm rounded-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-pastel-green-800">
                <BookOpen className="w-6 h-6" />
                แหล่งอ้างอิง
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 list-decimal list-inside">
                {vegetable.references.map((reference, index) => (
                  <li key={index} className="text-gray-700 leading-relaxed text-sm">
                    {reference}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}