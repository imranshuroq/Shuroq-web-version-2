import type { Metadata } from "next";

import RiseBody from "./rise-body";

export const metadata: Metadata = {
  title: "Rise · Market Mind · Shuroq",
  description:
    "Rise is Market Mind, an autonomous AI marketing workspace: a fleet of specialist agents researches the market, writes the strategy, produces every channel, and queues the work for human approval.",
};

export default function Page() {
  return <RiseBody />;
}
