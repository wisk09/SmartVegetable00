import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

export function Admin() {
  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Admin Dashboard</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">ยินดีต้อนรับ ผู้ดูแลระบบ — หน้านี้สำหรับจัดการผู้ใช้และข้อมูลระบบ</p>
            <ul className="list-disc ml-6 text-sm">
              <li>ดูรายการผู้ใช้</li>
              <li>จัดการสถานะบัญชี (is_active)</li>
              <li>ดูสถิติทั่วไป</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
