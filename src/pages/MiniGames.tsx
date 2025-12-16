import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";

export function MiniGames() {
  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      {/* Header Section */}
      <header className="mb-8 space-y-2">
        <h1 className="flex items-center gap-3 text-purple-800">
          <span role="img" aria-label="mini game" className="text-3xl">
            🎮
          </span>
          มินิเกมจำลองการเพาะปลูก
        </h1>
        <p className="text-earth-600 ml-12">
          มินิเกมจำลองการใช้ชีวิตและการเพาะปลูก ผู้เล่นต้องหาเมล็ดพืช ดูแลแปลง
          และเล่นต่อเนื่องแบบ Sandbox เพื่อเรียนรู้การปลูกพืชในรูปแบบที่สนุกสนาน
        </p>
      </header>

      {/* Game Container */}
      <Card className="border-2 border-black shadow-sm rounded-lg bg-white">
        <CardHeader>
          <CardTitle className="text-purple-800">พื้นที่ฝังเกม</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="w-full aspect-video rounded-lg overflow-hidden border-2 border-gray-400 bg-black shadow-inner">
            <iframe
              src="/games/godot/index.html"
              className="w-full h-full border-0"
              allowFullScreen
              title="Godot Mini Game"
            />
          </div>
          <p className="text-sm text-gray-600">
            <strong>คำแนะนำ:</strong> พื้นที่นี้ใช้ฝังเกม Godot แบบ iframe หรือ HTML5 build ที่คุณนำเข้ามาเอง
            หากเกมไม่แสดงผล ลองรีเฟรชหน้า หรือเปิดในเบราว์เซอร์เดสก์ท็อป
          </p>
        </CardContent>
      </Card>

      {/* Info Section */}
      <Card className="border-2 border-black shadow-sm rounded-lg mt-6 bg-gray-50">
        <CardContent className="pt-6">
          <div className="text-center text-earth-700">
            <p className="mb-2">
              <strong>เล่นเพื่อเรียนรู้:</strong> เกมนี้ไม่มีระบบคะแนน ไม่มีการแพ้ชนะ
            </p>
            <p className="text-sm text-gray-600">
              คุณสามารถแทนที่ path ใน iframe ด้วยเกม Godot ของคุณเองได้
              เปลี่ยนจาก <code className="bg-white px-2 py-1 rounded border border-gray-300">/games/godot/index.html</code> เป็น path ของเกมที่คุณต้องการ
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}