<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Pais extends Model
{
    protected $fillable = ['nome'];

    public function universidades()
    {
        return $this->hasMany(Universidade::class);
    }
}
