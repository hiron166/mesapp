import LiveTabs from "./_components/LiveTabs";
import LiveInfoCard from "./_components/LiveInfoCard";
import { SquareArrowLeft } from "lucide-react";
import Link from "next/link";

const dummyLive = {
  id: 1,
  day: "2026/12/01",
  openTime: "18:00",
  startTime: "19:00",
  liveName: "5Estrellas",
  chargePrice: 1000,
  ticketQuota: 8,
  createdAt: new Date(),
  updatedAt: new Date(),
};

export default async function LiveLayout({
  children,
}: {
  children: React.ReactNode;
  params: { liveId: string };
}) {
  return (
    <div className="ml-[84px] mr-[20px] py-4 flex h-screen flex-col overflow-hidden overscroll-none">
      <div className="shrink-0">
        <Link
          href="/lives"
          className="inline-flex items-center gap-2 mb-5 text-xl text-[#333333] hover:text-[#DC143C]/60  duration-300"
        >
          <SquareArrowLeft /> 一覧へ戻る
        </Link>
        <div className="mb-4">
          <LiveInfoCard
            liveInfo={dummyLive}
            performers={[]}
            fellowPerformers={[]}
          />
        </div>
      </div>
      <LiveTabs />
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-none">
        {children}
      </div>
    </div>
  );
}
