"use client"

import React from "react"
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table"

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
}

export function DataTable<TData, TValue>({ columns, data }: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([])

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    state: { sorting },
  })

  return (
    <div className="rounded-md border w-full h-full">
      <table className="w-full caption-bottom text-sm border-collapse min-w-full">
        <thead>
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id} className="divide-x divide-gray-200 bg-gray-50 border-b">
              {headerGroup.headers.map(header => (
                <th
                  key={header.id}
                  className="sticky top-0 z-30 bg-gray-50 divide-x divide-gray-200 text-foreground h-10 px-2 text-center align-middle font-medium whitespace-nowrap border-b cursor-pointer hover:bg-gray-100"
                  onClick={header.column.getToggleSortingHandler()}
                >
                  {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="divide-y divide-gray-200">
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map(row => (
              <tr
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
                className="divide-x divide-gray-200 hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors"
              >
                {row.getVisibleCells().map(cell => (
                  <td key={cell.id} className="px-4 py-2 align-middle text-center whitespace-nowrap">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="h-24 text-center align-middle">
                No results.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
