import { Outlet, Link, useLocation, useNavigate } from "react-router";
import { Home, Leaf, BookOpen, Calendar, Settings, Users, User, LogOut, Gamepad2, Droplets } from "lucide-react";
import { useAuth } from "../utils/AuthContext";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { role, setRole, userName, setUserName } = useAuth();
  const [showRestrictedModal, setShowRestrictedModal] = useState(false);

  // Navigation based on role
  const getNavigation = () => {
    if (role === "guest") {
      return [
        { name: "ผัก", href: "/vegetables", icon: BookOpen },
        { name: "มินิเกม (เดโม)", href: "/mini-games/demo", icon: Gamepad2 },
      ];
    } else if (role === "user") {
      return [
        { name: "หน้าหลัก", href: "/", icon: Home },
        { name: "ผัก", href: "/vegetables", icon: BookOpen },
        { name: "บันทึกการปลูก", href: "/planting-log", icon: Calendar },
        { name: "การรดน้ำ", href: "/watering", icon: Droplets },
        { name: "มินิเกม", href: "/mini-games", icon: Gamepad2 },
        { name: "โปรไฟล์", href: "/profile", icon: User },
      ];
    } else {
      // admin
      return [
        { name: "หน้าหลัก", href: "/", icon: Home },
        { name: "ผัก", href: "/vegetables", icon: BookOpen },
        { name: "บันทึกการปลูก", href: "/planting-log", icon: Calendar },
        { name: "การรดน้ำ", href: "/watering", icon: Droplets },
        { name: "มินิเกม", href: "/mini-games", icon: Gamepad2 },
        { name: "โปรไฟล์", href: "/profile", icon: User },
        { name: "จัดการข้อมูลผัก", href: "/manage-vegetables", icon: Settings },
        { name: "จัดการผู้ใช้งาน", href: "/user-management", icon: Users },
      ];
    }
  };

  const navigation = getNavigation();

  const handleRestrictedClick = (e: React.MouseEvent) => {
    if (role === "guest") {
      e.preventDefault();
      setShowRestrictedModal(true);
    }
  };

  const handleLogin = () => {
    setShowRestrictedModal(false);
    navigate("/login");
  };

  const handleLogout = () => {
    setRole("guest");
    setUserName("");
    navigate("/vegetables");
  };

  const handleRoleSwitch = (newRole: "guest" | "user" | "admin") => {
    setRole(newRole);
    if (newRole === "guest") {
      setUserName("");
      navigate("/vegetables");
    } else if (newRole === "user") {
      setUserName("ผู้ใช้ทั่วไป");
      navigate("/");
    } else {
      setUserName("ผู้ดูแลระบบ");
      navigate("/");
    }
  };

  return (
    <div className="flex h-screen bg-cream-50">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r-2 border-gray-300 flex flex-col shadow-sm">
        {/* Logo */}
        <div className="p-6 border-b-2 border-gray-300">
          <Link to={role === "guest" ? "/vegetables" : "/"} className="flex items-center gap-3">
            <div className="w-20 h-20 bg-pastel-green-700 rounded-xl flex items-center justify-center shadow-md">
              <Leaf className="w-11 h-11 text-white" />
            </div>
            <div>
              <h1 className="text-pastel-green-900">EasyGrow</h1>
              <p className="text-sm text-gray-700 leading-tight mt-1">เรียนรู้ · บันทึก · ปลูก</p>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 ${
                  isActive
                    ? "bg-pastel-green-100 text-pastel-green-800 shadow-md"
                    : "text-earth-700 hover:bg-earth-100"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* User Profile / Login */}
        <div className="p-4 border-t border-earth-200">
          {role === "guest" ? (
            <Link
              to="/login"
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-pastel-green-600 text-white hover:bg-pastel-green-700 transition-all duration-200"
            >
              <User className="w-5 h-5" />
              <span>เข้าสู่ระบบ</span>
            </Link>
          ) : (
            <>
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-earth-50">
                <Avatar className="w-10 h-10 border-2 border-pastel-green-300">
                  <AvatarFallback className="bg-pastel-green-200 text-pastel-green-800">
                    {userName ? userName[0] : "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-earth-900">{userName || "ผู้ใช้"}</p>
                  <div className="flex items-center gap-2 mt-1">
                    {role === "admin" && (
                      <Badge variant="secondary" className="text-xs">ผู้ดูแลระบบ</Badge>
                    )}
                  </div>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-3 mt-2 w-full rounded-2xl text-earth-700 hover:bg-earth-100 transition-all duration-200"
              >
                <LogOut className="w-5 h-5" />
                <span>ออกจากระบบ</span>
              </button>
            </>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <Outlet context={{ onRestrictedClick: handleRestrictedClick }} />
      </main>

      {/* Restricted Feature Modal */}
      <Dialog open={showRestrictedModal} onOpenChange={setShowRestrictedModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>ฟีเจอร์สำหรับสมาชิก</DialogTitle>
            <DialogDescription>
              สมัครสมาชิกเพื่อบันทึกการปลูก ติดตามการดูแล และใช้งานฟังก์ชันทั้งหมด
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setShowRestrictedModal(false)}>
              ภายหลัง
            </Button>
            <Button onClick={handleLogin}>
              สมัครสมาชิก
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}