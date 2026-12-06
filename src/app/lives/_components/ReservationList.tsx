import { LiveInfoRelations } from "@/app/_types/LiveInfoRelations";
import Link from "next/link";

type ReservationListProps = {
  liveInfos: LiveInfoRelations[];
  isLoading: boolean;
};

export const ReservationList = ({
  liveInfos,
  isLoading,
}: ReservationListProps) => {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[300px]">
        <p className="text-gray-500 text-lg">読み込み中...</p>
      </div>
    );
  }

  if (liveInfos.length === 0) {
    return (
      <div className="flex justify-center items-center h-[300px]">
        <p className="text-gray-500 text-lg">ライブ情報がありません。</p>
      </div>
    );
  }

  return (
    <table className="w-full">
      <thead className="sticky top-0">
        <tr className="grid grid-cols-[30%_20%_50%] bg-[#01B285] text-white">
          <th className="p-2 border-b text-center">日付</th>
          <th className="p-2 border-b text-center">開場時間</th>
          <th className="p-2 border-b text-center">ライブ名</th>
        </tr>
      </thead>
      <tbody>
        {liveInfos.map((liveInfo) => (
          <Link key={liveInfo.id} href={`/lives/${liveInfo.id}/reservations`}>
            <tr
              key={liveInfo.id}
              className="grid grid-cols-[30%_20%_50%] hover:bg-[#e64f64]/30 transition-colors duration-300 cursor-pointer"
            >
              <td className="p-2 border-b text-center">{liveInfo.day}</td>
              <td className="p-2 border-b text-center">{liveInfo.openTime}</td>
              <td className="p-2 border-b text-center">{liveInfo.liveName}</td>
            </tr>
          </Link>
        ))}
      </tbody>
    </table>
  );
};
