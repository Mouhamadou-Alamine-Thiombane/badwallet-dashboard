import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AgentHeaderComponent } from './header/agent-header.component';
import { AgentSidebarComponent } from './sidebar/agent-sidebar.component';

@Component({
  selector: 'app-agent-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, AgentHeaderComponent, AgentSidebarComponent],
  templateUrl: './agent-layout.component.html',
  styleUrls: [ './agent-layout.component.css'],
})
export class AgentLayoutComponent {}
