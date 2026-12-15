"use client";
import { DIST, SPEED, STEER } from "@/lib/fis";
import { useFis } from "@/lib/useFis";
import { MembershipChart } from "./MembershipChart";

export function FuzzifierPanel() {
  const { d, v, r } = useFis();
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <div className="rounded-md border border-line bg-surface p-5">
        <MembershipChart v={DIST} value={d} mus={r.muD} ticks={[0, 10, 20, 30, 40, 50]} />
      </div>
      <div className="rounded-md border border-line bg-surface p-5">
        <MembershipChart v={SPEED} value={v} mus={r.muV} ticks={[0, 30, 60, 90, 120]} />
      </div>
      <div className="rounded-md border border-line bg-surface p-5">
        <MembershipChart v={STEER} ticks={[0, 10, 20, 30, 40]} />
      </div>
    </div>
  );
}
