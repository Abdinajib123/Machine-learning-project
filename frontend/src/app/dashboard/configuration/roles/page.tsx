"use client"

import { useCallback, useEffect, useState } from "react"
import axios from "axios"

import { createRole, deleteRole, listRoles, updateRole } from "@/api/axios"
import { FormModal } from "@/components/admin/form-modal"
import { PageHeader } from "@/components/admin/page-header"
import { RecordsTable } from "@/components/admin/records-table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type RoleRow = {
  id: string
  name: string
  description: string
}

function requestError(error: unknown) {
  if (axios.isAxiosError(error)) {
    const detail = error.response?.data?.detail
    if (typeof detail === "string" && detail.trim()) return detail
  }
  return "The request failed."
}

export default function RolesPage() {
  const [rows, setRows] = useState<RoleRow[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [editing, setEditing] = useState<RoleRow | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [formError, setFormError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const [removing, setRemoving] = useState<RoleRow | null>(null)

  const load = useCallback(() => {
    return listRoles()
      .then(({ data }) => {
        setRows(data.map((row) => ({ id: String(row.id), name: row.name, description: row.description })))
        setError(null)
      })
      .catch(() => setError("Could not load roles."))
  }, [])

  useEffect(() => {
    let cancelled = false
    load().catch(() => {
      if (!cancelled) setError("Could not load roles.")
    })
    return () => {
      cancelled = true
    }
  }, [load])

  function openCreate() {
    setEditing(null)
    setName("")
    setDescription("")
    setFormError(null)
    setFormOpen(true)
  }

  function openEdit(row: RoleRow) {
    setEditing(row)
    setName(row.name)
    setDescription(row.description)
    setFormError(null)
    setFormOpen(true)
  }

  async function saveRole() {
    setPending(true)
    setFormError(null)
    try {
      const body = { name: name.trim(), description: description.trim() }
      if (editing) await updateRole(editing.id, body)
      else await createRole(body)
      setFormOpen(false)
      await load()
    } catch (saveError) {
      setFormError(requestError(saveError))
    } finally {
      setPending(false)
    }
  }

  async function confirmDelete() {
    if (!removing) return
    setPending(true)
    setFormError(null)
    try {
      await deleteRole(removing.id)
      setRemoving(null)
      await load()
    } catch (deleteError) {
      setFormError(requestError(deleteError))
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <PageHeader title="Roles" description="Roles stored for this credit risk admin." />
        <Button type="button" className="bg-[#1a3a66] text-white hover:bg-[#0d2244]" onClick={openCreate}>
          Add role
        </Button>
      </div>
      {rows === null && !error ? <p className="text-sm text-muted-foreground">Loading roles…</p> : null}
      {error ? <p className="text-sm text-muted-foreground">{error}</p> : null}
      {rows ? (
        <RecordsTable
          rows={rows}
          searchPlaceholder="Search role name or description"
          searchText={(row) => `${row.name} ${row.description}`}
          onEdit={openEdit}
          onDelete={setRemoving}
          columns={[
            { id: "name", header: "Role name", cell: (row) => row.name, sortValue: (row) => row.name },
            {
              id: "description",
              header: "Description",
              cell: (row) => row.description,
              sortValue: (row) => row.description,
            },
          ]}
        />
      ) : null}

      <FormModal
        open={formOpen}
        title={editing ? "Edit role" : "Add role"}
        description="Role name and description are saved in MySQL."
        onOpenChange={setFormOpen}
      >
        <form
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault()
            void saveRole()
          }}
        >
          <div className="flex flex-col gap-2">
            <Label htmlFor="role-name">Role name</Label>
            <Input id="role-name" value={name} onChange={(event) => setName(event.target.value)} required />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="role-description">Description</Label>
            <Input
              id="role-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </div>
          {formError ? <p className="text-sm text-destructive">{formError}</p> : null}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setFormOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" className="bg-[#1a3a66] text-white hover:bg-[#0d2244]" disabled={pending}>
              {pending ? "Saving…" : "Save"}
            </Button>
          </div>
        </form>
      </FormModal>

      <FormModal
        open={removing !== null}
        title="Delete role"
        description={removing ? `Delete ${removing.name}? This cannot be undone.` : undefined}
        onOpenChange={(open) => {
          if (!open) setRemoving(null)
        }}
      >
        {formError ? <p className="text-sm text-destructive">{formError}</p> : null}
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={() => setRemoving(null)}>
            Cancel
          </Button>
          <Button type="button" variant="destructive" disabled={pending} onClick={() => void confirmDelete()}>
            {pending ? "Deleting…" : "Delete"}
          </Button>
        </div>
      </FormModal>
    </div>
  )
}
