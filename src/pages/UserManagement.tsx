import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { users as initialUsers } from "../utils/mockData";
import { Search, MoreVertical, UserPlus, Shield, User as UserIcon } from "lucide-react";

export function UserManagement() {
  const [users, setUsers] = useState(initialUsers);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const roleColors = {
    Admin: "bg-pastel-green-200 text-pastel-green-800 border-pastel-green-300",
    User: "bg-earth-200 text-earth-800 border-earth-300"
  };

  const handleRoleChange = (userId: string, newRole: "Admin" | "User") => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, role: newRole } : user
    ));
  };

  const handleDelete = (userId: string) => {
    if (confirm("คุณแน่ใจหรือไม่ที่จะลบผู้ใช้นี้?")) {
      setUsers(users.filter(u => u.id !== userId));
    }
  };

  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-pastel-green-800 mb-2">จัดการผู้ใช้งาน 👥</h1>
        <p className="text-earth-600">จัดการบัญชีผู้ใช้และสิทธิ์การเข้าถึง</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="border-2 border-earth-200 shadow-lg rounded-3xl bg-gradient-to-br from-white to-pastel-green-50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-pastel-green-200 rounded-2xl flex items-center justify-center">
                <UserIcon className="w-6 h-6 text-pastel-green-700" />
              </div>
              <div>
                <p className="text-pastel-green-800">{users.length}</p>
                <p className="text-xs text-earth-600">ผู้ใช้ทั้งหมด</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-earth-200 shadow-lg rounded-3xl bg-gradient-to-br from-white to-pastel-green-50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-pastel-green-200 rounded-2xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-pastel-green-700" />
              </div>
              <div>
                <p className="text-pastel-green-800">{users.filter(u => u.role === "Admin").length}</p>
                <p className="text-xs text-earth-600">ผู้ดูแลระบบ</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-earth-200 shadow-lg rounded-3xl bg-gradient-to-br from-white to-earth-50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-earth-200 rounded-2xl flex items-center justify-center">
                <UserIcon className="w-6 h-6 text-earth-700" />
              </div>
              <div>
                <p className="text-earth-800">{users.filter(u => u.role === "User").length}</p>
                <p className="text-xs text-earth-600">ผู้ใช้ทั่วไป</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-earth-200 shadow-lg rounded-3xl bg-gradient-to-br from-white to-cream-50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-cream-200 rounded-2xl flex items-center justify-center">
                <UserPlus className="w-6 h-6 text-cream-700" />
              </div>
              <div>
                <p className="text-cream-800">12</p>
                <p className="text-xs text-earth-600">เดือนนี้</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* User Table */}
      <Card className="border-2 border-earth-200 shadow-lg rounded-3xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-pastel-green-800">ผู้ใช้ทั้งหมด</CardTitle>
            <Button className="bg-pastel-green-500 hover:bg-pastel-green-600 text-white rounded-2xl shadow-lg">
              <UserPlus className="w-4 h-4 mr-2" />
              เพิ่มผู้ใช้
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Search */}
          <div className="mb-6">
            <div className="relative max-w-md">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-earth-500" />
              <Input
                type="text"
                placeholder="ค้นหาผู้ใช้..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 rounded-2xl border-2 border-earth-200"
              />
            </div>
          </div>

          {/* Table */}
          <div className="border-2 border-earth-200 rounded-2xl overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-pastel-green-50">
                  <TableHead>ผู้ใช้</TableHead>
                  <TableHead>อีเมล</TableHead>
                  <TableHead>บทบาท</TableHead>
                  <TableHead>วันที่สมัคร</TableHead>
                  <TableHead>ปลูกแล้ว</TableHead>
                  <TableHead className="text-right">จัดการ</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id} className="hover:bg-cream-50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10 border-2 border-pastel-green-300">
                          <AvatarImage src={user.avatar} alt={user.name} />
                          <AvatarFallback className="bg-pastel-green-200 text-pastel-green-800">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-pastel-green-900">{user.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-earth-700">{user.email}</TableCell>
                    <TableCell>
                      <Select
                        value={user.role}
                        onValueChange={(value) => handleRoleChange(user.id, value as "Admin" | "User")}
                      >
                        <SelectTrigger className={`w-32 rounded-xl border-2 ${roleColors[user.role]}`}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Admin">
                            <div className="flex items-center gap-2">
                              <Shield className="w-4 h-4" />
                              ผู้ดูแลระบบ
                            </div>
                          </SelectItem>
                          <SelectItem value="User">
                            <div className="flex items-center gap-2">
                              <UserIcon className="w-4 h-4" />
                              ผู้ใช้
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell className="text-earth-700">
                      {new Date(user.joinedDate).toLocaleDateString('th-TH')}
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-pastel-green-100 text-pastel-green-800 rounded-full">
                        {user.plantsGrown}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="rounded-xl hover:bg-earth-100"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredUsers.length === 0 && (
            <div className="text-center py-10">
              <p className="text-earth-600">ไม่พบผู้ใช้ที่ตรงกับการค้นหา</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}