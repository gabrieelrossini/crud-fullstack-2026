<?php
namespace App\Http\Controllers;
use App\Models\Pais;
use Illuminate\Http\Request;

class PaisController extends Controller
{
    public function index() { return response()->json(Pais::all()); }
    public function store(Request $request)
    {
        $pais = Pais::create($request->validate(['nome' => 'required|max:255']));
        return response()->json($pais, 201);
    }
    public function show($id) { return response()->json(Pais::findOrFail($id)); }
    public function update(Request $request, $id)
    {
        $pais = Pais::findOrFail($id);
        $pais->update($request->validate(['nome' => 'required|max:255']));
        return response()->json($pais);
    }
    public function destroy($id)
    {
        Pais::findOrFail($id)->delete();
        return response()->json(null, 204);
    }
}
