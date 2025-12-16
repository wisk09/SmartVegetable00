import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Badge } from "../components/ui/badge";
import { plantingEntries as initialEntries, vegetables } from "../utils/mockData";
import { Plus, Calendar, MapPin, FileText, Sprout } from "lucide-react";

export function PlantingLog() {
  const [entries, setEntries] = useState(initialEntries);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const statusColors = {
    Planted: "bg-cream-200 text-cream-800 border-cream-300",
    Growing: "bg-earth-200 text-earth-800 border-earth-300",
    Ready: "bg-pastel-green-200 text-pastel-green-800 border-pastel-green-300",
    Harvested: "bg-earth-300 text-earth-900 border-earth-400"
  };

  const groupedByStatus = {
    Planted: entries.filter(e => e.status === "Planted"),
    Growing: entries.filter(e => e.status === "Growing"),
    Ready: entries.filter(e => e.status === "Ready"),
    Harvested: entries.filter(e => e.status === "Harvested")
  };

  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-pastel-green-800 mb-2">บันทึกการปลูกพืช</h1>
          <p className="text-earth-600">บันทึกและติดตามสถานะการปลูกพืชของคุณ</p>
          <p className="text-sm text-gray-600 mt-2 italic">
            💡 หมายเหตุ: สถานะพืชผู้ใช้ปรับเอง ระบบไม่คำนวณระยะอัตโนมัติ
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-pastel-green-500 hover:bg-pastel-green-600 text-white rounded-2xl shadow-lg">
              <Plus className="w-4 h-4 mr-2" />
              เพิ่มบันทึกใหม่
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg rounded-3xl">
            <DialogHeader>
              <DialogTitle className="text-pastel-green-800">เพิ่มบันทึกการปลูกใหม่</DialogTitle>
            </DialogHeader>
            <form className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="vegetable">ชนิดพืชผัก</Label>
                <Select>
                  <SelectTrigger className="rounded-xl border-2">
                    <SelectValue placeholder="เลือกพืชผัก" />
                  </SelectTrigger>
                  <SelectContent>
                    {vegetables.map(veg => (
                      <SelectItem key={veg.id} value={veg.id}>{veg.nameThai}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="plantedDate">วันที่ปลูก</Label>
                  <Input id="plantedDate" type="date" className="rounded-xl border-2" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">ตำแหน่งที่ปลูก</Label>
                  <Input id="location" className="rounded-xl border-2" placeholder="เช่น แปลง A" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">บันทึกเพิ่มเติม</Label>
                <Textarea id="notes" className="rounded-xl border-2" rows={3} placeholder="หมายเหตุพิเศษ..." />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} className="rounded-2xl border-2">
                  ยกเลิก
                </Button>
                <Button type="submit" className="bg-pastel-green-500 hover:bg-pastel-green-600 rounded-2xl">
                  เพิ่มบันทึก
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Timeline View */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
        {Object.entries(groupedByStatus).map(([status, statusEntries]) => {
          const statusLabels = {
            Planted: "เพิ่งปลูก",
            Growing: "กำลังเติบโต",
            Ready: "พร้อมเก็บเกี่ยว",
            Harvested: "เก็บเกี่ยวแล้ว"
          };
          
          return (
            <Card key={status} className="border-2 border-earth-200 shadow-lg rounded-3xl">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center justify-between">
                  <span className="text-pastel-green-800">{statusLabels[status as keyof typeof statusLabels]}</span>
                  <Badge className={`rounded-full px-3 py-1 border-2 ${statusColors[status as keyof typeof statusColors]}`}>
                    {statusEntries.length}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {statusEntries.length === 0 ? (
                  <p className="text-sm text-earth-500 text-center py-8">ไม่มีรายการ</p>
                ) : (
                  statusEntries.map((entry) => {
                    const vegetable = vegetables.find(v => v.id === entry.vegetableId);
                    
                    return (
                      <Card key={entry.id} className="border-2 border-earth-200 rounded-2xl hover:shadow-md transition-all">
                        <CardContent className="p-4 space-y-3">
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-pastel-green-100 rounded-xl flex items-center justify-center">
                                <Sprout className="w-5 h-5 text-pastel-green-600" />
                              </div>
                              <div>
                                <h4 className="text-pastel-green-900">{entry.vegetableName}</h4>
                                {vegetable && (
                                  <p className="text-xs text-earth-600">{vegetable.harvestTime}</p>
                                )}
                              </div>
                            </div>
                          </div>
                          
                          <div className="space-y-2 text-xs text-earth-600">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-3 h-3" />
                              <span>ปลูก: {new Date(entry.plantedDate).toLocaleDateString('th-TH')}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-3 h-3" />
                              <span>คาดว่าเก็บได้: {new Date(entry.expectedHarvest).toLocaleDateString('th-TH')}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="w-3 h-3" />
                              <span>{entry.location}</span>
                            </div>
                            {entry.notes && (
                              <div className="flex items-start gap-2 pt-2 border-t border-earth-200">
                                <FileText className="w-3 h-3 mt-0.5" />
                                <span className="flex-1">{entry.notes}</span>
                              </div>
                            )}
                          </div>

                          <div className="flex gap-2 pt-2">
                            <Select defaultValue={entry.status}>
                              <SelectTrigger className="h-8 text-xs rounded-xl border-2">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Planted">เพิ่งปลูก</SelectItem>
                                <SelectItem value="Growing">กำลังเติบโต</SelectItem>
                                <SelectItem value="Ready">พร้อมเก็บเกี่ยว</SelectItem>
                                <SelectItem value="Harvested">เก็บเกี่ยวแล้ว</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Summary Stats */}
      <Card className="border-2 border-earth-200 shadow-lg rounded-3xl mt-8">
        <CardHeader>
          <CardTitle className="text-pastel-green-800">สรุปการปลูก</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-cream-50 rounded-2xl">
              <p className="text-pastel-green-800">{entries.length}</p>
              <p className="text-sm text-earth-600 mt-1">รายการทั้งหมด</p>
            </div>
            <div className="text-center p-4 bg-cream-50 rounded-2xl">
              <p className="text-pastel-green-800">{groupedByStatus.Growing.length}</p>
              <p className="text-sm text-earth-600 mt-1">กำลังเติบโต</p>
            </div>
            <div className="text-center p-4 bg-pastel-green-50 rounded-2xl">
              <p className="text-pastel-green-800">{groupedByStatus.Ready.length}</p>
              <p className="text-sm text-earth-600 mt-1">พร้อมเก็บเกี่ยว</p>
            </div>
            <div className="text-center p-4 bg-earth-50 rounded-2xl">
              <p className="text-earth-800">{groupedByStatus.Harvested.length}</p>
              <p className="text-sm text-earth-600 mt-1">เก็บเกี่ยวแล้ว</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}