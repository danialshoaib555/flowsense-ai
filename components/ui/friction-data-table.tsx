"use client";

import React, { useState, useMemo } from "react";
import {
  useReactTable, getCoreRowModel, getFilteredRowModel, getSortedRowModel,
  getFacetedRowModel, getFacetedUniqueValues, flexRender,
  ColumnDef, ColumnFiltersState, SortingState,
} from "@tanstack/react-table";
import { ChevronDown, ChevronUp, Search } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { frictionData, FrictionItem, journeySteps, intentTypes, riskLevels, statusTypes } from "@/data/mock-friction-data";
import { cn } from "@/lib/utils";

const riskBadge = (risk: string) => {
  if (risk === "High") return "bg-red-500/15 text-red-400 border-red-500/20";
  if (risk === "Medium") return "bg-amber-500/15 text-amber-400 border-amber-500/20";
  return "bg-emerald-500/15 text-emerald-400 border-emerald-500/20";
};

const statusBadge = (status: string) => {
  if (status === "Recommended") return "bg-cyan-500/15 text-cyan-400 border-cyan-500/20";
  if (status === "Planned") return "bg-violet-500/15 text-violet-400 border-violet-500/20";
  if (status === "Monitoring") return "bg-amber-500/15 text-amber-400 border-amber-500/20";
  return "bg-white/5 text-white/40 border-white/10";
};

const columns: ColumnDef<FrictionItem>[] = [
  { header: "Issue", accessorKey: "issue", cell: ({ row }) => <span className="font-medium text-white">{row.getValue("issue")}</span> },
  { header: "Journey Step", accessorKey: "journeyStep", cell: ({ row }) => <span className="text-white/60 text-xs">{row.getValue("journeyStep")}</span> },
  { header: "Intent", accessorKey: "intent", cell: ({ row }) => <span className="text-white/60 text-xs">{row.getValue("intent")}</span> },
  {
    header: "Risk",
    accessorKey: "riskLevel",
    cell: ({ row }) => (
      <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium border", riskBadge(row.getValue("riskLevel")))}>
        {row.getValue("riskLevel")}
      </span>
    ),
  },
  { header: "Volume", accessorKey: "volume", cell: ({ row }) => <span className="font-semibold text-white">{row.getValue("volume")}</span> },
  {
    header: "Deflection",
    accessorKey: "deflectionPotential",
    cell: ({ row }) => {
      const v = row.getValue<number>("deflectionPotential");
      return (
        <div className="flex items-center gap-2">
          <div className="w-16 h-1.5 rounded-full bg-white/10">
            <div className="h-full rounded-full" style={{ width: `${v}%`, background: "linear-gradient(90deg, #06b6d4, #8b5cf6)" }} />
          </div>
          <span className="text-xs text-white/60">{v}%</span>
        </div>
      );
    },
  },
  { header: "Recommended Action", accessorKey: "recommendedAction", cell: ({ row }) => <span className="text-white/55 text-xs">{row.getValue("recommendedAction")}</span> },
  {
    header: "Status",
    accessorKey: "status",
    cell: ({ row }) => (
      <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium border", statusBadge(row.getValue("status")))}>
        {row.getValue("status")}
      </span>
    ),
  },
];

export function FrictionDataTable() {
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [sorting, setSorting] = useState<SortingState>([{ id: "volume", desc: true }]);
  const [globalFilter, setGlobalFilter] = useState("");

  const table = useReactTable({
    data: frictionData,
    columns,
    state: { sorting, columnFilters, globalFilter },
    onColumnFiltersChange: setColumnFilters,
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    enableSortingRemoval: false,
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30" />
          <Input className="pl-8 w-44 h-8 text-xs" placeholder="Search issues..." value={globalFilter} onChange={(e) => setGlobalFilter(e.target.value)} />
        </div>
        <Select onValueChange={(v) => table.getColumn("journeyStep")?.setFilterValue(v === "all" ? undefined : v)}>
          <SelectTrigger className="w-40 h-8 text-xs"><SelectValue placeholder="Journey Step" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Steps</SelectItem>
            {journeySteps.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select onValueChange={(v) => table.getColumn("riskLevel")?.setFilterValue(v === "all" ? undefined : v)}>
          <SelectTrigger className="w-32 h-8 text-xs"><SelectValue placeholder="Risk Level" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Risks</SelectItem>
            {riskLevels.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select onValueChange={(v) => table.getColumn("status")?.setFilterValue(v === "all" ? undefined : v)}>
          <SelectTrigger className="w-36 h-8 text-xs"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {statusTypes.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="rounded-xl border border-white/[0.07] overflow-hidden">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id} className="border-b border-white/[0.07] hover:bg-transparent">
                {hg.headers.map((header) => (
                  <TableHead key={header.id} className={cn(header.column.getCanSort() && "cursor-pointer select-none")} onClick={header.column.getToggleSortingHandler()}>
                    <div className="flex items-center gap-1">
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {header.column.getIsSorted() === "asc" ? <ChevronUp className="w-3 h-3" /> : header.column.getIsSorted() === "desc" ? <ChevronDown className="w-3 h-3" /> : null}
                    </div>
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center text-white/30 text-sm">No results matching filters.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <p className="text-xs text-white/20 text-right">Simulated AI Output · Mock Data</p>
    </div>
  );
}
