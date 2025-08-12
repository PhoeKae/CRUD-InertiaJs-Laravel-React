<?php

namespace App\Http\Controllers;

use App\Models\Task;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TaskController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $data = Task::orderBy('id', 'desc')->get();
        return Inertia::render('Task/Index', ['data' => $data]);
    }

    public function create()
    {
        return Inertia::render('Task/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'desc' => 'required',
        ]);
        Task::create([
            'name' => $request->name,
            'description' => $request->desc,
        ]);
        return redirect()->back()->with('success', 'stored');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $task = Task::find($id);
        return Inertia::render('Task/Edit', ['task' => $task]);
    }

    public function update(Request $request, string $id)
    {
        $request->validate([
            'name' => 'required',
            'desc' => 'required',
        ]);
        Task::where('id', $id)->update([
            'name' => $request->name,
            'description' => $request->desc,
        ]);
        return redirect()->back()->with('success', 'updated');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        Task::destroy($id);
        return redirect()->back()->with('success', 'deleted');
    }
}