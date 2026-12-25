import axios from "axios"

import type { ApplicantRequest, PredictionResponse } from "@/lib/credit-risk"

export const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
})

export type HealthResponse = {
  status?: string
  model_ready?: boolean
}

export function getModelHealth() {
  return api.get<HealthResponse>("/health")
}

export function predictApplicant(applicant: ApplicantRequest) {
  return api.post<PredictionResponse>("/predict", applicant)
}

export type PredictionRecord = {
  id: number
  personAge: number
  personIncome: number
  personHomeOwnership: string
  loanIntent: string
  loanGrade: string
  loanAmnt: number
  predictionLabel: string
  defaultProbability: number
  nonDefaultProbability: number
  riskCategory: string
  createdAt: string
}

export function listPredictions() {
  return api.get<PredictionRecord[]>("/predictions")
}

export type RoleRecord = {
  id: number
  name: string
  description: string
}

export type UserRecord = {
  id: number
  fullName: string
  email: string
  roleId: number | null
  roleName: string
}

export function listRoles() {
  return api.get<RoleRecord[]>("/roles")
}

export function createRole(body: { name: string; description: string }) {
  return api.post<RoleRecord>("/roles", body)
}

export function updateRole(id: string, body: { name: string; description: string }) {
  return api.put<RoleRecord>(`/roles/${id}`, body)
}

export function deleteRole(id: string) {
  return api.delete(`/roles/${id}`)
}

export function listUsers() {
  return api.get<UserRecord[]>("/users")
}

export function createUser(body: {
  fullName: string
  email: string
  password: string
  roleId: number | null
}) {
  return api.post<UserRecord>("/users", body)
}

export function updateUser(
  id: string,
  body: { fullName: string; email: string; password?: string; roleId: number | null },
) {
  return api.put<UserRecord>(`/users/${id}`, body)
}

export function deleteUser(id: string) {
  return api.delete(`/users/${id}`)
}

export type LoginResponse = {
  id: number
  fullName: string
  email: string
  roleName: string
}

export function login(body: { email: string; password: string }) {
  return api.post<LoginResponse>("/login", body)
}
