"use client";

import { ReactNode } from "react";

export default function TaskLayout({ children }: { children: ReactNode }) {
  return (
    <div style={{ padding: "24px" }}>
      {children}
    </div>
  );
}