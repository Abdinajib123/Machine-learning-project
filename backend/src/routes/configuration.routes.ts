import { Router } from "express"

import {
  createRole,
  deleteRole,
  listRoles,
  updateRole,
} from "../controllers/role.controller"
import {
  createUser,
  deleteUser,
  listUsers,
  updateUser,
} from "../controllers/user.controller"

export const configurationRouter = Router()

configurationRouter.get("/roles", listRoles)
configurationRouter.post("/roles", createRole)
configurationRouter.put("/roles/:id", updateRole)
configurationRouter.delete("/roles/:id", deleteRole)

configurationRouter.get("/users", listUsers)
configurationRouter.post("/users", createUser)
configurationRouter.put("/users/:id", updateUser)
configurationRouter.delete("/users/:id", deleteUser)
