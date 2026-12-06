export type ReservationColumns = {
  label: string;
  width: string;
  cellBg: string;
};

export const reservationsColumns: ReservationColumns[] = [
  { label: "No.", width: "w-[4%]", cellBg: "" },
  { label: "購入者", width: "w-[6%]", cellBg: "" },
  { label: "予約日", width: "w-[6%]", cellBg: "" },
  { label: "方法", width: "w-[5%]", cellBg: "" },
  { label: "予約者氏名", width: "w-[10%]", cellBg: "" },
  { label: "人数", width: "w-[4%]", cellBg: "" },
  { label: "S", width: "w-[4%]", cellBg: "" },
  { label: "A", width: "w-[4%]", cellBg: "" },
  { label: "C", width: "w-[4%]", cellBg: "" },
  { label: "D", width: "w-[4%]", cellBg: "bg-[#dde7f5]" },
  { label: "ドリンク", width: "w-[5%]", cellBg: "bg-[#f7d0f7]" },
  { label: "追加P", width: "w-[5%]", cellBg: "bg-[#cfe3b9]" },
  { label: "席場所", width: "w-[6%]", cellBg: "" },
  { label: "備考", width: "w-[29%]", cellBg: "" },
  { label: "受付", width: "w-[4%]", cellBg: "" },
];
