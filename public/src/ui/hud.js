// ui/hud.js
class HUD {
  constructor() {
    this.el = document.getElementById('hud');
    this.el.innerHTML = `
      <div style="display:flex;align-items:flex-start;justify-content:space-between;padding:14px 16px;pointer-events:none;">
        <!-- Left: Player stats -->
        <div style="display:flex;flex-direction:column;gap:6px;min-width:220px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="color:#c9a84c;font-family:Georgia;font-size:13px;width:60px;">❤ Health</span>
            <div style="flex:1;height:14px;background:rgba(0,0,0,0.6);border:1px solid #5a3a10;border-radius:7px;overflow:hidden;">
              <div id="hp-bar" style="height:100%;background:linear-gradient(90deg,#aa2222,#dd4444);width:100%;transition:width 0.2s;border-radius:7px;"></div>
            </div>
            <span id="hp-text" style="color:#ffaaaa;font-size:12px;font-family:Georgia;width:50px;text-align:right;">100/100</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="color:#4a8a4a;font-family:Georgia;font-size:13px;width:60px;">⚡ Stamina</span>
            <div style="flex:1;height:10px;background:rgba(0,0,0,0.6);border:1px solid #2a5a2a;border-radius:5px;overflow:hidden;">
              <div id="stamina-bar" style="height:100%;background:linear-gradient(90deg,#226622,#44aa44);width:100%;transition:width 0.2s;border-radius:5px;"></div>
            </div>
            <span id="stamina-text" style="color:#aaffaa;font-size:12px;font-family:Georgia;width:50px;text-align:right;">100/100</span>
          </div>
          <div style="display:flex;gap:16px;margin-top:2px;">
            <span id="hud-level" style="color:#c9a84c;font-size:12px;font-family:Georgia;">Lv.1</span>
            <div style="flex:1;height:6px;background:rgba(0,0,0,0.6);border:1px solid #3a3a60;border-radius:3px;overflow:hidden;align-self:center;">
              <div id="xp-bar" style="height:100%;background:linear-gradient(90deg,#3344aa,#6688ff);width:0%;transition:width 0.3s;border-radius:3px;"></div>
            </div>
          </div>
        </div>
        <!-- Center: Level info -->
        <div style="text-align:center;pointer-events:none;">
          <div id="hud-area" style="color:#8b6914;font-family:Georgia;font-size:12px;letter-spacing:2px;text-transform:uppercase;"></div>
          <div id="hud-weather" style="color:#6688aa;font-family:Georgia;font-size:11px;margin-top:2px;"></div>
        </div>
        <!-- Right: Controls hint -->
        <div style="text-align:right;color:#6a5a3a;font-family:Georgia;font-size:11px;line-height:1.7;">
          <div>WASD/Arrows · Move</div>
          <div>Space · Jump</div>
          <div>Click · Attack</div>
          <div>Shift · Sprint</div>
          <div>E · Interact</div>
          <div>I · Inventory</div>
          <div>Q · Quests</div>
          <div>H · Heal</div>
        </div>
      </div>
    `;
  }

  update(player) {
    const hp = document.getElementById('hp-bar');
    const hpT = document.getElementById('hp-text');
    const st = document.getElementById('stamina-bar');
    const stT = document.getElementById('stamina-text');
    const lvl = document.getElementById('hud-level');
    const xp = document.getElementById('xp-bar');
    if (!hp) return;
    const hpPct = (player.health / player.maxHealth * 100).toFixed(1);
    hp.style.width = hpPct + '%';
    hpT.textContent = `${Math.ceil(player.health)}/${player.maxHealth}`;
    const stPct = (player.stamina / player.maxStamina * 100).toFixed(1);
    st.style.width = stPct + '%';
    stT.textContent = `${Math.ceil(player.stamina)}/${player.maxStamina}`;
    lvl.textContent = `Lv.${player.stats.level}`;
    const xpPct = (player.stats.xp / player.stats.xpNext * 100).toFixed(1);
    xp.style.width = xpPct + '%';
  }

  setArea(text) {
    const el = document.getElementById('hud-area');
    if (el) el.textContent = text;
  }

  setWeather(type) {
    const icons = { clear:'☀ Clear', rain:'🌧 Rain', snow:'❄ Snow', fog:'🌫 Fog', storm:'⛈ Storm' };
    const el = document.getElementById('hud-weather');
    if (el) el.textContent = icons[type] || '';
  }
}
