import { Injectable } from '@angular/core';

import {
    WorkSessionLocationRequest
} from '../models/work-session.model';

@Injectable({
    providedIn: 'root'
})
export class WorkGeolocationService {

    shouldRequestLocation(): boolean {
        const coarsePointer = window.matchMedia(
            '(pointer: coarse)'
        ).matches;

        const mobileUserAgent =
            /Android|iPhone|iPad|iPod/i.test(
                navigator.userAgent
            );

        return coarsePointer || mobileUserAgent;
    }

    getCurrentLocation():
        Promise<WorkSessionLocationRequest> {

        if (!navigator.geolocation) {
            return Promise.reject(
                new Error(
                    'Este dispositivo no permite obtener la ubicación.'
                )
            );
        }

        return new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(
                position => {
                    resolve({
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude,
                        accuracyMeters: position.coords.accuracy
                    });
                },
                error => {
                    reject(
                        new Error(
                            this.getErrorMessage(error)
                        )
                    );
                },
                {
                    enableHighAccuracy: true,
                    timeout: 15_000,
                    maximumAge: 0
                }
            );
        });
    }

    private getErrorMessage(
        error: GeolocationPositionError
    ): string {
        switch (error.code) {
            case error.PERMISSION_DENIED:
                return 'Debes permitir el acceso a tu ubicación para fichar.';

            case error.POSITION_UNAVAILABLE:
                return 'No se pudo determinar tu ubicación. Comprueba que el GPS esté activado.';

            case error.TIMEOUT:
                return 'La ubicación tardó demasiado en responder. Inténtalo de nuevo.';

            default:
                return 'No se pudo obtener tu ubicación.';
        }
    }
}