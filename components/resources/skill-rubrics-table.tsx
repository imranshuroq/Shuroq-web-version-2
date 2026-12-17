"use client";

import { useMemo } from "react";

import {
  TreeTable,
  type TreeTableColumn,
  type TreeTableRow,
} from "@/components/arc/tree-table/tree-table";

import { rubricRoles } from "./skill-rubrics-content";

type RubricRow = {
  kind: "role" | "competency";
  title: string;
  summary: string;
  level: string;
  weight: number;
  signal: string;
};

export function SkillRubricsTable({ tr }: { tr?: (text: string) => string }) {
  const translate = tr ?? ((value: string) => value);
  const rows = useMemo<TreeTableRow<RubricRow>[]>(
    () =>
      rubricRoles.map((role) => ({
        id: role.id,
        data: {
          kind: "role" as const,
          title: translate(role.title),
          summary: translate(role.summary),
          level: translate(`${role.competencies.length} areas`),
          weight: 100,
          signal: translate("Expand for the competency areas"),
        },
        children: role.competencies.map((competency) => ({
          id: competency.id,
          data: {
            kind: "competency" as const,
            title: translate(competency.name),
            summary: "",
            level: translate(competency.level),
            weight: competency.weight,
            signal: translate(competency.signal),
          },
        })),
      })),
    [translate],
  );

  const columns = useMemo<TreeTableColumn<RubricRow>[]>(
    () => [
      {
        id: "area",
        header: translate("Competency area"),
        shortHeader: translate("Area"),
        width: "minmax(120px, 1.6fr)",
        cell: (data) => <span>{data.title}</span>,
      },
      {
        id: "level",
        header: translate("Expected level"),
        width: "minmax(110px, 0.7fr)",
        // The expected level and the evidence line fold away as the table
        // narrows; the row's detail line carries them instead.
        hideBelow: 860,
        cell: (data) => data.level,
      },
      {
        id: "weight",
        header: translate("Share of role"),
        shortHeader: translate("Share"),
        width: "minmax(68px, 0.5fr)",
        align: "end",
        sortValue: (data) => data.weight,
        cell: (data) => `${data.weight}%`,
      },
      {
        id: "signal",
        header: translate("What good looks like"),
        width: "minmax(180px, 1.4fr)",
        // The note now ends in an ellipsis inside its own column, so it can
        // stay as long as the column has room for it.
        hideBelow: 860,
        // The note is a full sentence, so it ends in an ellipsis at the edge of
        // its column rather than stretching the row wider than the table.
        cell: (data) => <span title={data.signal}>{data.signal}</span>,
      },
    ],
    [translate],
  );

  return (
    <TreeTable
      rows={rows}
      columns={columns}
      label={translate("Role based skill rubrics")}
      defaultExpanded={[]}
      selectable={false}
      // On a phone the level and the evidence fold into this line, so the row
      // says everything the four columns say on a laptop.
      detail={(data) =>
        data.kind === "role" || !data.signal
          ? data.level
          : `${data.level} · ${data.signal}`
      }
    />
  );
}
