import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";
import { vegetables as initialVegetables } from "../utils/mockData";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import { Badge } from "../components/ui/badge";

export function ManageVegetables() {
  const [vegetables, setVegetables] = useState(initialVegetables);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredVegetables = vegetables.filter(veg =>
    veg.nameThai.toLowerCase().includes(searchQuery.toLowerCase()) ||
    veg.nameEnglish.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (id: string) => {
    if (confirm("คุณแน่ใจหรือไม่ที่จะลบข้อมูลผักนี้?")) {
      setVegetables(vegetables.filter(v => v.id !== id));
    }
  };

  const difficultyColors = {
    Easy: "bg-pastel-green-200 text-pastel-green-800",
    Medium: "bg-cream-200 text-cream-800",
    Hard: "bg-earth-200 text-earth-800"
  };

  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-pastel-green-800 mb-2">จัดการข้อมูลผัก 🛠️</h1>
        <p className="text-earth-600">เพิ่ม แก้ไข หรือลบข้อมูลผักในระบบ</p>
      </div>

      <Card className="border-2 border-earth-200 shadow-lg rounded-3xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-pastel-green-800">ฐานข้อมูลผัก</CardTitle>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-pastel-green-500 hover:bg-pastel-green-600 text-white rounded-2xl shadow-lg">
                  <Plus className="w-4 h-4 mr-2" />
                  เพิ่มข้อมูลผัก
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl rounded-3xl">
                <DialogHeader>
                  <DialogTitle className="text-pastel-green-800">เพิ่มข้อมูลผักใหม่</DialogTitle>
                </DialogHeader>
                <form className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">ชื่อผัก (ไทย)</Label>
                      <Input id="name" className="rounded-xl border-2" placeholder="เช่น มะเขือเทศ" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="nameEn">ชื่อผัก (อังกฤษ)</Label>
                      <Input id="nameEn" className="rounded-xl border-2" placeholder="e.g., Tomato" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="harvestTime">ระยะเวลาเก็บเกี่ยว</Label>
                      <Input id="harvestTime" className="rounded-xl border-2" placeholder="เช่น 60-80 วัน" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="season">ฤดูกาลแนะนำ</Label>
                      <Input id="season" className="rounded-xl border-2" placeholder="เช่น ฤดูหนาว" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="image">URL รูปภาพ</Label>
                    <Input id="image" className="rounded-xl border-2" placeholder="https://..." />
                  </div>
                  <div className="flex justify-end gap-3 pt-4">
                    <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} className="rounded-2xl border-2">
                      ยกเลิก
                    </Button>
                    <Button type="submit" className="bg-pastel-green-500 hover:bg-pastel-green-600 rounded-2xl">
                      บันทึกข้อมูล
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {/* Search */}
          <div className="mb-6">
            <div className="relative max-w-md">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-earth-500" />
              <Input
                type="text"
                placeholder="ค้นหาผัก..."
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
                  <TableHead>ชื่อผัก (ไทย)</TableHead>
                  <TableHead>ชื่อภาษาอังกฤษ</TableHead>
                  <TableHead>ระยะเวลาเก็บเกี่ยว</TableHead>
                  <TableHead>ฤดูกาล</TableHead>
                  <TableHead className="text-right">จัดการ</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredVegetables.map((vegetable) => (
                  <TableRow key={vegetable.id} className="hover:bg-cream-50">
                    <TableCell className="text-pastel-green-900">{vegetable.nameThai}</TableCell>
                    <TableCell className="text-earth-700">{vegetable.nameEnglish}</TableCell>
                    <TableCell className="text-earth-700">{vegetable.harvestTime}</TableCell>
                    <TableCell className="text-earth-700">{vegetable.season}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="rounded-xl hover:bg-pastel-green-100 text-pastel-green-700"
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(vegetable.id)}
                          className="rounded-xl hover:bg-red-100 text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredVegetables.length === 0 && (
            <div className="text-center py-10">
              <p className="text-earth-600">ไม่พบข้อมูลผักที่ตรงกับการค้นหา</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}