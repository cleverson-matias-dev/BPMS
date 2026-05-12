<?php

namespace App\Http\Controllers;

use App\Models\ProcessLog;
use Illuminate\Http\Request;

class ProcessLogsController extends Controller
{
    public function list() {
        $logs = ProcessLog::all();
        return response()->json($logs, 200);
    }
}
