import { NgClass } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { ServerData } from '../models/server-item';

@Component({
  selector: 'app-server-item',
  standalone: true,
  imports: [NgClass],
  templateUrl: './server-item.html',
  styleUrl: './server-item.css',
})
export class ServerItem {
  server = input.required<ServerData>();
  toggle = output<void>();
  remove = output<void>();
}
