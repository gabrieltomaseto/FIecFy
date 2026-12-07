<?php
namespace App\Http\Controllers;
use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Http\Resources\UserResource;
use App\Mail\WelcomeUserMail;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
class AuthController extends Controller
{
    public function register(RegisterRequest $request): JsonResponse
    {
        $user=User::create($request->validated());
        Mail::to($user)->send(new WelcomeUserMail($user));
        return response()->json(['message'=>'Cadastro realizado com sucesso.','user'=>new UserResource($user),'token'=>$user->createToken('fiecfy-web')->plainTextToken],201);
    }
    public function login(LoginRequest $request): JsonResponse
    {
        $credentials=$request->validated();
        $user=User::where('email',$credentials['email'])->first();
        if (!$user || !Hash::check($credentials['password'],$user->password)) return response()->json(['message'=>'E-mail ou senha inválidos.'],401);
        $user->tokens()->delete();
        return response()->json(['message'=>'Login realizado com sucesso.','user'=>new UserResource($user),'token'=>$user->createToken('fiecfy-web')->plainTextToken]);
    }
    public function me(): UserResource { return new UserResource(request()->user()); }
    public function logout(): JsonResponse { request()->user()->currentAccessToken()?->delete(); return response()->json(['message'=>'Sessão encerrada.']); }
}
