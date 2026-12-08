import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Stomp } from '@stomp/stompjs';
import { Observable, ReplaySubject } from 'rxjs';
import SockJS from 'sockjs-client';
import { StockQuote } from '../../shared/models/stock';
@Injectable({
  providedIn: 'root'
})
export class WebSocketService {

  private stockUpdates$ = new ReplaySubject<StockQuote>(1);
  private topGainers$ = new ReplaySubject<StockQuote[]>(1);
  private topLosers$ = new ReplaySubject<StockQuote[]>(1);

  private stompClient: any;
  private isBrowser: boolean;
  private isConnected = false;
  private isConnecting = false;

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  connect(): void {

    if (!this.isBrowser || this.isConnected || this.isConnecting) {
      return;
    }

    this.isConnecting = true;

    const socket = new SockJS('http://localhost:9001/ws');

    this.stompClient = Stomp.over(socket);

    this.stompClient.debug = (msg: string) => console.log('STOMP:', msg);

    this.stompClient.connect(
      {},
      () => {

        this.isConnected = true;
        this.isConnecting = false;

        console.log('STOMP Connected');

        this.stompClient.subscribe('/topic/stocks', (message: any) => {

          const stock: StockQuote = JSON.parse(message.body);

          console.log('[WS Stocks]', stock);

          this.stockUpdates$.next(stock);
        });

        this.stompClient.subscribe('/topic/top-gainers', (message: any) => {

          const stocks: StockQuote[] = JSON.parse(message.body);

          console.log('[WS Gainers]', stocks);

          this.topGainers$.next(stocks);
        });

        this.stompClient.subscribe('/topic/top-losers', (message: any) => {

          const stocks: StockQuote[] = JSON.parse(message.body);

          console.log('[WS Losers]', stocks);

          this.topLosers$.next(stocks);
        });
      },
      (error: any) => {

        console.error('STOMP connection error:', error);

        this.isConnected = false;
        this.isConnecting = false;
      }
    );
  }

  getStockUpdates(): Observable<StockQuote> {
    return this.stockUpdates$.asObservable();
  }

  getTopGainersUpdates(): Observable<StockQuote[]> {
    return this.topGainers$.asObservable();
  }

  getTopLosersUpdates(): Observable<StockQuote[]> {
    return this.topLosers$.asObservable();
  }
}