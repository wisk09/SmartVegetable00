import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import { Leaf, Mail, Lock } from "lucide-react";
import { useAuth } from "../utils/AuthContext";

export function Login() {
  const navigate = useNavigate();
  const { setRole, setUserName } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<"user" | "admin">("user");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Call backend to verify credentials
    const apiBase = (import.meta as any).env?.VITE_API_BASE ?? 'http://localhost:4000';
  const payload: any = { role: selectedRole, password };
  if (selectedRole === 'admin') payload.username = email; // when admin selected, the input is username
  else payload.email = email;

    fetch(`${apiBase}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(async (res) => {
        const body = await res.json().catch(() => ({}));
        console.log('Login response', res.status, body);
        if (res.ok && body.ok) {
          if (selectedRole === 'admin') {
            setRole('admin');
            setUserName((body.admin && body.admin.username) || '');
            navigate('/admin');
          } else {
            setRole('user');
            setUserName((body.user && body.user.username) || '');
            navigate('/');
          }
        } else {
          alert(body?.error || 'Login failed');
        }
      })
      .catch((err) => {
        console.error('Login network error', err);
        alert('Network error');
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-pastel-green-50 via-cream-50 to-earth-50">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-pastel-green-400 to-pastel-green-600 rounded-3xl shadow-2xl mb-4">
            <Leaf className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-pastel-green-800 mb-2">ยินดีต้อนรับสู่ EasyGrow</h1>
          <p className="text-earth-600">ผู้ช่วยการปลูกผักอัจฉริยะ 🌱</p>
        </div>

        {/* Login Card */}
        <Card className="border-2 border-earth-200 shadow-2xl rounded-3xl">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-pastel-green-800">เข้าสู่ระบบ</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-earth-700">{selectedRole === 'admin' ? 'ชื่อผู้ใช้' : 'อีเมล'}</Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-earth-500" />
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={selectedRole === 'admin' ? 'admin00' : 'you@example.com'}
                    className="pl-12 h-12 rounded-2xl border-2 border-earth-200 focus:border-pastel-green-400"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-earth-700">รหัสผ่าน</Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-earth-500" />
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="pl-12 h-12 rounded-2xl border-2 border-earth-200 focus:border-pastel-green-400"
                    required
                  />
                </div>
              </div>

              {/* Role Selection for Demo */}
              <div className="space-y-2">
                <Label className="text-earth-700">เข้าสู่ระบบในฐานะ (Demo)</Label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedRole("user")}
                    className={`p-3 rounded-xl border-2 transition-all ${
                      selectedRole === "user"
                        ? "border-blue-500 bg-blue-50 text-blue-700"
                        : "border-earth-200 bg-white text-earth-700 hover:bg-earth-50"
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-xl mb-1">👤</div>
                      <div className="text-sm">ผู้ใช้ทั่วไป</div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedRole("admin")}
                    className={`p-3 rounded-xl border-2 transition-all ${
                      selectedRole === "admin"
                        ? "border-purple-500 bg-purple-50 text-purple-700"
                        : "border-earth-200 bg-white text-earth-700 hover:bg-earth-50"
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-xl mb-1">⚙️</div>
                      <div className="text-sm">ผู้ดูแลระบบ</div>
                    </div>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm text-earth-700 cursor-pointer">
                  <input type="checkbox" className="rounded border-earth-300" />
                  จดจำฉันไว้
                </label>
                <a href="#" className="text-sm text-pastel-green-600 hover:text-pastel-green-700">
                  ลืมรหัสผ่าน?
                </a>
              </div>

              <Button
                type="submit"
                className="w-full bg-pastel-green-500 hover:bg-pastel-green-600 text-white h-12 rounded-2xl shadow-lg"
              >
                เข้าสู่ระบบ
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-earth-600">
                ยังไม่มีบัญชี?{" "}
                <Link to="/register" className="text-pastel-green-600 hover:text-pastel-green-700">
                  สมัครสมาชิกฟรี
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Features */}
        <div className="mt-8 grid grid-cols-3 gap-4">
          <div className="text-center p-4 bg-white border-2 border-earth-200 rounded-2xl shadow-md">
            <p className="text-2xl mb-1">🌱</p>
            <p className="text-xs text-earth-700">ติดตามการปลูก</p>
          </div>
          <div className="text-center p-4 bg-white border-2 border-earth-200 rounded-2xl shadow-md">
            <p className="text-2xl mb-1">📚</p>
            <p className="text-xs text-earth-700">เรียนรู้ทริค</p>
          </div>
          <div className="text-center p-4 bg-white border-2 border-earth-200 rounded-2xl shadow-md">
            <p className="text-2xl mb-1">🎮</p>
            <p className="text-xs text-earth-700">มินิเกม</p>
          </div>
        </div>
      </div>
    </div>
  );
}
