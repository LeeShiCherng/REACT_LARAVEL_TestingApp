"use client"

import { createColumnHelper } from "@tanstack/react-table"

import { type DataTableFeatures } from "./data-table-features"

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.

export type Employee = {
    name: string
    gender: "" | "Male" | "Female" | "Other"
    marital_status: "" | "Single" | "Married" | "Divorced" | "Windowed" | "Separated"
    phone: string
    email: string
    address: string
    date_of_birth: string
    nationality: string
    hire_date: string
    department: string
}

// Use `accessor` for data columns and `display` for columns without one.

const columnHelper = createColumnHelper<DataTableFeatures, Employee>()
export const columns = columnHelper.columns([
    columnHelper.accessor("name", {
        header: "Name",
    }),
    columnHelper.accessor("gender", {
        header: "Gender",
    }),
    columnHelper.accessor("marital_status", {
        header: "Marital Status",
    }),
    columnHelper.accessor("phone", {
        header: "Phone No.",
    }),
    columnHelper.accessor("email", {
        header: "Email",
    }),
    columnHelper.accessor("address", {
        header: "Address",
    }),
    columnHelper.accessor("date_of_birth", {
        header: "Date of birth",
    }),
    columnHelper.accessor("nationality", {
        header: "Nationality",
    }),
    columnHelper.accessor("hire_date", {
        header: "Hire date",
    }),
    columnHelper.accessor("department", {
        header: "Department",
    }),
])
