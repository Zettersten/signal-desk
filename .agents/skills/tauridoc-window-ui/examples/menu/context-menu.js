// Source: reference/javascript/api/namespacemenu.md (Menu.popup)
import { Menu } from '@tauri-apps/api/menu';
import { LogicalPosition } from '@tauri-apps/api/dpi';

const menu = await Menu.new({
  items: [{ id: 'copy', text: 'Copy', action: () => console.log('copy') }]
});

document.addEventListener('contextmenu', (event) => {
  event.preventDefault();
  void menu.popup(new LogicalPosition(event.clientX, event.clientY));
});
