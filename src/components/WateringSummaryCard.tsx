import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Link } from "react-router";
import { Droplets } from "lucide-react";

interface WateringSummaryCardProps {
  pendingCount: number;
}

export function WateringSummaryCard({ pendingCount }: WateringSummaryCardProps) {
  const hasPlants = pendingCount > 0;

  return (
    <Card className="border-2 border-black shadow-md rounded-lg bg-white">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-blue-700">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center border border-gray-300">
            <Droplets className="w-5 h-5 text-blue-700" />
          </div>
          การรดน้ำ
        </CardTitle>
      </CardHeader>
      <CardContent>
        {hasPlants ? (
          <>
            <p className="text-blue-800">{pendingCount}</p>
            <p className="text-sm text-gray-700 mt-1">วันนี้มีพืชที่ต้องรดน้ำ {pendingCount} ต้น</p>
          </>
        ) : (
          <p className="text-gray-700 text-sm">วันนี้ทุกต้นได้รับน้ำเรียบร้อยแล้ว</p>
        )}
      </CardContent>
      <CardFooter>
        <Link to="/watering" className="w-full">
          <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm">
            {hasPlants ? "ไปดูการรดน้ำ" : "ดูการรดน้ำ"}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}