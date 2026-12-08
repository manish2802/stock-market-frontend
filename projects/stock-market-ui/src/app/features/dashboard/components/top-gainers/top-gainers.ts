import { Component, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WebSocketService } from '../../websocket.service';
import { Subscription } from 'rxjs';

export interface Gainer {
  symbol: string;
  price: string | number;
  change: string | number;
  percentage: string | number;
}

@Component({
  selector: 'app-top-gainers',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './top-gainers.html',
  styleUrl: './top-gainers.css',
})
export class TopGainers implements OnInit, OnDestroy {
  gainers = signal<Gainer[]>([]);
  isLoading = signal<boolean>(true);
  private subscription?: Subscription;

  constructor(private webSocketService: WebSocketService) {
    console.log('TopGainersComponent constructor');
  }

  ngOnInit(): void {
    console.log('TopGainersComponent ngOnInit');
    this.webSocketService.connect();

    
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
}
