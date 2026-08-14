<?php

namespace App\Actions\Json;

use Illuminate\Support\Facades\Storage;
use Illuminate\Support\facades\Log;
use Illuminate\Support\Str;
class ReadWriteJsonFile
{
    public static function WriteJsonToFile(array $data): bool
    {
        try {
            // Encodes array and writes it to storage/app/private/data.json
            $Content = Storage::get('employee_profiles.json');
            if (blank($Content) === true || json_validate($Content) === false) {
                Log::warning('blank or not json');
                $ConvertedData[] = json_decode(json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT), true);
                Storage::put('employee_profiles.json', collect($ConvertedData)->toJson(JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
            } else {

                $existingData = json_decode($Content, true);
                $ConvertedData[] = json_decode(json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT), true);
                $mergeJson = collect($existingData)->merge($ConvertedData)->toJson(JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
                Storage::put('employee_profiles.json', $mergeJson);
            }
        } catch (\Exception $e) {
            Log::error("Error writing JSON to file: " . $e->getMessage());
            return false;
        }
        return true;
    }

    public static function ReadJsonFromFile(): ?array
    {
        try {
            $json = Storage::get('employee_profiles.json');
            return json_decode($json, true);
        } catch (\Exception $e) {
            Log::error("Error reading JSON from file: " . $e->getMessage());
            return null;
        }
    }

}
