import { Injectable } from '@nestjs/common';
import { catchError, delay, delayWhen, Observable, retry, retryWhen, scan, throwError, timeout, timer } from 'rxjs';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  withRetry<T>(obs: Observable<T>) {
    return obs.pipe(retry(5), timeout(2000),
      catchError(error => {
        console.error('❌ Retry failed after 5 attempts:', error);
        return throwError(() => error);
      }))
  }



  // withExponentialRetry<T>(obs: Observable<T>, maxRetry = 5): Observable<T> {
  //   return obs.pipe(
  //     retryWhen(err$ =>
  //       err$.pipe(
  //         scan((count, err) => {
  //           if (count >= maxRetry) throw err;
  //           console.log(`🔁 Retry #${count + 1}`);
  //           return count + 1;
  //         }, 0),
  //         delayWhen(count => timer(2 ** count * 1000))  // 1s, 2s, 4s, ...
  //       )
  //     ),
  //     catchError(err => throwError(() => err))
  //   );
  // }


}
