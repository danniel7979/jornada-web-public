import { HttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { vi } from 'vitest';

import { environment } from
    '../../../environments/environment';

import {
    UpdateScheduledShiftRequest
} from '../models/scheduled-shift.model';

import {
    ScheduledShiftService
} from './scheduled-shift';

describe('ScheduledShiftService', () => {
    let service: ScheduledShiftService;
    let httpPutMock: ReturnType<typeof vi.fn>;

    beforeEach(() => {
        httpPutMock = vi.fn().mockReturnValue(
            of({
                id: 20
            })
        );

        TestBed.configureTestingModule({
            providers: [
                {
                    provide: HttpClient,
                    useValue: {
                        put: httpPutMock
                    }
                }
            ]
        });

        service = TestBed.runInInjectionContext(
            () => new ScheduledShiftService()
        );
    });

    it(
        'should update a holiday compensation',
        () => {
            const shiftId = 20;

            const request:
                UpdateScheduledShiftRequest = {
                shiftDate: '2027-01-01',
                scheduledStartedAt:
                    '2027-01-01T08:00:00.000Z',
                scheduledEndedAt:
                    '2027-01-01T16:00:00.000Z',
                breakName: null,
                breakStartedAt: null,
                breakEndedAt: null,
                breakCountsAsWork: null,
                holidayCompensationType:
                    'COMPENSATORY_REST',
                notes: 'Turno festivo'
            };

            let responseId: number | undefined;

            service
                .updateShift(shiftId, request)
                .subscribe(response => {
                    responseId = response.id;
                });

            expect(httpPutMock)
                .toHaveBeenCalledWith(
                    `${environment.apiUrl}/scheduled-shifts/${shiftId}`,
                    request
                );

            expect(responseId).toBe(shiftId);
        }
    );
});