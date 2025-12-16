import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";

export function QuizGame() {
  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      <div className="mb-8">
        <Link to="/mini-games">
          <Button variant="outline" className="rounded-2xl border-2 border-earth-300 text-earth-700 hover:bg-earth-50 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            กลับไปหน้ามินิเกม
          </Button>
        </Link>
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 bg-purple-200 rounded-3xl flex items-center justify-center">
            <span className="text-3xl">❓</span>
          </div>
          <div>
            <h1 className="text-purple-800">แบบทดสอบสายผัก</h1>
            <p className="text-earth-600">ตอบคำถามความรู้เกี่ยวกับผักและการปลูก</p>
          </div>
        </div>
      </div>

      <Card className="border-2 border-earth-200 shadow-lg rounded-3xl">
        <CardHeader>
          <CardTitle className="text-pastel-green-800">เกมกำลังพัฒนา</CardTitle>
        </CardHeader>
        <CardContent className="py-12 text-center">
          <div className="w-20 h-20 bg-purple-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-5xl">🚧</span>
          </div>
          <p className="text-earth-700 mb-2">แบบทดสอบสายผักกำลังอยู่ระหว่างการพัฒนา</p>
          <p className="text-earth-600">โปรดรอติดตามในเร็ว ๆ นี้!</p>
        </CardContent>
      </Card>
    </div>
  );
}
