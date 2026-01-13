"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Edit, Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"

export type Gender = {
  i_gender_id: string
  v_gender_name: string
  c_status_indi?: string | null
}

interface ColumnsProps {
  onDelete?: (id: string) => void
}
export const getColumns = ({ onDelete }: ColumnsProps = {}): ColumnDef<Gender>[] => [
  {
    accessorKey: "i_gender_id",
    header: "ID",
    id: "gender_id", // explicitly unique
  },
  {
    accessorKey: "v_gender_name",
    header: "Gender Name",
    id: "gender_name", // explicitly unique
  },
  {
    accessorKey: "c_status_indi",
    header: "Status",
    id: "status", // explicitly unique
    cell: ({ getValue }) => {
      const status = getValue() as string
      const isActive = status === "A"
      return (
        <Badge
          variant={isActive ? "default" : "destructive"}
          className={isActive
            ? "bg-green-100 text-green-800 px-[10px] py-[2px] rounded-md"
            : "bg-red-100 text-red-800 px-[10px] py-[2px] rounded-md text-xs"}
        >
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isActive ? "bg-green-600" : "bg-red-600"}`} />
            <span>{isActive ? "Active" : "Inactive"}</span>
          </div>
        </Badge>
      )
    },
  },
  {
    // Action column — do NOT reuse accessorKey
    id: "actions",
    header: "Action",
    cell: ({ row }) => {
      const gender = row.original
      const router = useRouter()
      return (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0 border-[1px] border-black-500 rounded-md hover:bg-blue-50 hover:text-blue-600"
            onClick={() => router.push(`/admin/genders/updategender/${gender.i_gender_id}`)}
            title="Edit gender"
          >
            <Edit className="h-4 w-4 text-black-500" />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0 border-[1px] border-black-500 rounded-md hover:bg-red-50 hover:text-red-600"
            onClick={() => onDelete?.(gender.i_gender_id)}
            title="Delete gender"
          >
            <Trash2 className="h-4 w-4 text-red-500" />
          </Button>
        </div>
      )
    },
  },
]
