<?php

namespace App\Http\Controllers;

use App\Models\Book;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class BookController extends Controller
{
    public function index() {
        return Book::all();
    }


    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string',
            'author' => 'required|string',
            'category' => 'required|string',
            'epub' => 'required|file|mimes:epub|max:20480', // 20MB
        ]);

        if (!$request->hasFile('epub')) {
            return response()->json([
                'message' => 'No epub file received'
            ], 422);
        }

        $path = $request->file('epub')->store('epubs', 'public');

        if (!$path) {
            return response()->json([
                'message' => 'failed to upload epub file'
            ], 422);
        }

        $book = Book::create([
            'title' => $request->title,
            'author' => $request->author,
            'category' => $request->category,
            'epub_path' => $path,
        ]);

        return response()->json($book, 201);
    }


    
public function destroy($id): JsonResponse
{
    $book = Book::find($id);

    if (!$book) {
        return response()->json([
            'message' => 'Book not found'
        ], 404);
    }

    // Delete epub file if exists
    if ($book->epub_path && file_exists(storage_path('app/public/' . $book->epub_path))) {
        unlink(storage_path('app/public/' . $book->epub_path));
    }

    $book->delete();

    return response()->json([
        'message' => 'Book deleted successfully'
    ], 200);
}

}
