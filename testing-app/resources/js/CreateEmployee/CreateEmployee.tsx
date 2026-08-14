"use client"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Employee } from "@/EmployeeProfile/columns"
import { handleClick } from "@/pages/Alert"
import { useState } from "react"

import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from "@/components/ui/combobox"
import { Item } from "@radix-ui/react-dropdown-menu"






export function DialogDemo() {
    const [name, setName] = useState("Your Name")
    const [email, setEmail] = useState("xxx@xxx.com")
    const [address, setAddress] = useState("")
    const [gender, setGender] = useState<"" | "Male" | "Female" | "Other">("")
    const [department, setDepartment] = useState("")
    const [hireDate, setHiredDate] = useState("")
    const [dateOfBirth, setDateOfBirth] = useState("")
    const [maritalStatus, setMaritalStatus] = useState<"" | "Single" | "Married" | "Divorced" | "Windowed" | "Separated">("")
    const [nationality, setNationality] = useState("")
    const [phoneNo, setPhoneNo] = useState("")

    const FormData: Employee = {
        name: name,
        gender: gender,
        marital_status: maritalStatus,
        address: address,
        department: department,
        date_of_birth: dateOfBirth,
        hire_date: hireDate,
        phone: phoneNo,
        email: email,
        nationality: nationality
    }

    const _Gender = [
        "Male",
        "Female",
        "Other",
    ]

    const _Marital_Status = [
        "Single",
        "Married",
        "Divorced",
        "Windowed",
        "Separated",
    ]

    const handleSubmit = async (employee: Employee) => {


        const stringJsonData = JSON.stringify(employee)
        // console.log(stringJsonData)
        const WrapUpFormatData = "{\"employee\":" + stringJsonData + "}"
        // console.log(WrapUpFormatData)

        try {
            const response = await fetch('http://localhost:8000/api/employee', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json', // Tells server to expect JSON
                },
                body: WrapUpFormatData, // Converts object to JSON string
            });

            console.log(response)

            if (response.ok) {
                const result = await response.json();
                console.log('Success:', result);
                alert('Form submitted successfully!');
                window.location.reload();
            } else {
                console.error('Server error:', response.statusText);
                alert('Server error: ' + response.statusText)
            }
        } catch (error) {
            console.error('Network error:', error);
        }
    }

    return (
        <Dialog>
            <form>
                <DialogTrigger asChild>
                    <Button variant="outline">Add New</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-sm">
                    <DialogHeader>
                        <DialogTitle>New Employee Profile</DialogTitle>
                        <DialogDescription>
                            Create new employee profile here. Click Add when you&apos;re
                            done.
                        </DialogDescription>
                    </DialogHeader>
                    <FieldGroup>
                        <Field>
                            <Label htmlFor="name-1">Name</Label>
                            <Input id="name-1" name="name" value={name} onChange={(e) => setName(e.target.value)} />
                        </Field>
                        <Field>
                            <Label htmlFor="email-1">Email</Label>
                            <Input id="email-1" name="username" value={email} onChange={(e) => setEmail(e.target.value)} />
                        </Field>
                        <Field>
                            <Label htmlFor="address-1">Address</Label>
                            <Input id="address-1" name="address" value={address} onChange={(e) => setAddress(e.target.value)} />
                        </Field>
                        <Field>
                            <Label htmlFor="marital_status-1">Marital Status</Label>
                            <input
                                id="framework-choice"
                                list="MaritalStatus-list"
                                value={maritalStatus}
                                onChange={(e) => setMaritalStatus(e.target.value as "Single" | "Married" | "Divorced" | "Windowed" | "Separated")}
                                placeholder="Type to search..."
                            />
                            <datalist id="MaritalStatus-list">
                                {_Marital_Status.map((item) => (
                                    <option key={item} value={item} />
                                ))}
                            </datalist>
                            {/* <Input id="marital_status-1" name="marital_status" value={maritalStatus} onChange={(e) => setMaritalStatus(e.target.value)} /> */}
                        </Field>
                        <Field>
                            <Label htmlFor="department-1">Department</Label>
                            <Input id="department-1" name="department" value={department} onChange={(e) => setDepartment(e.target.value)} />
                        </Field>
                        <Field>
                            <Label htmlFor="date_of_birth-1">Date Of Birth</Label>
                            <input
                                id="birthdate-input"
                                type="date"
                                onChange={(e) => {
                                    setDateOfBirth(e.target.value)
                                    // console.log(e.target.value)
                                }
                                }
                                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                            />
                            {/* <Input id="date_of_birth-1" name="date_of_birth" value={dateOfBirth} onChange={(e) => setDateOfBirth(e.target.value)} /> */}
                        </Field>
                        <Field>
                            <Label htmlFor="hire_date-1">Hire Date</Label>
                            <input
                                id="hiredate-input"
                                type="date"
                                onChange={(e) => {
                                    setHiredDate(e.target.value)
                                    // console.log(e.target.value)
                                }
                                }
                                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                            />
                            {/* <Input id="hire_date-1" name="hire_date" value={hireDate} onChange={(e) => setHiredDate(e.target.value)} /> */}
                        </Field>
                        <Field>
                            <Label htmlFor="nationality-1">Nationality</Label>
                            <Input id="nationality-1" name="nationlity" value={nationality} onChange={(e) => setNationality(e.target.value)} />
                        </Field>
                        <Field>
                            <Label htmlFor="PhoneNo-1">Phone No.</Label>
                            <Input id="PhoneNo-1" name="PhoneNo" value={phoneNo} onChange={(e) => setPhoneNo(e.target.value)} />
                        </Field>
                        <Field>
                            <Label htmlFor="gender-1">Gender</Label>
                            <input
                                id="framework-choice"
                                list="Gender-list"
                                value={gender}
                                onChange={(e) => setGender(e.target.value as "Male" | "Female" | "Other")}
                                placeholder="Type to search..."
                            />
                            <datalist id="Gender-list">
                                {_Gender.map((item) => (
                                    <option key={item} value={item} />
                                ))}
                            </datalist>
                            {/* <Input id="gender-1" name="gender" value={gender} onChange={(e) => setGender(e.target.value)} /> */}
                        </Field>
                    </FieldGroup>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <DialogClose asChild>
                            <Button type="submit" onClick={() => { handleSubmit(FormData) }}>Create</Button>
                        </DialogClose>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    )
}
