export interface Vegetable {
  id: string;
  nameThai: string;
  nameEnglish: string;
  commonName: string;
  scientificName: string;
  image: string;
  harvestTime: string;
  sunlightText: string; // แบบข้อความภาษาไทย
  wateringText: string; // แบบข้อความภาษาไทย
  soilType: string;
  fertilizer: string;
  suitableSpace: string[];
  plantingMethod: {
    seedPropagation: string;
    soilPreparation: string;
    maintenance: string;
    diseaseControl: string;
    harvesting: string;
  };
  tips: string[];
  importantConditions: string[];
  region: string; // ภาคที่เหมาะสม
  season: string; // ฤดูกาลที่แนะนำ
  references?: string[]; // แหล่งอ้างอิง
}

export interface PlantingEntry {
  id: string;
  vegetableId: string;
  vegetableName: string;
  plantedDate: string;
  expectedHarvest: string;
  status: "Planted" | "Growing" | "Ready" | "Harvested";
  location: string;
  notes: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: "User" | "Admin";
  joinedDate: string;
  plantsGrown: number;
}

export const vegetables: Vegetable[] = [
  {
    id: "1",
    nameThai: "ผักบุ้งจีน",
    nameEnglish: "Chinese Water Convolvulus",
    commonName: "ผักบุ้ง",
    scientificName: "Ipomoea aquatica",
    image: "https://images.unsplash.com/photo-1735375941016-9b224f24d051?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3JuaW5nJTIwZ2xvcnklMjB2ZWdldGFibGV8ZW58MXx8fHwxNzY1ODI4Mzg2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    harvestTime: "25-30 วัน",
    sunlightText: "แดดจัด (6-8 ชั่วโมง/วัน) หรือแดดรำไรก็เจริญได้ดี",
    wateringText: "เช้า-เย็น วันละ 2 ครั้ง ชอบน้ำมาก ต้องรักษาความชื้นในดินตลอดเวลา",
    soilType: "ดินร่วน ระบายน้ำดี ผสมปุ๋ยคอก pH 5.5-6.5",
    fertilizer: "ปุ๋ยอินทรีย์ + สูตร 15-15-15 ทุก 10-14 วัน",
    suitableSpace: ["กระถาง", "แปลงดิน", "ปลูกน้ำ", "ระเบียง"],
    plantingMethod: {
      seedPropagation: "ใช้เมล็ดหรือปักชำกิ่ง แช่น้ำ 1-2 วัน ปักลงดิน 2-3 ข้อ หรือเพาะในถาดเพาะก่อนย้ายปลูก",
      soilPreparation: "ดินร่วน + ปุ๋ยคอก 30% + แกลบดำ 10% รักษาความชื้นสม่ำเสมอ หมั่นใส่ปุ๋ยทุก 2 สัปดาห์",
      maintenance: "รดน้ำบ่อย เช้า-เย็น ถ้าปลุกในกระถางให้แช่น้ำครึ่งกระถาง ตัดยอดอ่อนเก็บกินบ่อยเพื่อให้แตกยอดใหม่",
      diseaseControl: "ระวังหนอนใยผัก ใช้สารชีวภัณฑ์ หรือสบู่น้ำมันพืช ทำความสะอาดวัชพืชรอบแปลง",
      harvesting: "เก็บยอดอ่อน 15-20 ซม. ตัดทิ้งส่วนแก่ จะแตกกิ่งใหม่ภายใน 7-10 วัน เก็บได้หลายรอบ",
    },
    tips: [
      "ชอบน้ำมาก ถ้าปลูกในกระถางควรแช่น้ำครึ่งกระถางตลอดเวลา",
      "ตัดยอดอ่อนบ่อยจะช่วยให้แตกกิ่งใหม่เร็ว",
      "สามารถปลูกซ้ำได้หลายรอบ อายุยืน 3-4 เดือน"
    ],
    importantConditions: [
      "เหมาะสมทุกภาค ทุกฤดู แต่เจริญดีในฤดูฝน",
      "ต้องรักษาความชื้นในดินตลอดเวลา",
      "ระวังน้ำท่วมขังนาน อาจทำให้โคนเน่า"
    ],
    region: "ทุกภาค",
    season: "ทุกฤดู (ดีที่สุดในฤดูฝน)",
  },
  {
    id: "2",
    nameThai: "ผักกวางตุ้ง",
    nameEnglish: "Chinese Flowering Cabbage",
    commonName: "ผักกวางตุ้ง",
    scientificName: "Brassica rapa var. parachinensis",
    image: "https://images.unsplash.com/photo-1631715680091-2673c0db3563?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGluZXNlJTIwY2FiYmFnZSUyMGJvayUyMGNob3l8ZW58MXx8fHwxNzY1ODI4Mzg3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    harvestTime: "30-35 วัน",
    sunlightText: "แดดรำไร ควรพรางแสง 30-40% ในช่วงบ่าย",
    wateringText: "วันละ 1 ครั้ง ตอนเช้า รักษาความชื้นปานกลาง ไม่ควรให้แห้งจัด",
    soilType: "ดินร่วนซุย ระบายน้ำดี pH 6.0-6.8 ผสมปุ๋ยคอก",
    fertilizer: "ปุ๋ยอินทรีย์เริ่มต้น แล้วใช้ 15-15-15 ทุก 10 วัน",
    suitableSpace: ["กระถาง", "แปลงดินยก", "ระเบียง"],
    plantingMethod: {
      seedPropagation: "หว่านเมล็ดในถาดเพาะหรือกระถางเล็ก คลุมดินบาง รดน้ำพรมนุ่ม งอกใน 3-5 วัน",
      soilPreparation: "ดินร่วน + ปุ๋ยคอก 20-30% ปรับ pH 6.0-6.8 ขุดหลุมลึก 15 ซม. ระยะห่าง 20x20 ซม.",
      maintenance: "รดน้ำสม่ำเสมอตอนเช้า พรางแสงช่วงบ่ายในฤดูร้อน ใส่ปุ๋ยเคมีสูตรเสมอ 15-15-15 ทุก 7-10 วัน",
      diseaseControl: "ระวังหนอนใยผัก เพลี้ยอ่อน ใช้สารชีวภัณฑ์ หรือพ่นน้ำสบู่ ควรใช้แผ่นกาวดักแมลง",
      harvesting: "เก็บทั้งต้น เมื่ออายุ 30-35 วัน ก่อนออกดอก หรือเก็บใบออกทีละใบ เริ่มจากใบแก่ก่อน",
    },
    tips: [
      "ปลูกในฤดูหนาวหรือฝนจะได้ผลผลิตดี",
      "ควรปลูกในที่มีร่มเงาเล็กน้อย",
      "หมั่นดูแลเรื่องหนอนใยผัก เพราะชอบกินใบอ่อน"
    ],
    importantConditions: [
      "ฤดูแนะนำ: ตุลาคม - กุมภาพันธ์",
      "เหมาะกับภาคเหนือและภาคตะวันออกเฉียงเหนือ",
      "ไม่ชอบอากาศร้อนจัด"
    ],
    region: "ทุกภาค (ดีที่สุดภาคเหนือ)",
    season: "ฤดูหนาว (ต.ค. - ก.พ.)",
  },
  {
    id: "3",
    nameThai: "คะน้า",
    nameEnglish: "Chinese Kale",
    commonName: "คะน้าจีน",
    scientificName: "Brassica oleracea var. alboglabra",
    image: "https://images.unsplash.com/photo-1751560049001-4d0cc7ff407d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGluZXNlJTIwa2FsZSUyMHZlZ2V0YWJsZXxlbnwxfHx8fDE3NjU4MjgzODd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    harvestTime: "40-50 วัน",
    sunlightText: "แดดรำไร ควรพรางแสง 30% ในช่วงบ่าย",
    wateringText: "วันละ 1 ครั้ง ตอนเช้า รักษาความชื้นสม่ำเสมอ",
    soilType: "ดินร่วนซุย pH 6.0-7.0 ผสมปุ๋ยคอกและปูนโดโลไมท์",
    fertilizer: "ปุ๋ยคอก + สูตร 15-15-15 และ 21-0-0 สลับกัน",
    suitableSpace: ["แปลงดินยก", "กระถางใหญ่ (25 ซม. ขึ้นไป)"],
    plantingMethod: {
      seedPropagation: "หว่านเมล็ดในถาดเพาะ ใช้ดินร่อน:ปุ๋ยคอก 1:1 คลุมดินบาง รดน้ำพรมนุ่ม งอก 3-5 วัน",
      soilPreparation: "ดินร่วน + ปุ๋ยคอก 30% + ปูนโดโลไมท์ 1-2 กก./ตร.ม. ไถดินลึก ระยะปลูก 25x30 ซม.",
      maintenance: "รดน้ำสม่ำเสมอ พรางแสงในช่วงแดดจัด ใส่ปุ๋ย 15-15-15 อายุ 15 วัน แล้วสลับ 21-0-0 ทุก 10 วัน",
      diseaseControl: "ระวังหนอนใยผัก หนอนเจาะลำต้น ใช้สารชีวภัณฑ์ BT หรือน้ำสบู่ พ่นทุก 7 วัน",
      harvesting: "เก็บทั้งต้น เมื่อกำลังจะออกช่อดอก หรือตัดยอดอ่อนกิน เหลือโคนจะแตกยอดใหม่",
    },
    tips: [
      "คะน้าชอบอากาศเย็น ปลูกฤดูหนาวจะได้คุณภาพดี",
      "ต้องใส่ปุ๋ยไนโตรเจนสูงให้ใบเขียวสวย",
      "สามารถเก็บยอดอ่อนหลายรอบได้"
    ],
    importantConditions: [
      "ฤดูแนะนำ: ตุลาคม - มีนาคม",
      "ต้องใช้ปุ๋ยค่อนข้างมาก",
      "ระวังหนอนเจาะลำต้น ตรวจสอบบ่อย"
    ],
    region: "ทุกภาค (ดีที่สุดภาคเหนือและอีสาน)",
    season: "ฤดูหนาว (ต.ค. - มี.ค.)",
  },
  {
    id: "4",
    nameThai: "ผักกาดหอม",
    nameEnglish: "Lettuce",
    commonName: "ผักสลัด",
    scientificName: "Lactuca sativa",
    image: "https://images.unsplash.com/photo-1595739431055-6c308d9f5af3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZXR0dWNlJTIwdmVnZXRhYmxlfGVufDF8fHx8MTc2NTgyODM4OHww&ixlib=rb-4.1.0&q=80&w=1080",
    harvestTime: "30-45 วัน",
    sunlightText: "ในที่ร่ม ควรพรางแสง 50-60% หรือใต้ร่มพืชอื่น",
    wateringText: "วันละ 1-2 ครั้ง รักษาความชื้น แต่ไม่ให้น้ำขัง",
    soilType: "ดินร่วนซุย ระบายน้ำดีมาก pH 6.0-7.0",
    fertilizer: "ปุ๋ยอินทรีย์ + สูตร 20-20-20 เจือจาง ทุก 7-10 วัน",
    suitableSpace: ["กระถาง", "ไฮโดรโปนิกส์", "ระเบียง", "ในร่ม"],
    plantingMethod: {
      seedPropagation: "หว่านเมล็ดบนดินร่อน ไม่ต้องคลุมดิน พรมน้ำนุ่ม วางในที่ร่ม งอก 3-7 วัน ย้ายปลูกเมื่ออายุ 10-14 วัน",
      soilPreparation: "ดินร่วน + ปุ๋ยคอก 20% + ไส้เดือน/เกรียงไคร 10% ระยะปลูก 20x20 ซม. ระบายน้ำต้องดีมาก",
      maintenance: "รดน้ำสม่ำเสมอ พรางแสง 50-60% ใส่ปุ๋ยน้ำเจือจาง 20-20-20 ทุกสัปดาห์ หลีกเลี่ยงน้ำโดนใบ",
      diseaseControl: "ระวังโรคใบไหม้ ใบเน่า ทำให้อากาศถ่ายเทดี ไม่รดน้ำโดนใบ หลีกเลี่ยงความชื้นสูงเกินไป",
      harvesting: "เก็บใบนอกทีละใบเมื่ออายุ 25-30 วัน หรือเก็บทั้งหัวเมื่ออายุ 35-45 วัน ควรเก็บตอนเช้าจะสดกรอบ",
    },
    tips: [
      "ผักกาดหอมต้องการอากาศเย็นและร่มเงา",
      "ปลูกในร่มหรือพรางแสงจะได้ใบนุ่ม ไม่ขม",
      "สามารถปลูกไฮโดรโปนิกส์ได้ดีมาก"
    ],
    importantConditions: [
      "ฤดูแนะนำ: พฤศจิกายน - กุมภาพันธ์",
      "ไม่ชอบแดดร้อนจัด จะทำให้ขม",
      "ต้องระบายน้ำดีมาก ไม่ให้น้ำขัง"
    ],
    region: "ทุกภาค (ดีที่สุดในที่เย็น)",
    season: "ฤดูหนาว (พ.ย. - ก.พ.)",
  },
  {
    id: "5",
    nameThai: "ผักโขม",
    nameEnglish: "Amaranth",
    commonName: "ผักโขมแดง",
    scientificName: "Amaranthus spp.",
    image: "https://images.unsplash.com/photo-1685677851494-b1b0cd2c7e7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWFyYW50aCUyMHZlZ2V0YWJsZSUyMGdyZWVufGVufDF8fHx8MTc2NTgyODM4OHww&ixlib=rb-4.1.0&q=80&w=1080",
    harvestTime: "25-35 วัน",
    sunlightText: "แดดจัด (6-8 ชั่วโมง/วัน) หรือแดดรำไรก็ได้",
    wateringText: "วันละ 1 ครั้ง ตอนเช้า ชอบน้ำปานกลาง",
    soilType: "ดินร่วน pH 6.0-7.0 ผสมปุ๋ยคอก",
    fertilizer: "ปุ๋ยคอก + สูตร 21-0-0 หรือ 15-15-15 ทุก 10-14 วัน",
    suitableSpace: ["กระถาง", "แปลงดิน", "ระเบียง"],
    plantingMethod: {
      seedPropagation: "หว่านเมล็ดบนดิน คลุมดินบางๆ พรมน้ำนุ่ม งอก 3-5 วัน ถอนแยกปลูกเมื่ออายุ 7-10 วัน",
      soilPreparation: "ดินร่วน + ปุ๋ยคอก 20% ระยะปลูก 15x20 ซม. ไม่ต้องการดินดีมาก ปลูกง่าย",
      maintenance: "รดน้ำตอนเช้า ให้แดดเต็มที่ ใส่ปุ๋ยไนโตรเจนสูงทุก 2 สัปดาห์ เพื่อใบเขียวสวย",
      diseaseControl: "ระวังเพลี้ยอ่อน หนอนใยผัก พ่นน้ำสบู่หรือสารชีวภัณฑ์ ถอนวัชพืชบ่อย",
      harvesting: "เก็บยอดอ่อน 10-15 ซม. เมื่ออายุ 20-30 วัน ตัดทิ้งส่วนแก่ จะแตกกิ่งใหม่เก็บได้อีก 2-3 รอบ",
    },
    tips: [
      "ผักโขมแดงต้องการแสงแดดเพื่อให้สีแดงสวย",
      "ปลูกง่าย โตเร็ว เหมาะมือใหม่",
      "เก็บยอดอ่อนบ่อยจะแตกกิ่งใหม่เร็ว"
    ],
    importantConditions: [
      "เหมาะทุกภาคทุกฤดู แต่ดีในฤดูฝน",
      "ไม่จำเป็นต้องใช้ดินดีมาก",
      "ถ้าต้องการสีแดงสดใส ต้องให้แดดเต็มที่"
    ],
    region: "ทุกภาค",
    season: "ทุกฤดู",
  },
  {
    id: "6",
    nameThai: "ผักชี",
    nameEnglish: "Coriander",
    commonName: "ผักชีหอม",
    scientificName: "Coriandrum sativum",
    image: "https://images.unsplash.com/photo-1723810315254-e189f1294bff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3JpYW5kZXIlMjBjaWxhbnRybyUyMHZlZ2V0YWJsZXxlbnwxfHx8fDE3NjU4MjgzODh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    harvestTime: "40-50 วัน (ใบ), 90-120 วัน (เมล็ด)",
    sunlightText: "แดดรำไรถึงแดดจัด ควรพรางแสง 30% ในช่วงบ่าย",
    wateringText: "วันละ 1 ครั้ง ตอนเช้า ไม่ชอบน้ำมาก",
    soilType: "ดินร่วนซุย ระบายน้ำดี pH 6.5-7.5",
    fertilizer: "ปุ๋ยอินทรีย์ + สูตร 15-15-15 ทุก 14-21 วัน",
    suitableSpace: ["กระถาง", "แปลงดิน", "ระเบียง"],
    plantingMethod: {
      seedPropagation: "แช่เมล็ดน้ำ 12-24 ชั่วโมง หว่านลงดิน คลุมดิน 0.5-1 ซม. งอก 7-14 วัน ถอนแยกระยะ 10-15 ซม.",
      soilPreparation: "ดินร่วน + ปุ๋ยคอก 20% + ทราย 10% เพิ่มการระบายน้ำ pH 6.5-7.5 ระยะปลูก 10x15 ซม.",
      maintenance: "รดน้ำพอชุ่ม ไม่ให้ขัง ให้แดดรำไร ใส่ปุ๋ยน้อย เพราะถ้าใส่มากจะโตเร็วแต่กลิ่นไม่หอม",
      diseaseControl: "ระวังโรคราน้ำค้าง เพลี้ยอ่อน ปลูกให้อากาศถ่ายเทดี ไม่รดน้ำมากเกินไป",
      harvesting: "เก็บใบเมื่ออายุ 30-40 วัน ตัดใบนอกทีละใบ หรือเก็บทั้งต้นเมื่อต้องการ ราก เก็บเมล็ดเมื่อแก่จัด",
    },
    tips: [
      "ผักชีไม่ชอบน้ำมาก รดพอชุ่มเท่านั้น",
      "ปลูกในช่วงหน้าหนาวจะได้กลิ่นหอมที่สุด",
      "ถ้าอยากได้รากใหญ่ ควรใส่ปุ๋ยฟอสฟอรัสเพิ่ม"
    ],
    importantConditions: [
      "ฤดูแนะนำ: ตุลาคม - มกราคม",
      "ไม่ชอบอากาศร้อนจัดและน้ำมาก",
      "ควรปลูกในที่มีร่มเงาบางส่วน"
    ],
    region: "ทุกภาค (ดีที่สุดในฤดูหนาว)",
    season: "ฤดูหนาว (ต.ค. - ม.ค.)",
  },
  {
    id: "7",
    nameThai: "ต้นหอม",
    nameEnglish: "Spring Onion",
    commonName: "ต้นหอมญี่ปุ่น",
    scientificName: "Allium fistulosum",
    image: "https://images.unsplash.com/photo-1681586745894-a049bcf07499?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcHJpbmclMjBvbmlvbiUyMHNjYWxsaW9ufGVufDF8fHx8MTc2NTgyODM4OXww&ixlib=rb-4.1.0&q=80&w=1080",
    harvestTime: "35-45 วัน",
    sunlightText: "แดดรำไรถึงแดดจัด (6-8 ชั่วโมง/วัน)",
    wateringText: "วันละ 1 ครั้ง ตอนเช้า ชอบน้ำปานกลาง",
    soilType: "ดินร่วน ระบายน้ำดี pH 6.0-7.0",
    fertilizer: "ปุ๋ยคอก + สูตร 15-15-15 และ 21-0-0 สลับกัน",
    suitableSpace: ["กระถาง", "แปลงดิน", "ระเบียง"],
    plantingMethod: {
      seedPropagation: "ใช้เมล็ดหรือหัว หว่านเมล็ดคลุมดิน 0.5 ซม. งอก 7-10 วัน หรือแยกหัวปลูก 3-5 หัว/กอ",
      soilPreparation: "ดินร่วน + ปุ๋ยคอก 20% + แกลบดำ 10% ระยะปลูก 10x15 ซม. ไถดินพรวนลึก 20 ซม.",
      maintenance: "รดน้ำสม่ำเสมอ ใส่ปุ๋ยไนโตรเจนทุก 10-14 วัน เพื่อลำต้นเขียวสวย ถ้าอยากได้ส่วนขาวยาว ต้องยกดินกลบโคน",
      diseaseControl: "ระวังเพลี้ยไฟ เพลี้ยหอม โรคใบไหม้ ใช้สารชีวภัณฑ์ หรือน้ำสบู่พ่นทุก 7 วัน",
      harvesting: "เก็บทั้งต้นเมื่ออายุ 35-45 วัน หรือตัดใบทิ้งรากไว้ จะแตกใบใหม่ เก็บได้ 2-3 รอบ",
    },
    tips: [
      "ถ้าอยากได้ส่วนขาวยาว ต้องยกดินกลบโคน 2-3 ครั้ง",
      "สามารถปลูกซ้ำจากโคนต้นหอมที่เหลือจากครัวได้",
      "ปลูกง่าย โตเร็ว เหมาะมือใหม่"
    ],
    importantConditions: [
      "เหมาะทุกภาคทุกฤดู",
      "ต้องให้ปุ๋ยไนโตรเจนเพียงพอ",
      "ระวังเพลี้ยไฟในช่วงแล้ง"
    ],
    region: "ทุกภาค",
    season: "ทุกฤดู",
  },
  {
    id: "8",
    nameThai: "กุยช่าย",
    nameEnglish: "Garlic Chives",
    commonName: "ใบกุยช่าย",
    scientificName: "Allium tuberosum",
    image: "https://images.unsplash.com/photo-1628998092164-4365d9ed0d29?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXJsaWMlMjBjaGl2ZXMlMjB2ZWdldGFibGV8ZW58MXx8fHwxNzY1ODI4Mzg5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    harvestTime: "60-90 วัน (รอบแรก), ตัดซ้ำได้ทุก 25-30 วัน",
    sunlightText: "แดดรำไรถึงแดดจัด (6-8 ชั่วโมง/วัน)",
    wateringText: "วันละ 1 ครั้ง ตอนเช้า ชอบน้ำปานกลาง",
    soilType: "ดินร่วน ระบายน้ำดี pH 6.0-7.0",
    fertilizer: "ปุ๋ยคอก + สูตร 21-0-0 ทุกครั้งหลังตัด",
    suitableSpace: ["กระถาง", "แปลงดิน", "ระเบียง"],
    plantingMethod: {
      seedPropagation: "ใช้เมล็ดหรือแยกกอ (แนะนำแยกกอ) แยกกอละ 5-10 ต้น ปลูกเป็นกอ งอกเร็ว 7-10 วัน",
      soilPreparation: "ดินร่วน + ปุ๋ยคอก 30% + แกลบดำ 10% ระยะปลูก 20x20 ซม. ไถดินลึก",
      maintenance: "รดน้ำสม่ำเสมอ ใส่ปุ๋ยไนโตรเจนสูงทุกครั้งหลังตัด (21-0-0) เพื่อให้แตกใบใหม่เร็ว ถอนดอกออก",
      diseaseControl: "ระวังเพลี้ยไฟ เพลี้ยอ่อน โรคราแป้ง พ่นสารชีวภัณฑ์ หรือน้ำสบู่ทุก 7-10 วัน",
      harvesting: "ตัดใบเมื่ออายุ 60-90 วัน (ครั้งแรก) ตัดเหลือโคน 3-5 ซม. จะแตกใบใหม่ภายใน 25-30 วัน ตัดได้ตลอดปี",
    },
    tips: [
      "กุยช่ายเป็นพืชอายุยืน ปลูกครั้งเดียวเก็บได้นาน 2-3 ปี",
      "ตัดใบบ่อย ใส่ปุ๋ยทุกครั้งจะได้ผลผลิตต่อเนื่อง",
      "ควรถอนดอกออกเพื่อให้พลังงานไปที่ใบ"
    ],
    importantConditions: [
      "เหมาะทุกภาคทุกฤดู",
      "ต้องตัดและใส่ปุ๋ยสม่ำเสมอ",
      "ปลูกครั้งเดียวเก็บได้นาน"
    ],
    region: "ทุกภาค",
    season: "ทุกฤดู",
  },
  {
    id: "9",
    nameThai: "โหระพา",
    nameEnglish: "Sweet Basil",
    commonName: "โหระพาหอม",
    scientificName: "Ocimum basilicum",
    image: "https://images.unsplash.com/photo-1662422325326-19089df23d98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd2VldCUyMGJhc2lsJTIwaGVyYnxlbnwxfHx8fDE3NjU4MjgzOTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    harvestTime: "30-40 วัน",
    sunlightText: "แดดจัด (6-8 ชั่วโมง/วัน)",
    wateringText: "วันละ 1 ครั้ง ตอนเช้า ชอบน้ำปานกลาง",
    soilType: "ดินร่วน ระบายน้ำดี pH 6.0-7.0",
    fertilizer: "ปุ๋ยอินทรีย์ + สูตร 15-15-15 ทุก 14 วัน",
    suitableSpace: ["กระถาง", "แปลงดิน", "ระเบียง"],
    plantingMethod: {
      seedPropagation: "หว่านเมล็ดบนดิน คลุมดินบาง พรมน้ำนุ่ม งอก 5-7 วัน หรือปักชำกิ่ง แช่น้ำ 3-5 วัน ปักลงดิน",
      soilPreparation: "ดินร่วน + ปุ๋ยคอก 20% + แกลบดำ 10% ระยะปลูก 20x25 ซม. ระบายน้ำต้องดี",
      maintenance: "รดน้ำตอนเช้า ให้แดดเต็มที่ ใส่ปุ๋ยเคมีน้อย เพราะจะทำให้กลิ่นไม่หอม ตัดยอดอ่อนบ่อยให้แตกกิ่ง",
      diseaseControl: "ระวังเพลี้ยอ่อน หนอนใยผัก พ่นน้ำสบู่ หรือสารชีวภัณฑ์ ทำความสะอาดวัชพืชบ่อย",
      harvesting: "เก็บยอดอ่อนและใบเมื่ออายุ 25-30 วัน ตัดทิ้งส่วนแก่ ถอนดอกออก จะแตกกิ่งใหม่ เก็บได้หลายรอบ",
    },
    tips: [
      "ถอนดอกออกทันทีเพื่อให้แตกกิ่งและใบมากขึ้น",
      "ใส่ปุ๋ยเคมีน้อยจะได้กลิ่นหอมที่สุด",
      "สามารถปักชำกิ่งปลูกใหม่ได้ง่าย"
    ],
    importantConditions: [
      "เหมาะทุกภาคทุกฤดู",
      "ต้องให้แดดเต็มที่",
      "ถอนดอกสม่ำเสมอ"
    ],
    region: "ทุกภาค",
    season: "ทุกฤดู",
  },
  {
    id: "10",
    nameThai: "กะเพรา",
    nameEnglish: "Holy Basil",
    commonName: "กะเพราแดง",
    scientificName: "Ocimum tenuiflorum",
    image: "https://images.unsplash.com/photo-1754493930441-2550a605e805?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob2x5JTIwYmFzaWwlMjBoZXJifGVufDF8fHx8MTc2NTgyODM5MHww&ixlib=rb-4.1.0&q=80&w=1080",
    harvestTime: "30-45 วัน",
    sunlightText: "แดดจัด (6-8 ชั่วโมง/วัน)",
    wateringText: "วันละ 1 ครั้ง ตอนเช้า ชอบน้ำน้อยถึงปานกลาง",
    soilType: "ดินร่วน ระบายน้ำดี pH 6.0-7.5",
    fertilizer: "ปุ๋ยอินทรีย์ + สูตร 15-15-15 ทุก 14-21 วัน",
    suitableSpace: ["กระถาง", "แปลงดิน", "ระเบียง"],
    plantingMethod: {
      seedPropagation: "หว่านเมล็ดบนดิน คลุมดินบางๆ งอก 5-10 วัน หรือปักชำกิ่ง แช่น้ำ 5-7 วัน จนงอกราก ปักลงดิน",
      soilPreparation: "ดินร่วน + ปุ๋ยคอก 20% + ทราย 10% เพิ่มการระบายน้ำ ระยะปลูก 25x30 ซม.",
      maintenance: "รดน้ำพอชุ่ม ไม่ให้ขัง ให้แดดเต็มที่ ใส่ปุ๋ยน้อย ตัดยอดอ่อนบ่อย ถอนดอกออกทันที",
      diseaseControl: "ระวังเพลี้ยอ่อน หนอนใยผัก ใช้น้ำสบู่หรือสารชีวภัณฑ์ ระบายน้ำดีเพื่อป้องกันโคนเน่า",
      harvesting: "เก็บยอดอ่อนและใบเมื่ออายุ 30-40 วัน ตัดยอด 10-15 ซม. จะแตกกิ่งใหม่ เก็บได้หลายรอบ 2-3 เดือน",
    },
    tips: [
      "กะเพราชอบแดดร้อนและน้ำน้อย",
      "ใส่ปุ๋ยน้อยจะได้กลิ่นแรงและรสจัด",
      "ต้องถอนดอกออกทันทีเพื่อให้ใบหอม"
    ],
    importantConditions: [
      "เหมาะทุกภาคทุกฤดู แต่ดีในฤดูร้อน",
      "ไม่ชอบน้ำมาก ระบายน้ำต้องดี",
      "ต้องให้แดดเต็มที่เพื่อกลิ่นหอม"
    ],
    region: "ทุกภาค",
    season: "ทุกฤดู (ดีในฤดูร้อน)",
  },
  {
    id: "11",
    nameThai: "แมงลัก",
    nameEnglish: "Hairy Basil",
    commonName: "โหระพาต้นแมงลัก",
    scientificName: "Ocimum citriodorum",
    image: "https://images.unsplash.com/photo-1757111084745-bd8b41811d5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZW1vbiUyMGJhc2lsJTIwaGVyYnxlbnwxfHx8fDE3NjU4MjgzOTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    harvestTime: "30-40 วัน",
    sunlightText: "แดดจัด (6-8 ชั่วโมง/วัน)",
    wateringText: "วันละ 1 ครั้ง ตอนเช้า ชอบน้ำปานกลาง",
    soilType: "ดินร่วน ระบายน้ำดี pH 6.0-7.0",
    fertilizer: "ปุ๋ยอินทรีย์ + สูตร 15-15-15 ทุก 14 วัน",
    suitableSpace: ["กระถาง", "แปลงดิน", "ระเบียง"],
    plantingMethod: {
      seedPropagation: "หว่านเมล็ดบนดิน คลุมดินบาง งอก 5-7 วัน หรือปักชำกิ่ง แช่น้ำ 3-5 วัน ปักลงดิน",
      soilPreparation: "ดินร่วน + ปุ๋ยคอก 20% + แกลบดำ 10% ระยะปลูก 20x25 ซม. ระบายน้ำดี",
      maintenance: "รดน้ำตอนเช้า ให้แดดเต็มที่ ใส่ปุ๋ยเคมีน้อย ตัดยอดอ่อนบ่อย ถอนดอกออก",
      diseaseControl: "ระวังเพลี้ยอ่อน หนอนใยผัก พ่นน้ำสบู่ หรือสารชีวภัณฑ์ ระบายน้ำดีป้องกันโคนเน่า",
      harvesting: "เก็บยอดอ่อนและใบเมื่ออายุ 25-35 วัน ตัดยอด 10-15 ซม. จะแตกกิ่งใหม่เร็ว เก็บได้หลายรอบ",
    },
    tips: [
      "แมงลักมีกลิ่นเลมอนอ่อนๆ",
      "ปลูกและดูแลคล้ายโหระพา",
      "ตัดยอดบ่อยจะแตกกิ่งดก"
    ],
    importantConditions: [
      "เหมาะทุกภาคทุกฤดู",
      "ต้องให้แดดเต็มที่",
      "ถอนดอกออกสม่ำเสมอ"
    ],
    region: "ทุกภาค",
    season: "ทุกฤดู",
  },
  {
    id: "12",
    nameThai: "สะระแหน่",
    nameEnglish: "Mint",
    commonName: "สะระแหน่เผ็ดญี่ปุ่น",
    scientificName: "Mentha cordifolia",
    image: "https://images.unsplash.com/photo-1744659747310-39564f92c25b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW50JTIwaGVyYiUyMGZyZXNofGVufDF8fHx8MTc2NTgyODM5MXww&ixlib=rb-4.1.0&q=80&w=1080",
    harvestTime: "25-30 วัน (ตัดซ้ำได้ทุก 20-25 วัน)",
    sunlightText: "แดดรำไร ควรพรางแสง 30-50% ในช่วงบ่าย",
    wateringText: "วันละ 1-2 ครั้ง ชอบน้ำมาก รักษาความชื้นสม่ำเสมอ",
    soilType: "ดินร่วน ระบายน้ำดี pH 6.0-7.0",
    fertilizer: "ปุ๋ยอินทรีย์ + สูตร 21-0-0 ทุก 14 วัน",
    suitableSpace: ["กระถาง", "แปลงดิน", "ระเบียง", "ในร่ม"],
    plantingMethod: {
      seedPropagation: "ใช้กิ่งปักชำ ตัดกิ่งยาว 10-15 ซม. แช่น้ำ 5-7 วัน งอกราก ปักลงดิน (แนะนำปักชำมากกว่าเมล็ด)",
      soilPreparation: "ดินร่วน + ปุ๋ยคอก 30% + ไส้เดือน 10% ระยะปลูก 20x20 ซม. รักษาความชื้นสูง",
      maintenance: "รดน้ำบ่อย เช้า-เย็น พรางแสงช่วงบ่าย ใส่ปุ๋ยไนโตรเจนทุก 2 สัปดาห์ ตัดยอดบ่อยให้แตกกิ่ง",
      diseaseControl: "ระวังเพลี้ยอ่อน โรคราน้ำค้าง พ่นสารชีวภัณฑ์ ทำให้อากาศถ่ายเทดี ไม่ให้ชื้นเกินไป",
      harvesting: "ตัดยอดอ่อนเมื่ออายุ 25-30 วัน ตัดเหลือโคน 5-7 ซม. จะแตกกิ่งใหม่เร็ว ตัดได้ทุก 20-25 วัน",
    },
    tips: [
      "สะระแหน่ขยายพันธุ์ง่ายมากด้วยการปักชำ",
      "ชอบน้ำและร่มเงา ปลูกในกระถางได้ดี",
      "ต้องตัดยอดบ่อยเพื่อป้องกันลำต้นแข็งและใบแก่"
    ],
    importantConditions: [
      "เหมาะทุกภาคทุกฤดู",
      "ต้องรดน้ำบ่อย ชอบความชื้นสูง",
      "ควรปลูกในที่มีร่มเงาบางส่วน"
    ],
    region: "ทุกภาค",
    season: "ทุกฤดู",
  },
  {
    id: "13",
    nameThai: "ถั่วฝักยาว",
    nameEnglish: "Yardlong Bean",
    commonName: "ถั่วพู",
    scientificName: "Vigna unguiculata subsp. sesquipedalis",
    image: "https://images.unsplash.com/photo-1693667660388-7cccf194fc06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5YXJkbG9uZyUyMGJlYW4lMjB2ZWdldGFibGV8ZW58MXx8fHwxNzY1ODI4MzkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    harvestTime: "40-50 วัน (หลังปลูก), เก็บซ้ำได้ทุก 3-5 วัน",
    sunlightText: "แดดจัด (6-8 ชั่วโมง/วัน)",
    wateringText: "วันละ 1 ครั้ง ตอนเช้า ชอบน้ำปานกลาง ลดน้ำช่วงออกดอก",
    soilType: "ดินร่วน ระบายน้ำดี pH 6.0-6.8",
    fertilizer: "ปุ๋ยคอก + สูตร 15-15-15 ตอนเริ่มต้น แล้วเปลี่ยน 8-24-24 ช่วงออกดอก",
    suitableSpace: ["แปลงดิน", "กระถางใหญ่ + ค้าง", "ระเบียง + ค้าง"],
    plantingMethod: {
      seedPropagation: "แช่เมล็ดน้ำ 4-6 ชั่วโมง หว่านลงดิน ลึก 2-3 ซม. งอก 5-7 วัน ถอนแยกระยะ 30-40 ซม.",
      soilPreparation: "ดินร่วน + ปุ๋ยคอก 20-30% + แกลบดำ ระยะปลูก 30x40 ซม. ทำค้างสูง 1.5-2 เมตร ก่อนปลูก",
      maintenance: "รดน้ำสม่ำเสมอ ใส่ปุ๋ย 15-15-15 อายุ 15 วัน แล้วเปลี่ยน 8-24-24 เมื่อเริ่มออกดอก ลดน้ำเมื่อติดฝัก",
      diseaseControl: "ระวังเพลี้ยอ่อน หนอนเจาะฝัก โรคราแป้ง ใช้สารชีวภัณฑ์ BT พ่นทุก 7-10 วัน ถอนใบแก่ทิ้ง",
      harvesting: "เก็บฝักอ่อนเมื่ออายุ 40-50 วัน ความยาว 30-40 ซม. เก็บบ่อยทุก 3-5 วัน จะกระตุ้นให้ออกดอกต่อเนื่อง",
    },
    tips: [
      "ต้องทำค้างก่อนปลูก เพื่อให้เถาเลื้อย",
      "เก็บฝักบ่อยจะกระตุ้นให้ออกดอกต่อเนื่อง",
      "ช่วงออกดอกต้องลดน้ำเพื่อให้ติดฝักดี"
    ],
    importantConditions: [
      "ฤดูแนะนำ: มีนาคม - พฤษภาคม และ กันยายน - พฤศจิกายน",
      "ต้องทำค้างสูงอย่างน้อย 1.5 เมตร",
      "ต้องให้แดดเต็มที่"
    ],
    region: "ทุกภาค",
    season: "ฤดูร้อนและฤดูฝน (มี.ค.-พ.ค., ก.ย.-พ.ย.)",
  },
  {
    id: "14",
    nameThai: "แตงกวา",
    nameEnglish: "Cucumber",
    commonName: "แตงกวาญี่ปุ่น",
    scientificName: "Cucumis sativus",
    image: "https://images.unsplash.com/photo-1725369865895-0dd4566c8864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWN1bWJlciUyMHZlZ2V0YWJsZSUyMGZyZXNofGVufDF8fHx8MTc2NTgyODM5MXww&ixlib=rb-4.1.0&q=80&w=1080",
    harvestTime: "30-40 วัน (หลังปลูก), เก็บซ้ำได้ทุก 2-3 วัน",
    sunlightText: "แดดจัด (6-8 ชั่วโมง/วัน) ควรพรางแสง 20-30% ในช่วงบ่าย",
    wateringText: "วันละ 1-2 ครั้ง ชอบน้ำมาก รักษาความชื้นสม่ำเสมอ",
    soilType: "ดินร่วน ระบายน้ำดี pH 6.0-7.0 รวยธาตุอาหาร",
    fertilizer: "ปุ๋ยคอก + สูตร 15-15-15 ตอนเริ่มต้น เปลี่ยน 8-24-24 ช่วงออกดอก",
    suitableSpace: ["แปลงดิน + ค้าง", "กระถางใหญ่ + ค้าง", "ระเบียง + ค้าง"],
    plantingMethod: {
      seedPropagation: "แช่เมล็ดน้ำ 6-12 ชั่วโมง หว่านลงดิน ลึก 2 ซม. งอก 3-7 วัน ถอนแยกระยะ 50x50 ซม.",
      soilPreparation: "ดินร่วน + ปุ๋ยคอก 30-40% + แกลบดำ pH 6.0-7.0 ทำค้างสูง 1.5-2 เมตร ระยะปลูก 50x50 ซม.",
      maintenance: "รดน้ำบ่อย เช้า-เย็น รักษาความชื้น ใส่ปุ๋ย 15-15-15 อายุ 10-15 วัน เปลี่ยน 8-24-24 เมื่อออกดอก",
      diseaseControl: "ระวังเพลี้ยไฟ เพลี้ยอ่อน โรคราแป้ง ใช้สารชีวภัณฑ์ ทำความสะอาดใบแก่ อากาศถ่ายเทดี",
      harvesting: "เก็บผลอ่อนเมื่ออายุ 30-40 วัน ความยาว 15-25 ซม. เก็บบ่อยทุก 2-3 วัน จะกระตุ้นให้ออกผลต่อเนื่อง",
    },
    tips: [
      "ต้องทำค้างก่อนปลูก เพื่อให้เถาเลื้อย",
      "ชอบน้ำมาก ต้องรดบ่อยและสม่ำเสมอ",
      "เก็บผลบ่อยจะกระตุ้นให้ออกผลต่อเนื่อง"
    ],
    importantConditions: [
      "ฤดูแนะนำ: มีนาคม - พฤษภาคม และ กันยายน - พฤศจิกายน",
      "ต้องทำค้างสูงอย่างน้อย 1.5 เมตร",
      "ระวังน้ำขังจะทำ���ห้โรคราแป้ง"
    ],
    region: "ทุกภาค",
    season: "ฤดูร้อนและฤดูฝน (มี.ค.-พ.ค., ก.ย.-พ.ย.)",
  },
  {
    id: "15",
    nameThai: "พริกขี้หนู",
    nameEnglish: "Bird's Eye Chili",
    commonName: "พริกขี้หนูสวน",
    scientificName: "Capsicum frutescens",
    image: "https://images.unsplash.com/photo-1667022439729-06a3851d1031?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aGFpJTIwY2hpbGklMjBwZXBwZXJ8ZW58MXx8fHwxNzY1ODI4MzkyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    harvestTime: "60-90 วัน (หลังปลูก), เก็บซ้ำได้ทุก 5-7 วัน",
    sunlightText: "แดดจัด (6-8 ชั่วโมง/วัน)",
    wateringText: "วันละ 1 ครั้ง ตอนเช้า ชอบน้ำน้อยถึงปานกลาง ลดน้ำช่วงออกดอก",
    soilType: "ดินร่วน ระบายน้ำดีมาก pH 6.0-6.8",
    fertilizer: "ปุ๋ยคอก + สูตร 15-15-15 ตอนเริ่มต้น เปลี่ยน 8-24-24 + 15-15-15 ช่วงออกดอก",
    suitableSpace: ["กระถาง (25 ซม. ขึ้นไป)", "แปลงดิน", "ระเบียง"],
    plantingMethod: {
      seedPropagation: "หว่านเมล็ดในถาดเพาะ ดินร่อน:ปุ๋ยคอก 1:1 คลุมดินบาง งอก 7-14 วัน ย้ายปลูกเมื่ออายุ 25-30 วัน",
      soilPreparation: "ดินร่วน + ปุ๋ยคอก 20-30% + แกลบดำ pH 6.0-6.8 ระบายน้ำดีมาก ระยะปลูก 40x40 ซม.",
      maintenance: "รดน้ำพอชุ่ม ใส่ปุ๋ย 15-15-15 อายุ 20 วัน เปลี่ยน 8-24-24 เมื่อออกดอก ลดน้ำเมื่อติดผล",
      diseaseControl: "ระวังเพลี้ยอ่อน เพลี้ยไฟ โรคโคนเน่า ใช้สารชีวภัณฑ์ ระบายน้ำดีมาก หลีกเลี่ยงน้ำขัง",
      harvesting: "เก็บผลเมื่ออายุ 60-90 วัน เปลี่ยนสีจากเขียวเป็นแดง เก็บบ่อยทุก 5-7 วัน จะผลิตต่อเนื่อง 4-6 เดือน",
    },
    tips: [
      "พริกชอบแดดร้อนและน้ำน้อย",
      "ช่วงออกดอกต้องลดน้ำเพื่อให้ติดผลดี",
      "สามารถปลูกในกระถางได้ดี อายุยืน 1-2 ปี"
    ],
    importantConditions: [
      "ฤดูแนะนำ: มีนาคม - พฤษภาคม",
      "ต้องระบายน้ำดีมาก ระวังโคนเน่า",
      "ลดน้ำช่วงออกดอกเพื่อกระตุ้นการติดผล"
    ],
    region: "ทุกภาค",
    season: "ฤดูร้อน (มี.ค.-พ.ค.)",
  },
  {
    id: "16",
    nameThai: "มะเขือเทศเชอรี่ / มะเขือเทศสีดา",
    nameEnglish: "Cherry Tomato / Thai Tomato",
    commonName: "มะเขือเทศราชินี",
    scientificName: "Solanum lycopersicum",
    image: "https://images.unsplash.com/photo-1615840985751-e5f8c88dee8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVycnklMjB0b21hdG8lMjB2ZWdldGFibGV8ZW58MXx8fHwxNzY1ODI4MzkyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    harvestTime: "60-75 วัน (หลังปลูก), เก็บซ้ำได้ทุก 3-5 วัน",
    sunlightText: "แดดจัด (6-8 ชั่วโมง/วัน) ในไทยควรพรางแสง 20-30% ช่วงบ่ายเพื่อป้องกันไหม้",
    wateringText: "วันละ 1 ครั้ง ตอนเช้า รดที่โคนต้น หลีกเลี่ยงโดนใบและผล ลดน้ำเมื่อผลแก่",
    soilType: "ดินร่วนซุย ระบายน้ำดีมาก pH 6.0-6.8 รวยธาตุอาหาร",
    fertilizer: "ปุ๋ยคอก + สูตร 16-16-16 ตอนเริ่มต้น เปลี่ยน 8-24-24 + 15-15-15 ช่วงออกดอก",
    suitableSpace: ["กระถางใหญ่ (30 ซม. ขึ้นไป) + ค้าง", "แปลงดิน + ค้าง", "ระเบียง + ค้าง"],
    plantingMethod: {
      seedPropagation: "**วิธีที่ 1 (ถาดเพาะ):** หว่านเมล็ดในถาดเพาะ ดินร่อน:ปุ๋ยคอก:แกลบดำ (2:1:1) คลุมดิน 0.5 ซม. พรมน้ำนุ่ม วางในที่ร่ม งอก 5-10 วัน ย้ายปลูกเมื่อมี 4-6 ใบแท้ (อายุ 25-35 วัน)\n\n**วิธีที่ 2 (จากผลสด):** บีบเมล็ดจากผลสุกแก่ ล้างน้ำ ตากแห้ง 1-2 วัน แช่น้ำ 6-12 ชั่วโมง หว่านในถาดเพาะหรือกระถางเล็ก วิธีนี้ประหยัดและได้พันธุ์ท้องถิ่น",
      soilPreparation: "**ดินและ pH:** ดินร่วนซุย + ปุ๋ยคอก 30-40% + แกลบดำ 10% + ปูนโดโลไมท์เล็กน้อย ปรับ pH 6.0-6.8 (ใช้ชุดทดสอบ pH หรือกระดาษลิตมัส)\n\n**การเตรียมหลุม:** ขุดหลุมลึก 30 ซม. กว้าง 30 ซม. ระยะห่างระหว่างต้น 50x60 ซม. รองก้นหลุมด้วยปุ๋ยคอกหมัก + ปุ๋ยเคมีสูตรเสมอ 15-15-15 (1-2 ช้อนโต๊ะ/หลุม) คลุกเคล้าดินให้เข้ากัน\n\n**การทำค้าง:** ทำค้างสูง 1.5-2 เมตร ก่อนปลูก เพื่อให้ลำต้นเลื้อย อากาศถ่ายเท และป้องกันโรค",
      maintenance: "**การรดน้ำ:** รดน้ำที่โคนต้นตอนเช้า หลีกเลี่ยงโดนใบและผล ใช้น้ำพอชุ่ม ไม่ให้ขัง ในไทยที่อากาศร้อนจัด ควรพรางแสง 20-30% ช่วงบ่าย เพื่อป้องกันผลไหม้และใบแห้ง ลดน้ำเมื่อผลเริ่มแก่ เพื่อให้ผลหวานและไม่แตก\n\n**การให้ปุ๋ย:**\n- อายุ 15-20 วัน: ใส่ปุ๋ย 16-16-16 (2 ช้อนโต๊ะ/ต้น) โรยรอบโคน\n- ช่วงออกดอกและติดผล: เปลี่ยนเป็น 8-24-24 (ฟอสฟอรัสและโปแตสเซียมสูง) ผสม 15-15-15 สลับกันทุก 10-14 วัน\n- หลังเก็บผลแต่ละรอบ: ใส่ปุ๋ยเคมีเติม เพื่อกระตุ้นการออกดอกรอบใหม่\n\n**การทำค้างและแต่งกิ่ง:** มัดลำต้นกับค้างทุก 20-30 ซม. ตัดกิ่งอ่อนข้างออก (สำหรับพันธุ์ที่โตสูง) เหลือ 1-2 ลำต้นหลัก เพื่อให้พลังงานไปที่ผล ถอนใบแก่ล่างออก เพื่อให้อากาศถ่ายเทดี",
      diseaseControl: "**โรคและศัตรูพืชหลัก:**\n- โรคโคนเน่า/ราดำ: ป้องกันด้วยการระบายน้ำดี ไม่รดน้ำโดนโคน ถอนใบล่างทิ้ง\n- โรคใบไหม้: ถอนใบที่เป็นโรคทิ้ง พ่นสารชีวภัณฑ์ BT หรือ Trichoderma\n- เพลี้ยอ่อน/เพลี้ยไฟ: พ่นน้ำสบู่ (1 ช้อนโต๊ะ/น้ำ 1 ลิตร) หรือสารสกัดสะเดา ทุก 5-7 วัน\n- หนอนเจาะผล: ใช้สารชีวภัณฑ์ BT พ่นทุก 7-10 วัน ติดกับดักแมลงสีเหลือง\n- วัชพืช: ทำความสะอาดบ่อย คลุมดินด้วยฟางหรือแกลบเพื่อรักษาความชื้น\n\n**ข้อแนะนำเพิ่มเติม:** ปลูกในที่อากาศถ่ายเทดี ไม่ชื้นแฉะ หลีกเลี่ยงปลูกในที่เคยปลูกมะเขือเทศหรือพืชตระกูลมะเขือ (Solanaceae) เพื่อป้องกันโรคสะสม",
      harvesting: "**เวลาเก็บเกี่ยว:** เก็บผลเมื่ออายุ 60-75 วัน (นับจากย้ายปลูก) หรือประมาณ 70-90 วัน (นับจากเพาะเมล็ด) เมื่อผลเปลี่ยนสีจากเขียวเป็นแดง/ส้ม/เหลือง (ขึ้นอยู่กับพันธุ์)\n\n**วิธีเก็บ:** เก็บผลบ่อยทุก 3-5 วัน เมื่อสีแดง 70-80% (ถ้าเก็บเต็มที่จะหวานกรอบ แต่ถ้าเก็บแดง 50-60% จะเก็บรักษาได้นานกว่า) ใช้กรรไกรตัดให้เรียบร้อย อย่าดึงขาด\n\n**การกระตุ้นผลผลิต:** เก็บผลบ่อยและสม่ำเสมอ จะกระตุ้นให้ออกดอกและติดผลต่อเนื่อง ต้นเดียวสามารถเก็บได้นาน 3-5 เดือน ถ้าดูแลดี",
    },
    tips: [
      "มะเขือเทศเชอรี่ปลูกง่ายกว่ามะเขือเทศผลใหญ่ เหมาะมือใหม่",
      "รดน้ำที่โคนต้นเท่านั้น อย่าให้โดนใบและผล เพื่อป้องกันโรค",
      "ช่วงออกดอกต้องลดน้ำเพื่อกระตุ้นการติดผล",
      "ในไทยควรพรางแสง 20-30% ช่วงบ่ายเพื่อป้องกันผลไหม้",
      "เก็บผลบ่อยจะกระตุ้นให้ออกดอกต่อเนื่อง",
      "ต้องทำค้างและแต่งกิ่งเพื่อผลผลิตดี",
      "ถ้าใส่ปุ๋ยไนโตรเจนมากเกินไป จะได้ใบเยอะแต่ผลน้อย"
    ],
    importantConditions: [
      "ฤดูแนะนำ: ตุลาคม - มกราคม (ฤดูหนาว) เพราะอากาศเย็นผลจะหวานและไม่แตก",
      "เหมาะภาคเหนือและภาคตะวันออกเฉียงเหนือ (อากาศเย็น)",
      "ต้องระบายน้ำดีมาก ระวังโคนเน่า",
      "ต้องทำค้างสูง 1.5-2 เมตร",
      "ในภาคกลางและใต้ควรพรางแสงช่วงบ่าย",
      "ห้ามปลูกติดกับพืชตระกูลมะเขือ (พริก มะเขือ) เพื่อป้องกันโรคระบาด"
    ],
    region: "ทุกภาค (ดีที่สุดภาคเหนือและอีสาน)",
    season: "ฤดูหนาว (ต.ค.-ม.ค.)",
  },
  {
    id: "17",
    nameThai: "หัวไชเท้าเบบี้",
    nameEnglish: "Baby Daikon Radish",
    commonName: "หัวผักกาด",
    scientificName: "Raphanus sativus",
    image: "https://images.unsplash.com/photo-1762710526515-b5c1f45d69ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYWlrb24lMjByYWRpc2glMjB2ZWdldGFibGV8ZW58MXx8fHwxNzY1ODI4MzkzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    harvestTime: "30-40 วัน",
    sunlightText: "แดดรำไร ควรพรางแสง 30% ในช่วงบ่าย",
    wateringText: "วันละ 1 ครั้ง ตอนเช้า รักษาความชื้นสม่ำเสมอ",
    soilType: "ดินร่วนซุย ลึก ระบายน้ำดี pH 6.0-7.0",
    fertilizer: "ปุ๋ยคอก + สูตร 15-15-15 และ 13-13-21 สลับกัน",
    suitableSpace: ["กระถางลึก (25 ซม. ขึ้นไป)", "แปลงดินยก"],
    plantingMethod: {
      seedPropagation: "หว่านเมล็ดลงดินลึก 1-2 ซม. ระยะห่าง 10-15 ซม. งอก 3-5 วัน ถอนแยกทิ้งต้นอ่อน",
      soilPreparation: "ดินร่วนซุย + ปุ๋ยคอก 20% + ทราย 10% ไถดินลึก 25-30 ซม. เพื่อให้หัวโตได้เต็มที่ pH 6.0-7.0",
      maintenance: "รดน้ำสม่ำเสมอ ไม่ให้แห้งจัด ใส่ปุ๋ย 15-15-15 อายุ 10 วัน แล้วเปลี่ยน 13-13-21 เพื่อหัวโต",
      diseaseControl: "ระวังหนอนเจาะหัว เพลี้ยอ่อน ใช้สารชีวภัณฑ์ BT หรือน้ำสบู่ ถอนวัชพืชบ่อย",
      harvesting: "เก็บหัวเมื่ออายุ 30-40 วัน เส้นผ่านศูนย์กลาง 3-5 ซม. ดึงขึ้นพร้อมโคน ควรเก็บทันที ไม่ควรปล่อยแก่เกินไป",
    },
    tips: [
      "หัวไชเท้าต้องการดินร่วนซุยและลึก",
      "รดน้ำสม่ำเสมอ ถ้าขาดน้ำหัวจะแตกและเป็นเส้นใย",
      "ปลูกในฤดูหนาวจะได้หัวใหญ่และหวาน"
    ],
    importantConditions: [
      "ฤดูแนะนำ: ตุลาคม - กุมภาพันธ์",
      "ต้องใช้ดินลึก ร่วนซุย",
      "รดน้ำสม่ำเสมอ อย่าให้ดินแห้งจัด"
    ],
    region: "ทุกภาค (ดีที่สุดภาคเหนือและอีสาน)",
    season: "ฤดูหนาว (ต.ค.-ก.พ.)",
  },
  {
    id: "18",
    nameThai: "บวบเหลี่ยม",
    nameEnglish: "Angled Luffa",
    commonName: "บวบเหลี่ยมจีน",
    scientificName: "Luffa acutangula",
    image: "https://images.unsplash.com/photo-1518308035501-d0f452d09b53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmdsZWQlMjBsdWZmYSUyMGdvdXJkfGVufDF8fHx8MTc2NTgyODM5M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    harvestTime: "50-60 วัน (หลังปลูก), เก็บซ้ำได้ทุก 2-3 วัน",
    sunlightText: "แดดจัด (6-8 ชั่วโมง/วัน)",
    wateringText: "วันละ 1-2 ครั้ง ชอบน้ำมาก รักษาความชื้นสม่ำเสมอ",
    soilType: "ดินร่วน ระบายน้ำดี pH 6.0-7.0",
    fertilizer: "ปุ๋ยคอก + สูตร 15-15-15 ตอนเริ่มต้น เปลี่ยน 8-24-24 ช่วงออกดอก",
    suitableSpace: ["แปลงดิน + ค้าง", "กระถางใหญ่ + ค้าง"],
    plantingMethod: {
      seedPropagation: "แช่เมล็ดน้ำ 6-12 ชั่วโมง หว่านลงดิน ลึก 2-3 ซม. งอก 5-10 วัน ถอนแยกระยะ 1-1.5 เมตร",
      soilPreparation: "ดินร่วน + ปุ๋ยคอก 30-40% + แกลบดำ ทำค้างสูง 2-2.5 เมตร ระยะปลูก 1x1.5 เมตร",
      maintenance: "รดน้ำบ่อย เช้า-เย็น ใส่ปุ๋ย 15-15-15 อายุ 15 วัน เปลี่ยน 8-24-24 เมื่อออกดอก ลดน้ำเมื่อติดผล",
      diseaseControl: "ระวังเพลี้ยไฟ เพลี้ยอ่อน โรคราแป้ง ใช้สารชีวภัณฑ์ ทำความสะอาดใบแก่ อากาศถ่ายเทดี",
      harvesting: "เก็บผลอ่อนเมื่ออายุ 50-60 วัน ความยาว 20-30 ซม. เก็บบ่อยทุก 2-3 วัน จะกระตุ้นให้ออกผลต่อเนื่อง",
    },
    tips: [
      "ต้องทำค้างสูงก่อนปลูก เพื่อให้เถาเลื้อย",
      "ชอบน้ำมาก ต้องรดบ่อย",
      "เก็บผลบ่อยจะกระตุ้นให้ออกผลต่อเนื่อง"
    ],
    importantConditions: [
      "ฤดูแนะนำ: มีนาคม - พฤษภาคม และ กันยายน - พฤศจิกายน",
      "ต้องทำค้างสูง 2-2.5 เมตร",
      "ต้องให้แดดเต็มที่"
    ],
    region: "ทุกภาค",
    season: "ฤดูร้อนและฤดูฝน (มี.ค.-พ.ค., ก.ย.-พ.ย.)",
  },
  {
    id: "19",
    nameThai: "กระเจี๊ยบเขียว",
    nameEnglish: "Okra",
    commonName: "ผักกระเจี๊ยบ",
    scientificName: "Abelmoschus esculentus",
    image: "https://images.unsplash.com/photo-1654786733145-78fa33b56de0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxva3JhJTIwdmVnZXRhYmxlJTIwZ3JlZW58ZW58MXx8fHwxNzY1ODI4Mzk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    harvestTime: "45-55 วัน (หลังปลูก), เก็บซ้ำได้ทุก 2-3 วัน",
    sunlightText: "แดดจัด (6-8 ชั่วโมง/วัน)",
    wateringText: "วันละ 1 ครั้ง ตอนเช้า ชอบน้ำปานกลาง",
    soilType: "ดินร่วน ระบายน้ำดี pH 6.0-6.8",
    fertilizer: "ปุ๋ยคอก + สูตร 15-15-15 และ 8-24-24 สลับกัน",
    suitableSpace: ["แปลงดิน", "กระถางใหญ่ (30 ซม. ขึ้นไป)"],
    plantingMethod: {
      seedPropagation: "แช่เมล็ดน้ำ 12-24 ชั่วโมง หว่านลงดิน ลึก 2-3 ซม. งอก 7-14 วัน ถอนแยกระยะ 40x50 ซม.",
      soilPreparation: "ดินร่วน + ปุ๋ยคอก 20-30% + แกลบดำ pH 6.0-6.8 ระยะปลูก 40x50 ซม. ไถดินลึก",
      maintenance: "รดน้ำสม่ำเสมอ ใส่ปุ๋ย 15-15-15 อายุ 15 วัน เปลี่ยน 8-24-24 เมื่อออกดอก ทุก 10-14 วัน",
      diseaseControl: "ระวังเพลี้ยอ่อน เพลี้ยไฟ หนอนเจาะฝัก ใช้สารชีวภัณฑ์ BT หรือน้ำสบู่ ถอนใบแก่ล่างทิ้ง",
      harvesting: "เก็บฝักอ่อนเมื่ออายุ 45-55 วัน ความยาว 7-10 ซม. เก็บบ่อยทุก 2-3 วัน จะกระตุ้นให้ออกดอกต่อเนื่อง",
    },
    tips: [
      "กระเจี๊ยบเขียวชอบแดดร้อน โตเร็ว",
      "ต้องเก็บฝักบ่อย ถ้าปล่อยแก่จะไม่ออกดอกใหม่",
      "เก็บฝักตอนอ่อนจะไม่เหนียว นุ่มกรอบ"
    ],
    importantConditions: [
      "ฤดูแนะนำ: มีนาคม - พฤษภาคม",
      "ต้องให้แดดเต็มที่",
      "เก็บฝักบ่อยทุก 2-3 วัน"
    ],
    region: "ทุกภาค",
    season: "ฤดูร้อน (มี.ค.-พ.ค.)",
  },
  {
    id: "20",
    nameThai: "ถั่วงอก",
    nameEnglish: "Bean Sprout",
    commonName: "ถั่วเขียวงอก",
    scientificName: "Phaseolus aureus",
    image: "https://images.unsplash.com/photo-1709675417875-3e34887db4e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFuJTIwc3Byb3V0cyUyMHZlZ2V0YWJsZXxlbnwxfHx8fDE3NjU4MjgzOTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    harvestTime: "4-6 วัน",
    sunlightText: "ในที่มืด (ปกปิดแสงตลอด) เพื่อให้ลำต้นขาวนุ่ม",
    wateringText: "วันละ 2-3 ครั้ง ล้างน้ำให้สะอาด ไม่ให้ขัง",
    soilType: "ไม่ต้องใช้ดิน ปลูกในภาชนะพลาสติก ตะกร้า หรือถาด",
    fertilizer: "ไม่ต้องใส่ปุ๋ย (ใช้สารอาหารสะสมในเมล็ด)",
    suitableSpace: ["ในร่ม", "ตะกร้า", "ถาด", "กระปุก"],
    plantingMethod: {
      seedPropagation: "เลือกถั่วเขียวเม็ดสวย ไม่แตก แช่น้ำ 6-8 ชั่วโมง วางในตะกร้าหรือถาดที่มีรูระบายน้ำ คลุมผ้าชุบน้ำ วางในที่มืด",
      soilPreparation: "ไม่ต้องใช้ดิน ใช้ตะกร้า ถาด หรือกระปุกพลาสติก เจาะรูระบายน้ำ รองด้วยผ้าขาวบาง",
      maintenance: "ล้างน้ำวันละ 2-3 ครั้ง (เช้า-บ่าย-เย็น) ระบายน้ำให้สะอาด คลุมผ้าชุบน้ำ วางในที่มืด อุณหภูมิ 25-30°C",
      diseaseControl: "ระวังเมล็ดเน่า กลิ่นเหม็น ต้องล้างน้ำสะอาด ระบายน้ำดี ใช้ภาชนะสะอาด ถ้าเน่าต้องทิ้งทั้งชุด",
      harvesting: "เก็บเมื่ออายุ 4-6 วัน ความยาว 5-8 ซม. ราก 2-3 ซม. ล้างน้ำสะอาด เก็บในตู้เย็น 2-3 วัน",
    },
    tips: [
      "ต้องล้างน้ำบ่อยและระบายน้ำดี เพื่อป้องกันเน่า",
      "ต้องปิดแสงตลอดเพื่อให้ลำต้นขาวนุ่ม",
      "ใช้เวลาสั้น 4-6 วัน เหมาะมือใหม่"
    ],
    importantConditions: [
      "เหมาะทุกภาคทุกฤดู ปลูกในร่ม",
      "ต้องล้างน้ำบ่อยวันละ 2-3 ครั้ง",
      "ต้องปิดแสงตลอด ไม่ให้โดนแสงแดด"
    ],
    region: "ทุกภาค (ปลูกในร่ม)",
    season: "ทุกฤดู",
  },
];

export const plantingEntries: PlantingEntry[] = [
  {
    id: "1",
    vegetableId: "16",
    vegetableName: "มะเขือเทศเชอรี่",
    plantedDate: "2024-11-15",
    expectedHarvest: "2025-01-25",
    status: "Growing",
    location: "แปลงดิน A",
    notes: "กำลังออกดอกช่อแรก"
  },
  {
    id: "2",
    vegetableId: "4",
    vegetableName: "ผักกาดหอม",
    plantedDate: "2024-12-01",
    expectedHarvest: "2025-01-10",
    status: "Ready",
    location: "กระถาง 1",
    notes: "พร้อมเก็บเกี่ยวแล้ว"
  },
  {
    id: "3",
    vegetableId: "14",
    vegetableName: "แตงกวา",
    plantedDate: "2024-12-05",
    expectedHarvest: "2025-01-15",
    status: "Planted",
    location: "แปลงดิน B",
    notes: "เพิ่งงอก"
  },
  {
    id: "4",
    vegetableId: "1",
    vegetableName: "ผักบุ้งจีน",
    plantedDate: "2024-12-10",
    expectedHarvest: "2025-01-05",
    status: "Growing",
    location: "กระถางแช่น้ำ",
    notes: "โตดีมาก"
  }
];

export const currentUser: User = {
  id: "1",
  name: "ผู้ดูแลระบบ",
  email: "admin@easygrow.com",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwYXZhdGFyJTIwcHJvZmlsZXxlbnwxfHx8fDE3NjQ3NTQyMjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
  role: "Admin",
  joinedDate: "2023-01-15",
  plantsGrown: 47
};

export const users: User[] = [
  currentUser,
  {
    id: "2",
    name: "สมชาย ใจดี",
    email: "somchai@example.com",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwYXZhdGFyJTIwcHJvZmlsZXxlbnwxfHx8fDE3NjQ3NTQyMjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    role: "User",
    joinedDate: "2023-06-20",
    plantsGrown: 23
  },
  {
    id: "3",
    name: "สมหญิง รักดี",
    email: "somying@example.com",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwYXZhdGFyJTIwcHJvZmlsZXxlbnwxfHx8fDE3NjQ3NTQyMjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    role: "User",
    joinedDate: "2023-09-10",
    plantsGrown: 35
  },
  {
    id: "4",
    name: "วิชัย ปลูกผัก",
    email: "wichai@example.com",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwYXZhdGFyJTIwcHJvZmlsZXxlbnwxfHx8fDE3NjQ3NTQyMjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    role: "User",
    joinedDate: "2024-02-05",
    plantsGrown: 12
  }
];
