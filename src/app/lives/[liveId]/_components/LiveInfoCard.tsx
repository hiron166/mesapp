"use client";

import type { LiveInfo, Performer, FellowPerformer } from "@prisma/client";
import { CalendarDays, ChevronDown, Clock, Ticket, Users } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type LiveInfoCardProps = {
  liveInfo: LiveInfo;
  performers: Performer[];
  fellowPerformers: FellowPerformer[];
};

export default function LiveInfoCard(props: LiveInfoCardProps) {
  const [isOpen, setIsOpen] = useState(true);
  const dayOfWeek = new Date(props.liveInfo.day).toLocaleDateString("ja-JP", {
    weekday: "short",
  });
  return (
    <section className="rounded-2xl border border-[#01B285] bg-white p-4">
      <div className="flex align-center gap-1">
        <h1 className="text-2xl font-bold">{props.liveInfo.liveName}</h1>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "閉じる" : "開く"}
          className="text-sm text-[#01B285] hover:text-[#01B285]/60 transition-colors duration-300"
        >
          <ChevronDown
            className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
          />
        </button>
      </div>
      {isOpen && (
        <div className="grid grid-cols-3 gap-x-6 gap-y-2">
          <p className="flex items-center gap-2">
            <CalendarDays size={18} />
            {props.liveInfo.day}（{dayOfWeek}）
          </p>
          <p className="flex items-center gap-2">
            <Clock size={18} />
            開場 {props.liveInfo.openTime} / 開演 {props.liveInfo.startTime}
          </p>
          <p className="flex items-center gap-2">
            <Image
              src="/images/icons/performers.svg"
              alt="出演者"
              width={20}
              height={20}
            />
            出演者
          </p>

          <p className="flex items-center gap-2">
            <Ticket size={18} />
            チャージ：{props.liveInfo.chargePrice.toLocaleString("ja-JP")}円
          </p>
          <p className="flex items-center gap-2">
            <Users size={18} />
            チケットノルマ数：{props.liveInfo.ticketQuota}名
          </p>
          <p className="flex items-center gap-2">
            <Image
              src="/images/icons/fellowPerformers.svg"
              alt="共演者"
              width={20}
              height={20}
            />
            共演者
          </p>
        </div>
      )}
    </section>
  );
}
