<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class UserController extends Controller
{
    public function processUser()
    {
        $response = Http::get('https://fake-json-api.mock.beeceptor.com/users');

        if ($response -> failed()) 
        {
            return response()->json(['error' => 'Failed to fetch users.'], 500);
        }

        $users = $response->json();

        $processed = collect($users)->map(function($user) {
            $user['processed_address'] = sprintf(
                '%s, %s, %s, %s',
                $user['address'] ?? '',
                $user['zip'] ?? '',
                $user['state'] ?? '',
                $user['country'] ?? ''
            );
            return $user;
        });

        return response()->json($processed);
    }
}
