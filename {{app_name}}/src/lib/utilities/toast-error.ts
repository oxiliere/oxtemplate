import {
    ForbiddenErrorToast,
    NetworkErrorToast,
    NotFoundErrorToast,
    ServerErrorToast,
    UnauthorizedErrorToast,
    UnknownErrorToast,
    ValidationErrorToast
} from '@/components/shared/errors/toast';
import { toast } from 'svelte-sonner';
import OxilereError from './errors';

/**
 * Affiche un toast d'erreur basé sur le type d'erreur OxilereError
 * @param error - L'erreur à afficher
 * @param duration - Durée d'affichage du toast en ms (par défaut: 5000)
 */
export function showErrorToast(error: OxilereError, duration: number = 5000) {
    const options = {
        duration,
        dismissible: true
    };

    if (error.isNetworkError()) {
        toast.error(NetworkErrorToast, {
            ...options,
            componentProps: { error }
        });
    } else if (error.isValidationError()) {
        toast.error(ValidationErrorToast, {
            ...options,
            componentProps: { error }
        });
    } else if (error.isNotFoundError()) {
        toast.error(NotFoundErrorToast, {
            ...options,
            componentProps: { error }
        });
    } else if (error.isForbiddenError()) {
        toast.error(ForbiddenErrorToast, {
            ...options,
            componentProps: { error }
        });
    } else if (error.isUnauthorizedError()) {
        toast.error(UnauthorizedErrorToast, {
            ...options,
            componentProps: { error }
        });
    } else if (error.code >= 500 && error.code < 600) {
        toast.error(ServerErrorToast, {
            ...options,
            componentProps: { error }
        });
    } else {
        toast.error(UnknownErrorToast, {
            ...options,
            componentProps: { error }
        });
    }
}

/**
 * Affiche un toast d'erreur à partir d'une erreur quelconque
 * Convertit automatiquement l'erreur en OxilereError si nécessaire
 */
export function showError(error: any, duration: number = 5000) {
    let oxilereError: OxilereError;

    if (error instanceof OxilereError) {
        oxilereError = error;
    } else {
        oxilereError = OxilereError.parse(error);
    }

    showErrorToast(oxilereError, duration);
}
