<?php
namespace App\Http\Controllers;
use App\Models\Universidade;
use Illuminate\Http\Request;

class UniversidadeController extends Controller
{
    public function index() { return response()->json(Universidade::with('pais')->get()); }
    public function store(Request $request)
    {
        $data = $request->validate([
            'nome' => 'required|max:255',
            'descricao' => 'nullable',
            'dt_fundacao' => 'nullable|date',
            'pais_id' => 'required|exists:pais,id'
        ]);
        return response()->json(Universidade::create($data), 201);
    }
    public function show($id) { return response()->json(Universidade::with('pais')->findOrFail($id)); }
    public function update(Request $request, $id)
    {
        $universidade = Universidade::findOrFail($id);
        $universidade->update($request->validate([
            'nome' => 'required|max:255',
            'descricao' => 'nullable',
            'dt_fundacao' => 'nullable|date',
            'pais_id' => 'required|exists:pais,id'
        ]));
        return response()->json($universidade);
    }
    public function destroy($id)
    {
        Universidade::findOrFail($id)->delete();
        return response()->json(null, 204);
    }
}
