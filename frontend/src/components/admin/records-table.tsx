"use client"

import { useMemo, useState } from "react"
import { ChevronLeft, ChevronRight, Eye, Pencil, Search, Trash2 } from "lucide-react"

import { DetailSheet } from "@/components/admin/detail-sheet"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

export type Column<T> = {
  id: string
  header: string
  cell: (row: T) => React.ReactNode
  sortValue?: (row: T) => string | number
}

const PAGE_SIZES = [5, 10, 25]

export function RecordsTable<T extends { id: string }>({
  rows,
  columns,
  searchText,
  searchPlaceholder,
  searchId,
  filterLabel,
  filterValue,
  filterOptions,
  details,
  onEdit,
  onDelete,
  rowClassName,
  pagination = true,
  initialPageSize = 10,
}: {
  rows: T[]
  columns: Column<T>[]
  searchText: (row: T) => string
  searchPlaceholder: string
  pagination?: boolean
  initialPageSize?: number
  searchId?: string
  filterLabel?: string
  filterValue?: (row: T) => string
  filterOptions?: string[]
  details?: (row: T) => { title: string; fields: { label: string; value: string }[] }
  onEdit?: (row: T) => void
  onDelete?: (row: T) => void
  rowClassName?: (row: T) => string
}) {
  const hasActions = Boolean(details || onEdit || onDelete)
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState("all")
  const [sort, setSort] = useState<{ id: string; direction: "asc" | "desc" } | null>(null)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(initialPageSize)
  const [openId, setOpenId] = useState<string | null>(null)

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    let next = rows.filter((row) => {
      const matchesQuery = !needle || searchText(row).toLowerCase().includes(needle)
      const matchesFilter = !filterValue || filter === "all" || filterValue(row) === filter
      return matchesQuery && matchesFilter
    })
    if (sort) {
      const column = columns.find((item) => item.id === sort.id)
      if (column?.sortValue) {
        next = [...next].sort((a, b) => {
          const left = column.sortValue!(a)
          const right = column.sortValue!(b)
          const order = left < right ? -1 : left > right ? 1 : 0
          return sort.direction === "asc" ? order : -order
        })
      }
    }
    return next
  }, [columns, filter, filterValue, query, rows, searchText, sort])

  const pages = pagination ? Math.max(1, Math.ceil(filtered.length / pageSize)) : 1
  const currentPage = pagination ? Math.min(page, pages) : 1
  const start = pagination && filtered.length > 0 ? (currentPage - 1) * pageSize : 0
  const visible = pagination ? filtered.slice(start, start + pageSize) : filtered
  const rangeStart = filtered.length === 0 ? 0 : pagination ? start + 1 : 1
  const rangeEnd = pagination ? start + visible.length : filtered.length
  const selected = rows.find((row) => row.id === openId)
  const detail = selected && details ? details(selected) : null

  function toggleSort(id: string) {
    setSort((current) => {
      if (current?.id !== id) return { id, direction: "asc" }
      if (current.direction === "asc") return { id, direction: "desc" }
      return null
    })
    setPage(1)
  }

  return (
    <div className="overflow-x-auto rounded-xl border bg-card">
      <div className="flex flex-col gap-3 border-b px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {pagination ? (
            <>
              <span className="text-sm text-muted-foreground">Show</span>
              <Select
                value={String(pageSize)}
                items={PAGE_SIZES.map((size) => ({ value: String(size), label: String(size) }))}
                onValueChange={(value) => {
                  setPageSize(Number(value ?? 10))
                  setPage(1)
                }}
              >
                <SelectTrigger className="h-9 w-20" aria-label="Rows per page">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PAGE_SIZES.map((size) => (
                    <SelectItem key={size} value={String(size)}>
                      {size}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </>
          ) : (
            <span className="text-sm text-muted-foreground">
              {filtered.length} model{filtered.length === 1 ? "" : "s"}
            </span>
          )}
          {filterOptions && filterOptions.length > 0 ? (
            <Select
              value={filter}
              items={[
                { value: "all", label: filterLabel ?? "All" },
                ...filterOptions.map((option) => ({ value: option, label: option })),
              ]}
              onValueChange={(value) => {
                setFilter(value ?? "all")
                setPage(1)
              }}
            >
              <SelectTrigger className="h-9 w-full sm:w-52" aria-label={filterLabel}>
                <SelectValue placeholder={filterLabel} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{filterLabel ?? "All"}</SelectItem>
                {filterOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : null}
        </div>
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            id={searchId}
            placeholder={searchPlaceholder}
            className="h-9 pl-9"
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(1)
            }}
          />
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="border-0 bg-[#1a3a66] hover:bg-[#1a3a66]">
            {columns.map((column) => (
              <TableHead key={column.id} className="h-11 px-4 text-xs font-semibold tracking-wide text-white uppercase">
                {column.sortValue ? (
                  <button type="button" className="uppercase" onClick={() => toggleSort(column.id)}>
                    {column.header}
                    {sort?.id === column.id ? (sort.direction === "asc" ? " ↑" : " ↓") : ""}
                  </button>
                ) : (
                  column.header
                )}
              </TableHead>
            ))}
            {hasActions ? (
              <TableHead className="h-11 px-4 text-right text-xs font-semibold tracking-wide text-white uppercase">
                Action
              </TableHead>
            ) : null}
          </TableRow>
        </TableHeader>
        <TableBody>
          {visible.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length + (hasActions ? 1 : 0)} className="px-4 py-8 text-muted-foreground">
                No matching records.
              </TableCell>
            </TableRow>
          ) : (
            visible.map((row) => (
              <TableRow key={row.id} className={cn("hover:bg-[#f4f7fb]", rowClassName?.(row))}>
                {columns.map((column, index) => (
                  <TableCell
                    key={column.id}
                    className={cn("px-4 py-3.5", index === 0 && "font-medium text-[#1a3a66]")}
                  >
                    {column.cell(row)}
                  </TableCell>
                ))}
                {hasActions ? (
                  <TableCell className="px-4 py-3.5 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      {details ? (
                        <button
                          type="button"
                          aria-label={`View ${row.id}`}
                          className="inline-flex size-8 items-center justify-center rounded-full text-[#1a3a66] hover:bg-[#e7eef8]"
                          onClick={() => setOpenId(row.id)}
                        >
                          <Eye className="size-4" />
                        </button>
                      ) : null}
                      {onEdit ? (
                        <button
                          type="button"
                          aria-label={`Edit ${row.id}`}
                          className="inline-flex size-8 items-center justify-center rounded-full text-[#1a3a66] hover:bg-[#e7eef8]"
                          onClick={() => onEdit(row)}
                        >
                          <Pencil className="size-4" />
                        </button>
                      ) : null}
                      {onDelete ? (
                        <button
                          type="button"
                          aria-label={`Delete ${row.id}`}
                          className="inline-flex size-8 items-center justify-center rounded-full text-[#1a3a66] hover:bg-[#e7eef8]"
                          onClick={() => onDelete(row)}
                        >
                          <Trash2 className="size-4" />
                        </button>
                      ) : null}
                    </div>
                  </TableCell>
                ) : null}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3 text-sm text-muted-foreground">
        <p>
          {rangeStart}-{rangeEnd} of {filtered.length}
        </p>
        {pagination ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous page"
              disabled={currentPage <= 1}
              className="inline-flex size-8 items-center justify-center rounded-lg border bg-card disabled:opacity-40"
              onClick={() => setPage((value) => Math.max(1, value - 1))}
            >
              <ChevronLeft className="size-4" />
            </button>
            <span className="rounded-lg border bg-card px-3 py-1 text-foreground">
              {currentPage} of {pages}
            </span>
            <button
              type="button"
              aria-label="Next page"
              disabled={currentPage >= pages}
              className="inline-flex size-8 items-center justify-center rounded-lg border bg-card disabled:opacity-40"
              onClick={() => setPage((value) => value + 1)}
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        ) : null}
      </div>

      <DetailSheet
        open={Boolean(detail)}
        title={detail?.title ?? "Details"}
        fields={detail?.fields ?? []}
        onOpenChange={(open) => {
          if (!open) setOpenId(null)
        }}
      />
    </div>
  )
}
