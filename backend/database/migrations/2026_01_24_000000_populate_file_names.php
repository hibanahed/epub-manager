<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Get all books with null file_name
        $books = DB::table('books')->whereNull('file_name')->get();
        
        foreach ($books as $book) {
            if ($book->file_path) {
                // Extract filename from the file path
                $fileName = basename($book->file_path);
                
                DB::table('books')
                    ->where('id', $book->id)
                    ->update(['file_name' => $fileName]);
            }
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Reset all file_name to null
        DB::table('books')->update(['file_name' => null]);
    }
};
