<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use App\Actions\Json\ReadWriteJsonFile;

class EmployeeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        Log::info('EmployeeController@index called');
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $employee = new Employee();

        // Log::info("EmployeeController@show read request data");
        // Log::info($request);

        $validated = $request->validate([
            'employee.name' => 'required',
            'employee.gender' => 'required',
            'employee.marital_status' => 'required',
            'employee.phone' => 'required',
            'employee.email' => 'required|email',
            'employee.address' => 'required',
            'employee.date_of_birth' => ['required', 'date_format:Y-m-d'],
            'employee.nationality' => 'required',
            'employee.hire_date' => ['required', 'date_format:Y-m-d'],
            'employee.department' => 'required',
        ]);

        // Log::info("EmployeeController@show read validated data");
        // Log::info($validated);

        $employee->fill($validated["employee"]);

        // Log::info("EmployeeController@show read employee data");
        // Log::info($employee);


        // Log::info("EmployeeController@show convert to array data");
        // Log::info($employee->toArray());

        $res = ReadWriteJsonFile::WriteJsonToFile($employee->toArray());
        if ($res === false) {
            Log::error("EmployeeController@show failed to write employee data to JSON file");
            return response()->json([
                'message' => 'Failed to write employee data to JSON file',
            ], 500);
        }

        return response()->json([
            'message' => 'Employee route is working!',
            'method' => $request->method(),
            'data' => $request->all(),
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(Request $request)
    {
        $res = ReadWriteJsonFile::ReadJsonFromFile();
        if (blank($res) === true || $res === null) {
            Log::error("EmployeeController@show failed to write employee data to JSON file");
            return response()->json([
                'message' => 'Failed to read/ No employee data from JSON file',
            ], 500);
        }
        return response()->json([
            'message'=> $res,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Employee $employee)
    {
        Log::info('EmployeeController@update called');
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Employee $employee)
    {
        Log::info('EmployeeController@destroy called');
        //
    }
}
