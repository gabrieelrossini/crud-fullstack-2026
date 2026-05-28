<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Universidade extends Model
{
    protected $fillable = ['nome', 'descricao', 'dt_fundacao', 'pais_id'];

    public function pais()
    {
        return $this->belongsTo(Pais::class);
    }
}
