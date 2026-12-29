import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ServerData } from '../models/server-item';
import { ServerItem } from '../server-item/server-item.component';

@Component({
  selector: 'app-server-list',
  standalone: true,
  imports: [FormsModule, ServerItem],
  templateUrl: './server-list.html',
  styleUrl: './server-list.css',
})
export class ServerList {
  servers = signal<ServerData[]>([
    { name: 'Web Server', online: true },
    { name: 'Database', online: false },
  ]);
  newServerName = signal('');
  onlineCount = computed(() => this.servers().filter((server) => server.online).length);

  addServer(): void {
    const name = this.newServerName().trim();
    if (!name) return;

    this.servers.update((list) => [...list, { name, online: false }]);
    this.newServerName.set('');
  }

  onToggle(index: number): void {
    this.servers.update((list) =>
      list.map((server, i) => (i === index ? { ...server, online: !server.online } : server)),
    );
  }

  onRemove(index: number): void {
    this.servers.update((list) => list.filter((_, i) => i !== index));
  }
}
