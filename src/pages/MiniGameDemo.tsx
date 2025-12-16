import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { ArrowLeft, Gamepad2 } from "lucide-react";

export function MiniGameDemo() {
  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      {/* Back Button */}
      <Link to="/vegetables">
        <Button variant="ghost" className="mb-6 rounded-lg hover:bg-earth-100 border border-gray-300">
          <ArrowLeft className="w-4 h-4 mr-2" />
          กลับไปหน้าหลัก
        </Button>
      </Link>

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-pastel-green-800 mb-2 flex items-center gap-3">
          <Gamepad2 className="w-10 h-10" />
          มินิเกม (เดโม)
        </h1>
        <p className="text-earth-600">
          เกมสนุกๆ เพื่อการเรียนรู้ เล่นได้ต่อเนื่อง ไม่มีระบบนับคะแนน - เหมาะสำหรับผู้เยี่ยมชม (Guest)
        </p>
      </div>

      {/* Game Card */}
      <Card className="border-2 border-black shadow-md rounded-lg overflow-hidden">
        <CardHeader className="bg-pastel-green-100 border-b-2 border-black">
          <CardTitle className="text-pastel-green-900">🎮 Harvest Rush - เกมเก็บผัก</CardTitle>
          <p className="text-sm text-gray-700 mt-2">
            เกมเดโมสำหรับการเรียนรู้ เล่นซ้ำได้ไม่จำกัด ไม่มีการบันทึกคะแนน
          </p>
        </CardHeader>
        <CardContent className="p-6 bg-gray-50">
          {/* Game Iframe - Replace placeholder with actual iframe when ready */}
          <div className="w-full h-[650px] bg-gradient-to-br from-pastel-green-100 to-cream-100 border-2 border-black rounded-xl flex items-center justify-center">
            <div className="text-center">
              <Gamepad2 className="w-24 h-24 text-pastel-green-600 mx-auto mb-4" />
              <h3 className="text-pastel-green-900 mb-2">พื้นที่สำหรับเกม</h3>
              <p className="text-gray-600 mb-4">
                ในการใช้งานจริง ให้แทนที่ div นี้ด้วย:
              </p>
              <div className="bg-white border-2 border-gray-300 rounded-lg p-4 max-w-md mx-auto text-left">
                <pre className="text-xs overflow-x-auto">{
                  `<iframe 
  src="harvest_rush/index.html"
  style="width:100%; height:650px; 
         border:0; border-radius:12px; 
         overflow:hidden;">
</iframe>`
                }</pre>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Info Card */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-2 border-black shadow-sm rounded-lg">
          <CardContent className="p-4">
            <p className="text-sm text-pastel-green-800 mb-1">🎯 เป้าหมาย</p>
            <p className="text-xs text-gray-600">เก็บผักให้ได้มากที่สุดภายในเวลาที่กำหนด</p>
          </CardContent>
        </Card>
        <Card className="border-2 border-black shadow-sm rounded-lg">
          <CardContent className="p-4">
            <p className="text-sm text-pastel-green-800 mb-1">🕹️ วิธีเล่น</p>
            <p className="text-xs text-gray-600">ใช้ลูกศรหรือ WASD เพื่อเคลื่อนที่และเก็บผัก</p>
          </CardContent>
        </Card>
        <Card className="border-2 border-black shadow-sm rounded-lg">
          <CardContent className="p-4">
            <p className="text-sm text-pastel-green-800 mb-1">⏱️ ระบบเกม</p>
            <p className="text-xs text-gray-600">เล่นซ้ำได้ต่อเนื่อง ไม่มีการบันทึกคะแนน</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}