// inventory.js — labeled item slots along the bottom bar.
export const ITEMS = {
  tool:    { icon: '🔧', name: 'HIVE TOOL' },
  smoker:  { icon: '💨', name: 'SMOKER' },
  key:     { icon: '🗝️', name: 'BRASS KEY' },
  battery: { icon: '🔋', name: 'BATTERY' },
  dipper:  { icon: '🍯', name: 'HONEY DIPPER' },
};
const ORDER = ['tool', 'smoker', 'key', 'battery', 'dipper'];

export function renderInventory(state, onSelect) {
  const wrap = document.getElementById('slots');
  wrap.innerHTML = '';
  for (const id of ORDER) {
    const slot = document.createElement('button');
    slot.type = 'button';
    if (!state.inv.includes(id)) {
      slot.className = 'slot empty';
      slot.innerHTML = '<span class="ico" style="opacity:.25">·</span><span class="nm" style="color:#ffcf87">EMPTY</span>';
      slot.disabled = true;
    } else {
      slot.className = 'slot' + (state.selected === id ? ' sel' : '')
        + (state.used.includes(id) ? ' used' : '');
      slot.innerHTML = `<span class="ico">${ITEMS[id].icon}</span><span class="nm">${ITEMS[id].name}</span>`;
      slot.title = `Select ${ITEMS[id].name}, then click where to use it`;
      slot.addEventListener('click', () => onSelect(id));
    }
    wrap.appendChild(slot);
  }
}
