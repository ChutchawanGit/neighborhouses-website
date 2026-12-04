"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Check, Minus, X } from "lucide-react";

type CellValue = "yes" | "partly" | "no";

interface ComparisonRow {
  criteria: string;
  diy: CellValue;
  electrician: CellValue;
  neighborHouses: CellValue;
}

const rows: ComparisonRow[] = [
  {
    criteria: "วางผังระบบร่วมกับสถาปนิกและแบบไฟฟ้า",
    diy: "no",
    electrician: "partly",
    neighborHouses: "yes",
  },
  {
    criteria: "ระบบทำงานปกติแม้ไม่มีอินเทอร์เน็ต (Local Control)",
    diy: "partly",
    electrician: "no",
    neighborHouses: "yes",
  },
  {
    criteria: "รวมไฟ แอร์ ม่าน กล้อง ทุกแบรนด์ไว้ในแอปเดียว",
    diy: "partly",
    electrician: "no",
    neighborHouses: "yes",
  },
  {
    criteria: "เดินท่อร้อยสายซ่อนเรียบร้อยตามมาตรฐาน วสท.",
    diy: "no",
    electrician: "yes",
    neighborHouses: "yes",
  },
  {
    criteria: "รองรับมาตรฐานเปิด KNX, Matter และ Apple HomeKit",
    diy: "partly",
    electrician: "no",
    neighborHouses: "yes",
  },
  {
    criteria: "ไม่มีค่าบริการ Cloud หรือ Subscription รายเดือน",
    diy: "partly",
    electrician: "yes",
    neighborHouses: "yes",
  },
  {
    criteria: "รับประกันอุปกรณ์ศูนย์ไทยและดูแล On-Site สูงสุด 5 ปี",
    diy: "no",
    electrician: "partly",
    neighborHouses: "yes",
  },
];

function StatusBadge({ value, highlight }: { value: CellValue; highlight?: boolean }) {
  if (value === "yes") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
          highlight ? "text-[#E5E3BC]" : "text-[#FDFCF7]/90"
        }`}
      >
        <span
          className={`w-5 h-5 rounded-full flex items-center justify-center ${
            highlight ? "bg-[#E5E3BC] text-[#162A2B]" : "bg-white/15 text-[#FDFCF7]"
          }`}
        >
          <Check className="w-3 h-3 stroke-[2.5]" />
        </span>
        <span>มี</span>
      </span>
    );
  }
  if (value === "partly") {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs text-[#FDFCF7]/65">
        <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center">
          <Minus className="w-3 h-3" />
        </span>
        <span>บางส่วน</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-[#FDFCF7]/45">
      <span className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center">
        <X className="w-3 h-3" />
      </span>
      <span>ไม่มี</span>
    </span>
  );
}

export function ComparisonSection() {
  return (
    <section className="bg-[#162A2B] text-[#FDFCF7] py-16 md:py-24">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E5E3BC] mb-4">
            TRANSPARENT COMPARISON
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.18] mb-4">
            เปรียบเทียบให้เห็นความต่างอย่างตรงไปตรงมา
            <span className="block mt-1 font-serif italic font-normal text-[#E5E3BC]">
              ก่อนตัดสินใจลงทุนกับบ้านของคุณ
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#FDFCF7]/75 max-w-xl mx-auto">
            เปรียบเทียบจุดเด่นและข้อจำกัดของแต่ละแนวทาง เพื่อช่วยคุณเลือกวิธีที่เหมาะกับโครงสร้างบ้านและงบประมาณมากที่สุด
          </p>
        </div>

        {/* Comparison Table */}
        <div className="max-w-4xl mx-auto overflow-x-auto rounded-3xl border border-white/15 bg-[#1E3738]/60">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-white/15">
                <th className="py-5 px-6 text-xs font-semibold uppercase tracking-wider text-[#FDFCF7]/70 w-[44%]">
                  เกณฑ์การพิจารณา
                </th>
                <th className="py-5 px-4 text-xs font-semibold text-[#FDFCF7]/75 text-center">
                  ซื้อติดเอง (DIY)
                </th>
                <th className="py-5 px-4 text-xs font-semibold text-[#FDFCF7]/75 text-center">
                  ช่างไฟทั่วไป
                </th>
                <th className="py-5 px-5 text-xs font-semibold text-[#E5E3BC] text-center bg-white/10">
                  Neighbor Houses
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr
                  key={idx}
                  className="border-b border-white/10 last:border-b-0 hover:bg-white/[0.03] transition-colors"
                >
                  <td className="py-4 px-6 text-sm text-[#FDFCF7]/90 font-normal">
                    {row.criteria}
                  </td>
                  <td className="py-4 px-4 text-center">
                    <div className="flex justify-center">
                      <StatusBadge value={row.diy} />
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <div className="flex justify-center">
                      <StatusBadge value={row.electrician} />
                    </div>
                  </td>
                  <td className="py-4 px-5 text-center bg-white/10">
                    <div className="flex justify-center">
                      <StatusBadge value={row.neighborHouses} highlight />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="max-w-4xl mx-auto mt-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FDFCF7]/60">
          <p>* อ้างอิงจากรูปแบบการติดตั้งและมาตรฐานทั่วไปในตลาด สามารถปรับขอบเขตงานตามโครงสร้างบ้านจริงได้</p>
          <Button
            asChild
            variant="outline"
            className="rounded-full bg-transparent border-white/25 text-[#FDFCF7] hover:bg-white/10 hover:text-[#FDFCF7] px-6 py-4 h-auto text-xs font-semibold shrink-0"
          >
            <Link href="/packages/compare">เปรียบเทียบแพ็คเกจโดยละเอียด</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export default ComparisonSection;
