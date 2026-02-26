import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-badge',
    standalone: true,
    imports: [CommonModule],
    template: `<span class="badge" [ngClass]="type">{{ text }}</span>`,
    styleUrls: ['./badge.component.css']
})
export class BadgeComponent {
    @Input() text: string = '';
    @Input() type: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' = 'primary';
}
