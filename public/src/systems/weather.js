// systems/weather.js
class WeatherSystem {
  constructor(scene) {
    this.scene = scene;
    this.current = 'clear';
    this.particles = [];
    this.overlay = null;
  }

  setWeather(type) {
    this.clearWeather();
    this.current = type;

    switch(type) {
      case 'rain':   this.startRain();   break;
      case 'fog':    this.startFog();    break;
      case 'snow':   this.startSnow();   break;
      case 'storm':  this.startStorm();  break;
      default:       this.clearWeather(); break;
    }
  }

  startRain() {
    if (!this.scene) return;
    const W = this.scene.scale.width, H = this.scene.scale.height;
    for (let i = 0; i < 120; i++) {
      const x = Phaser.Math.Between(0, W);
      const y = Phaser.Math.Between(-H, H);
      const drop = this.scene.add.graphics();
      drop.lineStyle(1, 0x7090b0, 0.6);
      drop.beginPath(); drop.moveTo(0, 0); drop.lineTo(1, 8); drop.strokePath();
      drop.x = x; drop.y = y;
      drop.setScrollFactor(0).setDepth(90);
      this.particles.push(drop);
    }
  }

  startSnow() {
    if (!this.scene) return;
    const W = this.scene.scale.width, H = this.scene.scale.height;
    for (let i = 0; i < 80; i++) {
      const x = Phaser.Math.Between(0, W);
      const y = Phaser.Math.Between(-H, H);
      const flake = this.scene.add.graphics();
      flake.fillStyle(0xffffff, 0.7);
      flake.fillCircle(0, 0, Phaser.Math.Between(2,4));
      flake.x = x; flake.y = y;
      flake.setScrollFactor(0).setDepth(90);
      this.particles.push(flake);
    }
  }

  startFog() {
    if (!this.scene) return;
    const W = this.scene.scale.width, H = this.scene.scale.height;
    const fog = this.scene.add.graphics();
    fog.fillStyle(0x8899aa, 0.25);
    fog.fillRect(0, 0, W, H);
    fog.setScrollFactor(0).setDepth(85);
    this.overlay = fog;
    this.particles.push(fog);
  }

  startStorm() {
    this.startRain();
    if (!this.scene) return;
    const W = this.scene.scale.width, H = this.scene.scale.height;
    const dark = this.scene.add.graphics();
    dark.fillStyle(0x001020, 0.3);
    dark.fillRect(0, 0, W, H);
    dark.setScrollFactor(0).setDepth(84);
    this.particles.push(dark);
  }

  clearWeather() {
    this.particles.forEach(p => p.destroy());
    this.particles = [];
    this.overlay = null;
    this.current = 'clear';
  }

  update() {
    if (this.current === 'rain' || this.current === 'storm') {
      const H = this.scene ? this.scene.scale.height : 720;
      this.particles.forEach(p => {
        if (p.type === 'Graphics' && p.active) {
          p.y += 8;
          p.x += 1;
          if (p.y > H) { p.y = -20; p.x = Phaser.Math.Between(0, this.scene.scale.width); }
        }
      });
    }
    if (this.current === 'snow') {
      const H = this.scene ? this.scene.scale.height : 720;
      this.particles.forEach(p => {
        if (p.active) {
          p.y += 1.5;
          p.x += Math.sin(p.y * 0.02) * 0.5;
          if (p.y > H) { p.y = -10; p.x = Phaser.Math.Between(0, this.scene.scale.width); }
        }
      });
    }
  }

  getSpeedMod() {
    if (this.current === 'rain') return 0.85;
    if (this.current === 'snow') return 0.75;
    if (this.current === 'storm') return 0.8;
    return 1.0;
  }

  getStealthMod() {
    if (this.current === 'fog') return 1.3;
    if (this.current === 'rain') return 1.1;
    return 1.0;
  }
}
