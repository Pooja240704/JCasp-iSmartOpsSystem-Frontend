import { Button } from "@/components/ui/button"
import { ColumnDef } from "@tanstack/react-table"
import React from "react"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { employeesService } from "@/lib/services"

export type Employee = {
  id: number
  imageUniqueId: string
  uniqueId: string
  employeeId: string
  employeeName: string
  gender: string
  employementStatus: string
  employeeStatus?: string
  department: string
  dateOfJoining: string
  role: string
  reportTo: string
  servicingCategory: string
  status: string
  action?: string
}

interface ColumnsProps {
  onDelete?: (employeeId: string) => void;
}

export const getColumns = ({ onDelete }: ColumnsProps = {}): ColumnDef<Employee>[] => [
  {
    accessorKey: "imageUniqueId",
    header: "Image",
    cell: ({ getValue }) => {
      const imageUrl = getValue() as string

      return (
        <div className="flex items-center justify-center">
          {imageUrl && imageUrl.trim() !== '' ? (
            <img
              src={imageUrl}
              alt="Employee photo"
              className="w-10 h-10 rounded-full object-cover "
              onError={(e) => {
                // Fallback to a default avatar if image fails to load
                const target = e.target as HTMLImageElement
                target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjQiIGN5PSIyNCIgcj0iMjQiIGZpbGw9IiNGM0Y0RjYiLz4KPHBhdGggZD0iTTI0IDI0QzI3LjMxMzcgMjQgMzAgMjAuNjEzNyAzMCAxN0MzMCAxMy4zODYgMjcuMzEzNyAxMCAyNCAxMEMyMC42ODYgMTAgMTggMTMuMzg2IDE4IDE3QzE4IDIwLjYxMzcgMjAuNjg2MyAyMyAyNCAyM1oiIGZpbGw9IiM5Q0E0QUYiLz4KPHBhdGggZD0iTTM1IDI5QzM1IDI2LjI0MTQgMzIuNzU4NiAyNCAzMCAyNEgyOEMyNS4yNDE0IDI0IDIzIDI2LjI0MTQgMjMgMjlWMzJIMzVWMjlaIiBmaWxsPSIjOUNBM0FGIi8+Cjwvc3ZnPgo="
              }}
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
              <span className="text-gray-500 text-xs">No Image</span>
            </div>
          )}
        </div>
      )
    },
  },
  {
    accessorKey: "uniqueId",
    header: "Unique ID",
  },
  {
    accessorKey: "employeeId",
    header: "Employee ID",
  },
  {
    accessorKey: "employeeName",
    header: "Employee Name",
  },
  {
    accessorKey: "gender",
    header: "Gender",
  },
  {
    accessorKey: "employementStatus",
    header: "Employement Status",
  },
  {
    accessorKey: "department",
    header: "Department",
  },
  {
    accessorKey: "dateOfJoining",
    header: "Date of Joining",
    enableSorting: false,
    cell: ({ getValue }) => {
      const dateValue = getValue() as string;
      return new Date(dateValue).toLocaleDateString();
    },
  },
  {
    accessorKey: "role",
    header: "Role",
  },
  {
    accessorKey: "reportTo",
    header: "Reports To",
  },
  {
    accessorKey: "servicingCategory",
    header: "Servicing Category",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ getValue }) => {
      const status = getValue() as string
      const isActive = status === "A"

      return (
        <Badge
          variant={isActive ? "default" : "destructive"}
          className={isActive ? "bg-green-100 text-green-800 hover:bg-green-100 px-[10px] py-[2px] rounded-md" : "bg-red-100 text-red-800 hover:bg-red-100 px-[10px] py-[2px] rounded-md text-xs"}
        >
          <div className="flex items-center gap-2">
            <div
              className={`w-2 h-2 rounded-full ${isActive ? "bg-green-600" : "bg-red-600"
                }`}
            ></div>
            <span>{isActive ? "Active" : "Inactive"}</span>
          </div>
        </Badge>
      )
    }
  },
  {
    accessorKey: "action",
    header: "Action",
    cell: ({ row }) => {
      const employee = row.original
      const router = useRouter()

      return (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0 border-[1px] border-black-500 rounded-md hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-900/20"
            onClick={() => {
              router.push(`/admin/employees/updateemployee/${employee.uniqueId}`)
            }}
            title="Edit employee"
          >
            <Edit className="h-4 w-4  text-back-500 font-bold" />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0 border-[1px] border-black-500 rounded-md hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20"
            onClick={() => {
              if (onDelete) {
                onDelete(employee.uniqueId)
              }
            }}
            title="Delete employee"
          >
            <Trash2 className="h-4 w-4 text-red-500 font-bold" />
          </Button>
        </div>
      )
    },
  },
]
