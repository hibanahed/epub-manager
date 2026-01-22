<?php

namespace App\Http\Controllers;

use App\Models\Book;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Http\JsonResponse;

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
        'file' => 'required|file|mimes:epub,pdf|max:20480', // 20MB
    ]);

    $file = $request->file('file');

    if (!$file) {
        return response()->json(['message' => 'No file received'], 422);
    }

    // Get original filename
    $originalName = $file->getClientOriginalName();

    // Optional: add timestamp to avoid duplicate names
    $filename = time() . '_' . $originalName;

    // Store file in 'epubs' folder in public disk
    $path = $file->storeAs('epubs', $filename, 'public');

    $book = Book::create([
        'title' => $request->title,
        'author' => $request->author,
        'category' => $request->category,
        'file_path' => $path,
        'file_name' => $originalName, // store original name in DB
        'description' => $request->description,
    ]);

    return response()->json($book, 201);
}

public function update(Request $request, $id)
{
    $book = Book::find($id);

    if (!$book) {
        return response()->json(['message' => 'Book not found'], 404);
    }

    $request->validate([
        'title' => 'sometimes|required|string',
        'author' => 'sometimes|required|string',
        'category' => 'sometimes|required|string',
        'description' => 'sometimes|string|nullable',
        'file' => 'sometimes|file|mimes:epub,pdf|max:20480',
    ]);

    if ($request->hasFile('file')) {
        // Delete old file
        if ($book->file_path) {
            Storage::disk('public')->delete($book->file_path);
        }

        $file = $request->file('file');
        $originalName = $file->getClientOriginalName();
        $filename = time() . '_' . $originalName;
        $path = $file->storeAs('epubs', $filename, 'public');

        $book->file_path = $path;
        $book->file_name = $originalName;
    }

    $book->update($request->only(['title', 'author', 'category', 'description']));
    $book->save();

    return response()->json($book, 200);
}
    
public function destroy($id): JsonResponse
{
    $book = Book::find($id);

    if (!$book) {
        return response()->json([
            'message' => 'Book not found'
        ], 404);
    }

    // Delete file safely
    if ($book->file_path) {
        Storage::disk('public')->delete($book->file_path);
    }

    $book->delete();

    return response()->json([
        'message' => 'Book deleted successfully'
    ], 200);
}
public function download($id)
{
    $book = Book::findOrFail($id);
    
    if (!$book->file_path || !Storage::disk('public')->exists($book->file_path)) {
        return response()->json(['message' => 'File not found'], 404);
    }

    return Storage::disk('public')->download($book->file_path, $book->file_name);
}

}
