import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { currentUser, plantingEntries } from "../utils/mockData";
import { Camera, Mail, Calendar, Award, Sprout, TrendingUp } from "lucide-react";
import { useAuth } from "../utils/AuthContext";

export function UserProfile() {
  const { role } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);

  const userPlantings = plantingEntries.length;
  const harvestedCount = plantingEntries.filter(e => e.status === "Harvested").length;
  const readyCount = plantingEntries.filter(e => e.status === "Ready").length;
  
  const memberSince = new Date(currentUser.joinedDate).toLocaleDateString('th-TH', { 
    month: 'long', 
    year: 'numeric' 
  });

  const roleLabels = {
    guest: "ผู้เยี่ยมชม",
    user: "ผู้ใช้งาน",
    admin: "ผู้ดูแลระบบ"
  };

  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-pastel-green-800 mb-2">โปรไฟล์ของฉัน 👤</h1>
        <p className="text-earth-600">จัดการบัญชีและดูสถิติการปลูกของคุณ</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <Card className="border-2 border-earth-200 shadow-lg rounded-3xl lg:col-span-1">
          <CardContent className="pt-8">
            <div className="text-center mb-6">
              <div className="relative inline-block">
                <Avatar className="w-32 h-32 border-4 border-pastel-green-300 shadow-xl">
                  <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                  <AvatarFallback className="bg-pastel-green-200 text-pastel-green-800 text-3xl">
                    {currentUser.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <button className="absolute bottom-0 right-0 w-10 h-10 bg-pastel-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-pastel-green-600 transition-colors">
                  <Camera className="w-5 h-5 text-white" />
                </button>
              </div>
              <h2 className="text-pastel-green-900 mt-4">{currentUser.name}</h2>
              <Badge className="bg-pastel-green-100 text-pastel-green-800 border-2 border-pastel-green-300 rounded-full px-4 py-1 mt-2">
                {roleLabels[role as keyof typeof roleLabels]}
              </Badge>
            </div>

            <div className="space-y-3 pt-6 border-t border-earth-200">
              <div className="flex items-center gap-3 text-earth-700">
                <Mail className="w-5 h-5 text-pastel-green-600" />
                <span className="text-sm">{currentUser.email}</span>
              </div>
              <div className="flex items-center gap-3 text-earth-700">
                <Calendar className="w-5 h-5 text-pastel-green-600" />
                <span className="text-sm">สมาชิกตั้งแต่ {memberSince}</span>
              </div>
              <div className="flex items-center gap-3 text-earth-700">
                <Award className="w-5 h-5 text-pastel-green-600" />
                <span className="text-sm">ปลูกไปแล้ว {currentUser.plantsGrown} ต้น</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Info and Stats */}
        <div className="lg:col-span-2 space-y-8">
          {/* Edit Profile */}
          <Card className="border-2 border-earth-200 shadow-lg rounded-3xl">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-pastel-green-800">ข้อมูลส่วนตัว</CardTitle>
              <Button
                variant={isEditing ? "default" : "outline"}
                onClick={() => setIsEditing(!isEditing)}
                className={`rounded-2xl ${isEditing ? 'bg-pastel-green-500 hover:bg-pastel-green-600' : 'border-2'}`}
              >
                {isEditing ? "บันทึกการเปลี่ยนแปลง" : "แก้ไขโปรไฟล์"}
              </Button>
            </CardHeader>
            <CardContent>
              <form className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-earth-700">ชื่อ-นามสกุล</Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={!isEditing}
                      className="h-12 rounded-2xl border-2"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-earth-700">อีเมล</Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={!isEditing}
                      className="h-12 rounded-2xl border-2"
                    />
                  </div>
                </div>
                {isEditing && (
                  <div className="pt-4 border-t border-earth-200">
                    <h4 className="text-pastel-green-800 mb-4">เปลี่ยนรหัสผ่าน</h4>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="currentPassword" className="text-earth-700">รหัสผ่านปัจจุบัน</Label>
                        <Input
                          id="currentPassword"
                          type="password"
                          className="h-12 rounded-2xl border-2"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="newPassword" className="text-earth-700">รหัสผ่านใหม่</Label>
                          <Input
                            id="newPassword"
                            type="password"
                            className="h-12 rounded-2xl border-2"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="confirmNewPassword" className="text-earth-700">ยืนยันรหัสผ่านใหม่</Label>
                          <Input
                            id="confirmNewPassword"
                            type="password"
                            className="h-12 rounded-2xl border-2"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </CardContent>
          </Card>

          {/* Stats */}
          <Card className="border-2 border-earth-200 shadow-lg rounded-3xl">
            <CardHeader>
              <CardTitle className="text-pastel-green-800">สถิติการปลูก</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center p-5 bg-gradient-to-br from-pastel-green-50 to-pastel-green-100 rounded-2xl border-2 border-pastel-green-200">
                  <div className="w-12 h-12 bg-pastel-green-500 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <Sprout className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-pastel-green-800 mb-1">{userPlantings}</p>
                  <p className="text-xs text-earth-600">กำลังปลูก</p>
                </div>

                <div className="text-center p-5 bg-gradient-to-br from-earth-50 to-earth-100 rounded-2xl border-2 border-earth-200">
                  <div className="w-12 h-12 bg-earth-500 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-earth-800 mb-1">{currentUser.plantsGrown}</p>
                  <p className="text-xs text-earth-600">ปลูกทั้งหมด</p>
                </div>

                <div className="text-center p-5 bg-gradient-to-br from-cream-50 to-cream-100 rounded-2xl border-2 border-cream-200">
                  <div className="w-12 h-12 bg-cream-500 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-cream-800 mb-1">{readyCount}</p>
                  <p className="text-xs text-earth-600">พร้อมเก็บ</p>
                </div>

                <div className="text-center p-5 bg-gradient-to-br from-pastel-green-50 to-pastel-green-100 rounded-2xl border-2 border-pastel-green-200">
                  <div className="w-12 h-12 bg-pastel-green-500 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-pastel-green-800 mb-1">{harvestedCount}</p>
                  <p className="text-xs text-earth-600">เก็บเกี่ยวแล้ว</p>
                </div>
              </div>

              <div className="mt-6 p-5 bg-pastel-green-50 rounded-2xl border-2 border-pastel-green-200">
                <p className="text-sm text-earth-700 mb-2">
                  <span className="text-pastel-green-800">🏆 ความสำเร็จที่ปลดล็อก!</span>
                </p>
                <p className="text-xs text-earth-600">
                  คุณปลูกผักไปแล้ว {currentUser.plantsGrown} ต้น! เก่งมากครับ ทำต่อไปนะ!
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}