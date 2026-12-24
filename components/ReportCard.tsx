/**
 * ============================================================
 * REPORT CARD - FarmaStock
 * ============================================================
 * Card reutilizable para secciones de reportes.
 */
import type { ReactNode } from "react";

interface ReportCardProps {
  icon: ReactNode;
  title: string;
  subtitle: string;
  children: ReactNode;
}

export default function ReportCard({ icon, title, subtitle, children }: ReportCardProps) {
  return (
    <div className="card mb-4">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-9 h-9 rounded-lg bg-marino/5 flex items-center justify-center text-marino">
          {icon}
        </div>
        <div>
          <h3 className="text-sm font-bold text-marino">{title}</h3>
          <p className="text-[10px] text-marino/50">{subtitle}</p>
        </div>
      </div>
      {children}
    </div>
  );
}