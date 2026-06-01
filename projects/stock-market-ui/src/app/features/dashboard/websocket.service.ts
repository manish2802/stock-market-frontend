import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Stomp } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { Subject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {
  private stockUpdates$ = new Subject<any>();

  private stompClient: any;
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  connect() {
    if (!this.isBrowser) return;

    const socket =
      new SockJS(
       'http://localhost:9002/ws'
      );

    this.stompClient =
      Stomp.over(socket);

    this.stompClient.connect(
      {},
      () => {
        this.stompClient.subscribe(
          '/topic/stocks',
          (message: any) => {
            const data = JSON.parse(message.body);
            this.stockUpdates$.next(data);
            console.log('Received stock update:', data);
          }
        );
      }
    );
  }

  getStockUpdates(): Observable<any> {
    return this.stockUpdates$.asObservable();
  }
}