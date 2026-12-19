"use client"

import { useCallback, useEffect, useState } from "react"
import axios from "axios"

import {
  createUser,
  deleteUser,
  listRoles,
  listUsers,
  updateUser,
  type RoleRecord,
} from "@/api/axios"
import { FormModal } from "@/components/admin/form-modal"
import { PageHeader } from "@/components/admin/page-header"
import { RecordsTable } from "@/components/admin/records-table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type UserRow = {
  id: string
  fullName: string
  email: string
  roleId: number | null
  roleName: string
}

function requestError(error: unknown) {
  if (axios.isAxiosError(error)) {
    const detail = error.response?.data?.detail
    if (typeof detail === "string" && detail.trim()) return detail
  }
  return "The request failed."
}

export default function UsersPage() {
  const [rows, setRows] = useState<UserRow[] | null>(null)
  const [roles, setRoles] = useState<RoleRecord[]>([])
  const [error, setError] = useState<string | null>(null)
  const [editing, setEditing] = useState<UserRow | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [roleId, setRoleId] = useState("none")
  const [formError, setFormError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const [removing, setRemoving] = useState<UserRow | null>(null)

  const load = useCallback(() => {
    return Promise.all([listUsers(), listRoles()])
      .then(([users, roleList]) => {
        setRows(
          users.data.map((row) => ({
            id: String(row.id),
            fullName: row.fullName,
            email: row.email,
            roleId: row.roleId,
            roleName: row.roleName,
          })),
        )
        setRoles(roleList.data)
        setError(null)
      })
      .catch(() => setError("Could not load users."))
  }, [])

  useEffect(() => {
    const pendingLoad = load()
    return () => {
      void pendingLoad
    }
  }, [load])

  function openCreate() {
    setEditing(null)
    setFullName("")
    setEmail("")
    setPassword("")
    setRoleId("none")
    setFormError(null)
    setFormOpen(true)
  }

  function openEdit(row: UserRow) {
    setEditing(row)
    setFullName(row.fullName)
    setEmail(row.email)
    setPassword("")
    setRoleId(row.roleId ? String(row.roleId) : "none")
    setFormError(null)
    setFormOpen(true)
  }

  async function saveUser() {
    setPending(true)
    setFormError(null)
    const body = {
      fullName: fullName.trim(),
      email: email.trim(),
      password,
      roleId: roleId === "none" ? null : Number(roleId),
    }
    try {
      if (editing) {
        await updateUser(editing.id, password.trim() ? body : { ...body, password: undefined })
      } else {
        await createUser(body)
      }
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
      await deleteUser(removing.id)
      setRemoving(null)
      await load()
    } catch (deleteError) {
      setFormError(requestError(deleteError))
    } finally {
      setPending(false)
    }
  }

  const roleItems = [
    { value: "none", label: "No role" },
    ...roles.map((role) => ({ value: String(role.id), label: role.name })),
  ]

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <PageHeader title="Users" description="Admin users stored in MySQL. Passwords stay in the database." />
        <Button type="button" className="bg-[#1a3a66] text-white hover:bg-[#0d2244]" onClick={openCreate}>
          Add user
        </Button>
      </div>
      {rows === null && !error ? <p className="text-sm text-muted-foreground">Loading users…</p> : null}
      {error ? <p className="text-sm text-muted-foreground">{error}</p> : null}
      {rows ? (
        <RecordsTable
          rows={rows}
          searchPlaceholder="Search name, email, or role"
          searchText={(row) => `${row.fullName} ${row.email} ${row.roleName}`}
          onEdit={openEdit}
          onDelete={setRemoving}
          columns={[
            { id: "name", header: "Full name", cell: (row) => row.fullName, sortValue: (row) => row.fullName },
            { id: "email", header: "Email", cell: (row) => row.email, sortValue: (row) => row.email },
            { id: "role", header: "Role", cell: (row) => row.roleName || "—", sortValue: (row) => row.roleName },
          ]}
        />
      ) : null}

      <FormModal
        open={formOpen}
        title={editing ? "Edit user" : "Add user"}
        description={editing ? "Leave the password blank to keep the current one." : "The password is stored hashed."}
        onOpenChange={setFormOpen}
      >
        <form
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault()
            void saveUser()
          }}
        >
          <div className="flex flex-col gap-2">
            <Label htmlFor="user-name">Full name</Label>
            <Input id="user-name" value={fullName} onChange={(event) => setFullName(event.target.value)} required />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="user-email">Email</Label>
            <Input id="user-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="user-password">Password</Label>
            <Input
              id="user-password"
              type="password"
              value={password}
              autoComplete="new-password"
              required={!editing}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="user-role">Role</Label>
            <Select value={roleId} items={roleItems} onValueChange={(value) => setRoleId(value ?? "none")}>
              <SelectTrigger id="user-role" className="w-full">
                <SelectValue placeholder="No role" />
              </SelectTrigger>
              <SelectContent>
                {roleItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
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
        title="Delete user"
        description={removing ? `Delete ${removing.fullName}? This cannot be undone.` : undefined}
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
