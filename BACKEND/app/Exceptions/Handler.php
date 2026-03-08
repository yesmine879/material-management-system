<?php

namespace App\Exceptions;

use Illuminate\Foundation\Exceptions\Handler as ExceptionHandler;
use Throwable;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Symfony\Component\HttpKernel\Exception\MethodNotAllowedHttpException;

class Handler extends ExceptionHandler
{
    /**
     * A list of the exception types that are not reported.
     */
    protected $dontReport = [];

    /**
     * A list of the inputs that are never flashed for validation exceptions.
     */
    protected $dontFlash = [
        'current_password',
        'password',
        'password_confirmation',
    ];

    /**
     * Register the exception handling callbacks for the application.
     */
    public function register(): void
    {
        $this->renderable(function (Throwable $e, $request) {
            if ($request->expectsJson()) {
                // Gestion des erreurs de validation
                if ($e instanceof ValidationException) {
                    return response()->json([
                        'message' => 'Données invalides',
                        'errors' => $e->errors()
                    ], 422);
                }

                // Route non trouvée
                if ($e instanceof NotFoundHttpException) {
                    return response()->json([
                        'message' => 'Route non trouvée'
                    ], 404);
                }

                // Méthode HTTP non autorisée
                if ($e instanceof MethodNotAllowedHttpException) {
                    return response()->json([
                        'message' => 'Méthode non autorisée'
                    ], 405);
                }

                // Autres erreurs
                return response()->json([
                    'message' => $e->getMessage()
                ], 500);
            }
        });
    }
}
