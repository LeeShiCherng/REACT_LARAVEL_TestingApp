<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;
use Illuminate\Notifications\Notifiable;
use Illuminate\Database\Eloquent\Attributes\Fillable;

// Employee Name
// Gender
// Martial Status
// Phone No.
// Email
// Address
// Date of birth
// Nationality
// Hire Date
// Department

/**
 * @property string $name
 * @property string $gender
 * @property string $marital_status
 * @property string $phone
 * @property string $email
 * @property string $address
 * @property Carbon|null $date_of_birth
 * @property string $nationality
 * @property Carbon|null $hire_date
 * @property string $department
 */


#[Fillable(['name', 'gender', 'marital_status', 'phone', 'email', 'address', 'date_of_birth', 'nationality', 'hire_date', 'department'])]
class Employee extends Model
{
    use Notifiable;
    //
}
