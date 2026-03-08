import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  // عدد الطلبيّات المعلّقة (باش يبان Badge)
  @Input() pendingCount: number = 0;

  // تفعيل/تعطيل sidebar (responsive)
  isCollapsed = false;

  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
  }
}
