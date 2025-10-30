import { HttpService } from '@nestjs/axios';
import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { catchError, map } from 'rxjs/operators';
import { throwError, Observable } from 'rxjs';
import { AxiosResponse } from 'axios';

@Injectable()
export class UserService {
  private baseUrl = 'http://localhost:4003';

  constructor(private readonly httpService: HttpService) {}

  private endpoints = {
    getUsers: '/users',
    getuser: (id: number) => `/users/${id}`,
  };

  getUser(id: number): Observable<any> {
    const url = `${this.baseUrl}${this.endpoints.getuser(id)}`;
    return this.httpService.get(url).pipe(
      map(
        (response: AxiosResponse<unknown>) =>
          response.data as Record<string, unknown>,
      ),
      catchError((error: unknown) => {
        const errorMessage =
          typeof error === 'object' && error !== null && 'message' in error
            ? (error as { message?: string }).message
            : String(error);
        console.error('Error fetching user:', errorMessage);
        return throwError(
          () =>
            new HttpException(
              'Failed to fetch user from user service',
              HttpStatus.INTERNAL_SERVER_ERROR,
            ),
        );
      }),
    );
  }

  getUsers(): Observable<any> {
    const url = `${this.baseUrl}${this.endpoints.getUsers}`;
    return this.httpService.get(url).pipe(
      map(
        (response: AxiosResponse<unknown>) =>
          response.data as Record<string, unknown>[],
      ),
      catchError((error: unknown) => {
        const errorMessage =
          typeof error === 'object' && error !== null && 'message' in error
            ? (error as { message?: string }).message
            : String(error);
        console.error('Error fetching users:', errorMessage);
        return throwError(
          () =>
            new HttpException(
              'Failed to fetch users from user service',
              HttpStatus.INTERNAL_SERVER_ERROR,
            ),
        );
      }),
    );
  }
}
