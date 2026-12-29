import * as THREE from "three";

const THEME_HEX = {
  green: 0x3dff72,
  amber: 0xffb62e,
  white: 0xd8ebff
};

function makeWoodTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#3a2617";
  ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 2) {
    const shade = 44 + Math.sin(y * 0.08) * 9 + (Math.random() * 12 - 6);
    ctx.fillStyle = `rgb(${shade + 18}, ${shade}, ${shade - 16})`;
    ctx.fillRect(0, y, 512, 2);
  }
  ctx.strokeStyle = "rgba(18, 9, 4, 0.24)";
  for (let i = 0; i < 48; i++) {
    ctx.beginPath();
    ctx.moveTo(0, Math.random() * 512);
    ctx.bezierCurveTo(170, Math.random() * 512, 340, Math.random() * 512, 512, Math.random() * 512);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function makeTerminalScreenTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 384;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#041106";
  ctx.fillRect(0, 0, 512, 384);
  ctx.strokeStyle = "rgba(61, 255, 114, 0.38)";
  ctx.lineWidth = 4;
  ctx.strokeRect(14, 14, 484, 356);
  ctx.fillStyle = "#3dff72";
  ctx.font = "bold 21px monospace";
  ctx.fillText("LARVINIA-OS v4.3 // ГРК-01", 30, 58);
  ctx.fillRect(30, 72, 452, 2);
  ctx.font = "17px monospace";
  const lines = [
    "> [01] ГОСУДАРСТВО И ЛОР",
    "> [02] ВНУТРЕННИЕ ФРАКЦИИ (6)",
    "> [03] 3D-СХЕМА (6 ЯРУСОВ / 24)",
    "> [04] ЛИЧНЫЙ СОСТАВ: 320",
    "> [05] ВЕДОМСТВА АППАРАТА",
    "> [06] СЕКТОР ОМЕГА [ЗАКРЫТ]",
    "",
    "НАЖМИТЕ ДЛЯ ВХОДА В ТЕРМИНАЛ_"
  ];
  lines.forEach((line, i) => ctx.fillText(line, 32, 110 + i * 30));
  ctx.fillStyle = "rgba(0, 0, 0, 0.24)";
  for (let y = 0; y < 384; y += 4) ctx.fillRect(0, y, 512, 2);
  return new THREE.CanvasTexture(c);
}

function makeReactorFaceTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#09120a";
  ctx.fillRect(0, 0, 512, 256);
  ctx.strokeStyle = "#3dff72";
  ctx.lineWidth = 3;
  ctx.strokeRect(12, 12, 488, 232);
  ctx.fillStyle = "#3dff72";
  ctx.font = "bold 20px monospace";
  ctx.fillText("ЩИТ ЭНЕРГОУЗЛА // ЯРУС -4", 26, 48);

  const labels = ["ВОЗД", "ВОДА", "ШЛЮЗ", "МЕД", "ЖИЛ", "АРХ"];
  const heights = [108, 86, 84, 92, 68, 56];
  labels.forEach((lbl, i) => {
    const x = 36 + i * 76;
    ctx.strokeStyle = "rgba(61,255,114,0.4)";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, 70, 44, 124);
    ctx.fillStyle = i === 0 ? "#ffb62e" : "#3dff72";
    ctx.fillRect(x + 6, 190 - heights[i], 32, heights[i]);
    ctx.fillStyle = "#b8f7c7";
    ctx.font = "bold 14px monospace";
    ctx.fillText(lbl, x + 4, 218);
  });
  return new THREE.CanvasTexture(c);
}

function makeRadioDialTexture(freq = 95.0) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 160;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#0a170b";
  ctx.fillRect(0, 0, 512, 160);
  ctx.strokeStyle = "#48f278";
  ctx.lineWidth = 2;
  ctx.strokeRect(10, 10, 492, 140);
  ctx.fillStyle = "#91ffad";
  ctx.font = "bold 22px monospace";
  const marks = ["88", "92", "96", "100", "104", "108"];
  marks.forEach((m, i) => {
    const x = 34 + i * 86;
    ctx.fillText(m, x, 54);
    ctx.fillRect(x + 12, 66, 2, 34);
    if (i < marks.length - 1) {
      ctx.fillRect(x + 55, 76, 2, 20);
    }
  });
  const ratio = Math.min(1, Math.max(0, (freq - 88) / 20));
  const needleX = 46 + ratio * 430;
  ctx.fillStyle = "#e84838";
  ctx.fillRect(needleX - 2, 20, 4, 118);
  ctx.fillStyle = "#62e685";
  ctx.font = "17px monospace";
  ctx.fillText(`ВОЛНА-7 // ${freq.toFixed(1)} МГц`, 146, 134);
  return new THREE.CanvasTexture(c);
}

function makeFolderTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 640;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#c4a774";
  ctx.fillRect(0, 0, 512, 640);
  ctx.strokeStyle = "#6c5633";
  ctx.lineWidth = 8;
  ctx.strokeRect(20, 20, 472, 600);
  ctx.fillStyle = "#1f1911";
  ctx.textAlign = "center";
  ctx.font = "bold 24px monospace";
  ctx.fillText("ДЕЛО № 00-У // 9 ГЛАВ", 256, 94);
  ctx.font = "bold 40px Georgia, serif";
  ctx.fillText("ВРЕМЕННЫЙ", 256, 230);
  ctx.fillText("УСТАВ ФУЛ", 256, 282);
  ctx.font = "22px Georgia, serif";
  ctx.fillText("Федеральное Управление", 256, 355);
  ctx.fillText("Ларвинии • ГРК-01", 256, 390);
  ctx.save();
  ctx.translate(256, 510);
  ctx.rotate(-0.08);
  ctx.strokeStyle = "#8a1b1b";
  ctx.fillStyle = "#8a1b1b";
  ctx.lineWidth = 5;
  ctx.strokeRect(-145, -34, 290, 68);
  ctx.font = "bold 22px monospace";
  ctx.fillText("ДЕЙСТВУЮЩАЯ РЕДАКЦИЯ", 0, 8);
  ctx.restore();
  return new THREE.CanvasTexture(c);
}

function makeDispatchPaperTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 384;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#e6dbc0";
  ctx.fillRect(0, 0, 512, 384);
  ctx.strokeStyle = "#2b241c";
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, 476, 348);
  ctx.fillStyle = "#1c1813";
  ctx.font = "bold 20px monospace";
  ctx.fillText("ВХОДЯЩИЕ ДОНЕСЕНИЯ // ГРК-01", 36, 62);
  ctx.fillRect(36, 76, 440, 2);
  ctx.fillStyle = "#4d4436";
  ctx.font = "16px monospace";
  ctx.fillText("НА РАССМОТРЕНИЕ ГОССОВЕТА", 36, 114);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = "rgba(35, 30, 22, 0.45)";
    ctx.fillRect(36, 142 + i * 24, 340 + ((i * 37) % 85), 6);
  }
  ctx.save();
  ctx.translate(360, 298);
  ctx.rotate(-0.14);
  ctx.strokeStyle = "#8e1c1c";
  ctx.fillStyle = "#8e1c1c";
  ctx.lineWidth = 4;
  ctx.strokeRect(-92, -24, 184, 48);
  ctx.font = "bold 20px monospace";
  ctx.fillText("СРОЧНО • ВИЗА", -76, 7);
  ctx.restore();
  return new THREE.CanvasTexture(c);
}

function makeNotebookTexture() {
  const c = document.createElement("canvas");
  c.width = 384;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#2f2923";
  ctx.fillRect(0, 0, 384, 512);
  ctx.fillStyle = "#1b1713";
  ctx.fillRect(0, 0, 34, 512);
  ctx.fillStyle = "#e4d8bb";
  ctx.fillRect(68, 120, 260, 148);
  ctx.strokeStyle = "#7e6e50";
  ctx.lineWidth = 4;
  ctx.strokeRect(68, 120, 260, 148);
  ctx.fillStyle = "#1e1913";
  ctx.textAlign = "center";
  ctx.font = "bold 22px monospace";
  ctx.fillText("СЛУЖЕБНЫЙ", 198, 174);
  ctx.fillText("БЛОКНОТ", 198, 206);
  ctx.font = "17px monospace";
  ctx.fillText("Архив ГРК-01", 198, 244);
  return new THREE.CanvasTexture(c);
}

function makeRoomLabelSprite(code, shortName) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "rgba(3, 10, 5, 0.84)";
  ctx.fillRect(6, 10, 244, 44);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  ctx.strokeRect(6, 10, 244, 44);
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "bold 21px monospace";
  ctx.fillText(`[${code}] ${shortName}`, 128, 33);

  const tex = new THREE.CanvasTexture(c);
  tex.minFilter = THREE.LinearFilter;
  const mat = new THREE.SpriteMaterial({
    map: tex,
    color: 0x3dff72,
    transparent: true,
    opacity: 0.9,
    depthTest: false
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(2.35, 0.58, 1);
  return { sprite, mat };
}

export class DeskScene3D {
  constructor(mount, callbacks) {
    this.mount = mount;
    this.callbacks = callbacks;
    this.running = false;
    this.lampOn = true;
    this.hoveredAction = null;
    this.mouseNdc = new THREE.Vector2(0, 0);
    this.raycaster = new THREE.Raycaster();
    this.interactables = [];
    this.steamParticles = [];
    this.isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

    this.baseCamPos = new THREE.Vector3(0, 4.15, 6.1);
    this.baseLookAt = new THREE.Vector3(0, 0.65, -0.1);
    this.targetCamPos = this.baseCamPos.clone();
    this.targetLookAt = this.baseLookAt.clone();
    this.currentLookAt = this.baseLookAt.clone();
    this.transitionTimer = null;
    this.pointerDownPos = null;

    this._initScene();
    this._buildCabinet();
    this._applyResponsiveCamera();
    this._bindEvents();
  }

  _initScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x090806);
    this.scene.fog = new THREE.FogExp2(0x090806, 0.056);

    const w = this.mount.clientWidth || window.innerWidth;
    const h = this.mount.clientHeight || window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 50);
    this.camera.position.copy(this.baseCamPos);
    this.camera.lookAt(this.baseLookAt);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.mount.innerHTML = "";
    this.mount.appendChild(this.renderer.domElement);
  }

  _applyResponsiveCamera() {
    const w = this.mount.clientWidth || window.innerWidth;
    const h = this.mount.clientHeight || window.innerHeight;
    const aspect = w / Math.max(h, 1);

    if (aspect < 0.72) {
      this.camera.fov = 55;
      this.baseCamPos.set(0, 6.2, 8.9);
      this.baseLookAt.set(0, 0.45, 0.05);
    } else if (aspect < 1.15) {
      this.camera.fov = 50;
      this.baseCamPos.set(0, 5.1, 7.45);
      this.baseLookAt.set(0, 0.55, 0.0);
    } else {
      this.camera.fov = 44;
      this.baseCamPos.set(0, 4.15, 6.05);
      this.baseLookAt.set(0, 0.65, -0.1);
    }
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();

    if (!this.transitionTimer) {
      this.targetCamPos.copy(this.baseCamPos);
      this.targetLookAt.copy(this.baseLookAt);
    }
  }

  _registerInteractive(group, action, label, camPos, lookAt) {
    group.userData = { action, label, camPos, lookAt };
    group.traverse((child) => {
      if (child.isMesh) {
        child.userData.action = action;
        child.userData.label = label;
        child.userData.rootGroup = group;
        this.interactables.push(child);
      }
    });
  }

  _buildMug() {
    const mugGroup = new THREE.Group();
    mugGroup.position.set(1.12, 0, 0.88);
    mugGroup.rotation.y = -0.55;

    const points = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.2, 0.0),
      new THREE.Vector2(0.22, 0.04),
      new THREE.Vector2(0.23, 0.37),
      new THREE.Vector2(0.21, 0.39),
      new THREE.Vector2(0.185, 0.37),
      new THREE.Vector2(0.175, 0.05),
      new THREE.Vector2(0.0, 0.05)
    ];

    const ceramicMat = new THREE.MeshStandardMaterial({
      color: 0xd9d0be,
      roughness: 0.36,
      metalness: 0.06
    });
    const body = new THREE.Mesh(new THREE.LatheGeometry(points, 28), ceramicMat);
    body.castShadow = true;
    body.receiveShadow = true;
    mugGroup.add(body);

    const stripe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.232, 0.231, 0.045, 28, 1, true),
      new THREE.MeshStandardMaterial({ color: 0x264830, roughness: 0.45 })
    );
    stripe.position.y = 0.27;
    mugGroup.add(stripe);

    const handle = new THREE.Mesh(
      new THREE.TorusGeometry(0.11, 0.025, 12, 22, Math.PI * 1.15),
      ceramicMat
    );
    handle.position.set(0.21, 0.21, 0);
    handle.rotation.z = -Math.PI / 2 - 0.12;
    handle.castShadow = true;
    mugGroup.add(handle);

    const coffee = new THREE.Mesh(
      new THREE.CircleGeometry(0.18, 22),
      new THREE.MeshStandardMaterial({ color: 0x241309, roughness: 0.18, metalness: 0.15 })
    );
    coffee.rotation.x = -Math.PI / 2;
    coffee.position.y = 0.32;
    mugGroup.add(coffee);

    const saucer = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.25, 0.026, 26),
      new THREE.MeshStandardMaterial({ color: 0xbfb5a1, roughness: 0.45 })
    );
    saucer.position.y = 0.013;
    saucer.receiveShadow = true;
    mugGroup.add(saucer);

    const steamMat = new THREE.MeshBasicMaterial({
      color: 0xeae2d2,
      transparent: true,
      opacity: 0.16,
      depthWrite: false
    });
    for (let i = 0; i < 6; i++) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.055 + i * 0.008, 8, 8), steamMat.clone());
      puff.position.set((Math.random() - 0.5) * 0.08, 0.38 + i * 0.12, (Math.random() - 0.5) * 0.08);
      puff.userData.phase = i * 1.1;
      mugGroup.add(puff);
      this.steamParticles.push(puff);
    }

    this.scene.add(mugGroup);
  }

  _buildCabinet() {
    this.ambientLight = new THREE.AmbientLight(0xdcc9a8, 0.42);
    this.scene.add(this.ambientLight);

    this.fillLight = new THREE.DirectionalLight(0x9cb4c9, 0.42);
    this.fillLight.position.set(3.5, 5.2, 4.0);
    this.scene.add(this.fillLight);

    this.lampSpot = new THREE.SpotLight(0xffcf88, 42, 20, Math.PI / 2.7, 0.55, 1.25);
    this.lampSpot.position.set(-2.95, 3.15, -0.55);
    this.lampSpot.target.position.set(0.15, 0, 0.45);
    this.lampSpot.castShadow = true;
    this.lampSpot.shadow.mapSize.set(1024, 1024);
    this.lampSpot.shadow.bias = -0.0007;
    this.scene.add(this.lampSpot);
    this.scene.add(this.lampSpot.target);

    this.screenGlow = new THREE.PointLight(0x3dff72, 3.2, 5.4, 1.7);
    this.screenGlow.position.set(-1.15, 1.35, -0.05);
    this.scene.add(this.screenGlow);

    this.reactorGlow = new THREE.PointLight(0x4eff86, 1.6, 3.6, 1.8);
    this.reactorGlow.position.set(0.95, 0.9, -0.55);
    this.scene.add(this.reactorGlow);

    this.radioGlow = new THREE.PointLight(0x4eff86, 1.5, 4.0, 1.8);
    this.radioGlow.position.set(2.65, 0.9, 0.15);
    this.scene.add(this.radioGlow);

    const wallTexLoader = new THREE.TextureLoader();
    const bgPlaneMat = new THREE.MeshStandardMaterial({
      color: 0x26211c,
      roughness: 0.92,
      metalness: 0.1
    });
    wallTexLoader.load("assets/bg-entry.jpg", (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      bgPlaneMat.map = tex;
      bgPlaneMat.color.setHex(0x73675a);
      bgPlaneMat.needsUpdate = true;
    });

    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(19, 10), bgPlaneMat);
    backWall.position.set(0, 2.8, -4.4);
    this.scene.add(backWall);

    const woodMat = new THREE.MeshStandardMaterial({
      map: makeWoodTexture(),
      roughness: 0.7,
      metalness: 0.08
    });
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.34, 5.2), woodMat);
    deskTop.position.set(0, -0.17, 0.2);
    deskTop.receiveShadow = true;
    this.scene.add(deskTop);

    const blotter = new THREE.Mesh(
      new THREE.BoxGeometry(5.8, 0.028, 2.8),
      new THREE.MeshStandardMaterial({ color: 0x1c2b20, roughness: 0.9 })
    );
    blotter.position.set(0.0, 0.014, 0.85);
    blotter.receiveShadow = true;
    this.scene.add(blotter);

    const caseMat = new THREE.MeshStandardMaterial({ color: 0x393c34, roughness: 0.52, metalness: 0.46 });
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x181a16, roughness: 0.55, metalness: 0.55 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xa88844, metalness: 0.78, roughness: 0.28 });

    const termGroup = new THREE.Group();
    termGroup.position.set(-1.15, 0, -0.92);
    termGroup.rotation.y = 0.1;

    const crtBase = new THREE.Mesh(new THREE.BoxGeometry(2.28, 0.22, 1.78), caseMat);
    crtBase.position.set(0, 0.11, 0.06);
    crtBase.castShadow = true;
    crtBase.receiveShadow = true;
    termGroup.add(crtBase);

    const crtBody = new THREE.Mesh(new THREE.BoxGeometry(2.18, 1.58, 1.48), caseMat);
    crtBody.position.set(0, 1.02, -0.05);
    crtBody.castShadow = true;
    crtBody.receiveShadow = true;
    termGroup.add(crtBody);

    const crtHood = new THREE.Mesh(new THREE.BoxGeometry(2.22, 0.1, 0.28), darkMetal);
    crtHood.position.set(0, 1.78, 0.76);
    termGroup.add(crtHood);

    const crtBack = new THREE.Mesh(new THREE.BoxGeometry(1.48, 1.1, 0.68), darkMetal);
    crtBack.position.set(0, 0.98, -0.95);
    crtBack.castShadow = true;
    termGroup.add(crtBack);

    const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.94, 1.32, 0.12), darkMetal);
    bezel.position.set(0, 1.08, 0.68);
    termGroup.add(bezel);

    const screenTex = makeTerminalScreenTexture();
    const screenPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.74, 1.14),
      new THREE.MeshStandardMaterial({
        map: screenTex,
        emissive: 0x1d7536,
        emissiveMap: screenTex,
        emissiveIntensity: 0.95,
        roughness: 0.2
      })
    );
    screenPlane.position.set(0, 1.08, 0.75);
    termGroup.add(screenPlane);

    for (let s = 0; s < 5; s++) {
      const vent = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, 0.85), darkMetal);
      vent.position.set(1.09, 0.78 + s * 0.13, -0.05);
      termGroup.add(vent);
    }

    const termLed = new THREE.Mesh(
      new THREE.SphereGeometry(0.036, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0x3dff72 })
    );
    termLed.position.set(0.84, 0.34, 0.72);
    termGroup.add(termLed);

    const kbBase = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.11, 0.66), caseMat);
    kbBase.position.set(0, 0.08, 1.1);
    kbBase.rotation.x = 0.12;
    kbBase.castShadow = true;
    termGroup.add(kbBase);

    const keyMat = new THREE.MeshStandardMaterial({ color: 0x22241f, roughness: 0.65 });
    for (let r = 0; r < 4; r++) {
      for (let k = 0; k < 11; k++) {
        const key = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.045, 0.1), keyMat);
        key.position.set(-0.82 + k * 0.164, 0.155 - r * 0.015, 0.9 + r * 0.135);
        key.rotation.x = 0.12;
        termGroup.add(key);
      }
    }

    this.scene.add(termGroup);
    this._registerInteractive(
      termGroup,
      "terminal",
      "[ЛКМ] ТЕРМИНАЛ ЛРВ-57 — АРХИВ, ФРАКЦИИ, 3D-КАРТА 6 ЯРУСОВ, ОМЕГА",
      new THREE.Vector3(-1.0, 1.48, 1.9),
      new THREE.Vector3(-1.15, 1.05, -0.85)
    );

    const reactorGroup = new THREE.Group();
    reactorGroup.position.set(0.95, 0, -1.05);
    reactorGroup.rotation.y = -0.14;

    const rBox = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.66, 1.14), caseMat);
    rBox.position.set(0, 0.33, 0);
    rBox.castShadow = true;
    rBox.receiveShadow = true;
    reactorGroup.add(rBox);

    const rFaceTex = makeReactorFaceTexture();
    const rScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.36, 0.64),
      new THREE.MeshStandardMaterial({
        map: rFaceTex,
        emissive: 0x22823d,
        emissiveMap: rFaceTex,
        emissiveIntensity: 0.9
      })
    );
    rScreen.position.set(0, 0.69, -0.02);
    rScreen.rotation.x = -0.58;
    reactorGroup.add(rScreen);

    const rSlope = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.12, 0.8), darkMetal);
    rSlope.position.set(0, 0.63, -0.05);
    rSlope.rotation.x = -0.58;
    rSlope.castShadow = true;
    reactorGroup.add(rSlope);

    for (let t = 0; t < 6; t++) {
      const toggleBase = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.05, 12), brassMat);
      toggleBase.position.set(-0.52 + t * 0.21, 0.42, 0.45);
      reactorGroup.add(toggleBase);
      const lever = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.13, 8), brassMat);
      lever.position.set(-0.52 + t * 0.21, 0.48, 0.47);
      lever.rotation.x = t % 2 === 0 ? 0.32 : -0.25;
      reactorGroup.add(lever);
    }

    this.scene.add(reactorGroup);
    this._registerInteractive(
      reactorGroup,
      "reactor",
      "[ЛКМ] ЩИТ РЕАКТОРА — МИНИ-ИГРА «РАСПРЕДЕЛЕНИЕ ЭНЕРГИИ»",
      new THREE.Vector3(0.85, 1.85, 1.5),
      new THREE.Vector3(0.95, 0.55, -1.0)
    );

    const radioGroup = new THREE.Group();
    radioGroup.position.set(2.72, 0, -0.62);
    radioGroup.rotation.y = -0.38;
    const radioCaseMat = new THREE.MeshStandardMaterial({ color: 0x30372b, roughness: 0.55, metalness: 0.46 });

    const rBody = new THREE.Mesh(new THREE.BoxGeometry(1.74, 1.06, 1.08), radioCaseMat);
    rBody.position.set(0, 0.53, 0);
    rBody.castShadow = true;
    rBody.receiveShadow = true;
    radioGroup.add(rBody);

    const rHandle = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.032, 8, 20, Math.PI), darkMetal);
    rHandle.position.set(0, 1.06, 0);
    radioGroup.add(rHandle);

    this.radioDialMat = new THREE.MeshStandardMaterial({
      map: makeRadioDialTexture(95.0),
      emissive: 0x279c47,
      emissiveMap: makeRadioDialTexture(95.0),
      emissiveIntensity: 0.85
    });
    const dialFace = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 0.34), this.radioDialMat);
    dialFace.position.set(0.2, 0.72, 0.55);
    radioGroup.add(dialFace);

    for (let g = 0; g < 6; g++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.045, 0.05), darkMetal);
      slat.position.set(-0.56, 0.25 + g * 0.12, 0.54);
      radioGroup.add(slat);
    }

    for (let i = 0; i < 2; i++) {
      const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.12, 16), darkMetal);
      knob.rotation.x = Math.PI / 2;
      knob.position.set(-0.02 + i * 0.46, 0.28, 0.58);
      radioGroup.add(knob);
      const knobCap = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.03, 16), brassMat);
      knobCap.rotation.x = Math.PI / 2;
      knobCap.position.set(-0.02 + i * 0.46, 0.28, 0.64);
      radioGroup.add(knobCap);
    }

    const antenna = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.028, 2.05, 10),
      new THREE.MeshStandardMaterial({ color: 0xadb4aa, metalness: 0.88, roughness: 0.22 })
    );
    antenna.position.set(0.68, 1.9, -0.32);
    antenna.rotation.z = -0.09;
    radioGroup.add(antenna);

    this.scene.add(radioGroup);
    this._registerInteractive(
      radioGroup,
      "radio",
      "[ЛКМ] РАДИОПОСТ «ВОЛНА-7» — ПЕРЕХВАТ СИГНАЛОВ С ПУСТОШИ",
      new THREE.Vector3(1.85, 1.38, 1.78),
      new THREE.Vector3(2.65, 0.58, -0.6)
    );

    const charterGroup = new THREE.Group();
    charterGroup.position.set(-2.45, 0.04, 1.08);
    charterGroup.rotation.y = 0.26;

    const folderMat = new THREE.MeshStandardMaterial({ map: makeFolderTexture(), roughness: 0.82 });
    const folderSide = new THREE.MeshStandardMaterial({ color: 0xa48958, roughness: 0.88 });
    const folderMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.42, 0.09, 1.8),
      [folderSide, folderSide, folderMat, folderSide, folderSide, folderSide]
    );
    folderMesh.castShadow = true;
    folderMesh.receiveShadow = true;
    charterGroup.add(folderMesh);

    const subFolder = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.06, 1.8), folderSide);
    subFolder.position.set(-0.08, -0.06, -0.05);
    subFolder.rotation.y = -0.09;
    subFolder.castShadow = true;
    charterGroup.add(subFolder);

    this.scene.add(charterGroup);
    this._registerInteractive(
      charterGroup,
      "charter",
      "[ЛКМ] ПАПКА «ВРЕМЕННЫЙ УСТАВ ФУЛ» — 9 ГЛАВ, 27 СТАТЕЙ",
      new THREE.Vector3(-2.15, 2.35, 2.3),
      new THREE.Vector3(-2.45, 0.05, 1.08)
    );

    const dispatchGroup = new THREE.Group();
    dispatchGroup.position.set(-0.42, 0.03, 1.28);
    dispatchGroup.rotation.y = 0.04;

    const trayMat = new THREE.MeshStandardMaterial({ color: 0x3b2c1d, roughness: 0.72, metalness: 0.15 });
    const trayBottom = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.05, 1.28), trayMat);
    trayBottom.castShadow = true;
    trayBottom.receiveShadow = true;
    dispatchGroup.add(trayBottom);

    const wallL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 1.28), trayMat);
    wallL.position.set(-0.8, 0.08, 0);
    dispatchGroup.add(wallL);
    const wallR = wallL.clone();
    wallR.position.set(0.8, 0.08, 0);
    dispatchGroup.add(wallR);
    const wallB = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.16, 0.06), trayMat);
    wallB.position.set(0, 0.08, -0.61);
    dispatchGroup.add(wallB);

    const paperMat = new THREE.MeshStandardMaterial({ map: makeDispatchPaperTexture(), roughness: 0.88 });
    const paperSide = new THREE.MeshStandardMaterial({ color: 0xd9cdb2, roughness: 0.9 });
    const dispatchStack = new THREE.Mesh(
      new THREE.BoxGeometry(1.48, 0.07, 1.12),
      [paperSide, paperSide, paperMat, paperSide, paperSide, paperSide]
    );
    dispatchStack.position.set(0, 0.065, 0.02);
    dispatchStack.castShadow = true;
    dispatchGroup.add(dispatchStack);

    const makeMiniStamp = (x, z, baseColor) => {
      const st = new THREE.Group();
      st.position.set(x, 0.04, z);
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.08, 0.14),
        new THREE.MeshStandardMaterial({ color: baseColor, roughness: 0.65 })
      );
      base.castShadow = true;
      st.add(base);
      const neck = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.045, 0.16, 10),
        new THREE.MeshStandardMaterial({ color: 0x5c361d, roughness: 0.55 })
      );
      neck.position.y = 0.12;
      st.add(neck);
      const top = new THREE.Mesh(
        new THREE.SphereGeometry(0.06, 12, 12),
        new THREE.MeshStandardMaterial({ color: 0x6b3e22, roughness: 0.45 })
      );
      top.position.y = 0.21;
      st.add(top);
      return st;
    };

    dispatchGroup.add(makeMiniStamp(-0.56, 0.8, 0x1f6b35));
    dispatchGroup.add(makeMiniStamp(-0.22, 0.8, 0x8e1e1e));

    this.scene.add(dispatchGroup);
    this._registerInteractive(
      dispatchGroup,
      "dispatches",
      "[ЛКМ] ЛОТОК ДОНЕСЕНИЙ — МИНИ-ИГРА «РАЗБОР СЛУЖЕБНЫХ ДОНЕСЕНИЙ»",
      new THREE.Vector3(-0.35, 2.25, 2.45),
      new THREE.Vector3(-0.42, 0.08, 1.25)
    );

    const nbGroup = new THREE.Group();
    nbGroup.position.set(2.38, 0.05, 1.16);
    nbGroup.rotation.y = -0.26;

    const nbTopMat = new THREE.MeshStandardMaterial({ map: makeNotebookTexture(), roughness: 0.82 });
    const nbSideMat = new THREE.MeshStandardMaterial({ color: 0xd9cbb0, roughness: 0.9 });
    const nbCover = new THREE.Mesh(
      new THREE.BoxGeometry(1.16, 0.1, 1.54),
      [nbSideMat, darkMetal, nbTopMat, darkMetal, nbSideMat, nbSideMat]
    );
    nbCover.castShadow = true;
    nbCover.receiveShadow = true;
    nbGroup.add(nbCover);

    const pen = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024, 0.024, 1.15, 10),
      new THREE.MeshStandardMaterial({ color: 0x202736, metalness: 0.45, roughness: 0.32 })
    );
    pen.rotation.z = Math.PI / 2;
    pen.rotation.y = 0.35;
    pen.position.set(0.14, 0.08, 0.34);
    pen.castShadow = true;
    nbGroup.add(pen);

    const penClip = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.015, 0.04), brassMat);
    penClip.position.set(0.38, 0.105, 0.25);
    penClip.rotation.y = 0.35;
    nbGroup.add(penClip);

    this.scene.add(nbGroup);
    this._registerInteractive(
      nbGroup,
      "notebook",
      "[ЛКМ] СЛУЖЕБНЫЙ БЛОКНОТ — ЗАМЕТКИ АРХИВАРИУСА И ЛИЧНЫЕ ЗАПИСИ",
      new THREE.Vector3(2.05, 2.25, 2.4),
      new THREE.Vector3(2.38, 0.05, 1.16)
    );

    this._buildMug();

    const lampGroup = new THREE.Group();
    lampGroup.position.set(-3.15, 0, -0.95);
    lampGroup.rotation.y = 0.52;
    const shadeMat = new THREE.MeshStandardMaterial({
      color: 0x16592d,
      roughness: 0.32,
      metalness: 0.22,
      side: THREE.DoubleSide
    });

    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.45, 0.12, 24), brassMat);
    lampBase.position.y = 0.06;
    lampBase.castShadow = true;
    lampGroup.add(lampBase);

    const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.068, 1.98, 14), brassMat);
    lampStem.position.set(0, 1.04, 0);
    lampStem.castShadow = true;
    lampGroup.add(lampStem);

    const lampArm = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.78, 12), brassMat);
    lampArm.position.set(0.3, 1.98, 0.14);
    lampArm.rotation.z = -1.14;
    lampArm.rotation.y = -0.25;
    lampGroup.add(lampArm);

    const lampShade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.42, 0.84, 18, 1, true, 0, Math.PI * 1.18),
      shadeMat
    );
    lampShade.position.set(0.54, 1.88, 0.24);
    lampShade.rotation.z = Math.PI / 2;
    lampShade.rotation.x = -0.5;
    lampShade.castShadow = true;
    lampGroup.add(lampShade);

    this.lampBulbMat = new THREE.MeshStandardMaterial({
      color: 0xfff0cc,
      emissive: 0xffc66e,
      emissiveIntensity: 2.3
    });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 14), this.lampBulbMat);
    bulb.position.set(0.54, 1.78, 0.24);
    lampGroup.add(bulb);

    this.lampChain = new THREE.Group();
    this.lampChain.position.set(0.46, 1.76, 0.24);
    const chainWire = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.42, 6), brassMat);
    chainWire.position.y = -0.21;
    this.lampChain.add(chainWire);
    const chainBead = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 10), brassMat);
    chainBead.position.y = -0.44;
    this.lampChain.add(chainBead);
    lampGroup.add(this.lampChain);

    this.scene.add(lampGroup);
    this._registerInteractive(
      lampGroup,
      "lamp",
      "[ЛКМ] НАСТОЛЬНАЯ ЛАМПА — ВКЛЮЧИТЬ / ВЫКЛЮЧИТЬ СВЕТ",
      this.baseCamPos,
      this.baseLookAt
    );

    const dustCount = 80;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 8.5;
      dustPos[i * 3 + 1] = Math.random() * 3.8 + 0.2;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 5.0;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    this.dustPoints = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({ color: 0xffe4b5, size: 0.03, transparent: true, opacity: 0.34 })
    );
    this.scene.add(this.dustPoints);
  }

  _pickActionAt(clientX, clientY) {
    const dom = this.renderer.domElement;
    const rect = dom.getBoundingClientRect();
    this.mouseNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.mouseNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.mouseNdc, this.camera);
    const hits = this.raycaster.intersectObjects(this.interactables, false);
    return hits.length > 0 ? hits[0].object : null;
  }

  _bindEvents() {
    const dom = this.renderer.domElement;

    dom.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      const hit = this._pickActionAt(e.clientX, e.clientY);
      if (hit) {
        const action = hit.userData.action;
        if (this.hoveredAction !== action) {
          this.hoveredAction = action;
          dom.style.cursor = "pointer";
          this.callbacks.onHover(hit.userData.label, true);
        }
      } else if (this.hoveredAction) {
        this.hoveredAction = null;
        dom.style.cursor = "default";
        this.callbacks.onHover("НАВЕДИТЕ НА ПРЕДМЕТ НА СТОЛЕ И НАЖМИТЕ ДЛЯ ВЗАИМОДЕЙСТВИЯ", false);
      }
    });

    dom.addEventListener("pointerdown", (e) => {
      this.pointerDownPos = { x: e.clientX, y: e.clientY };
    });

    dom.addEventListener("pointerup", (e) => {
      if (!this.pointerDownPos) return;
      const moved = Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y);
      this.pointerDownPos = null;
      if (moved > 14) return;

      const hit = this._pickActionAt(e.clientX, e.clientY);
      if (!hit) return;
      const action = hit.userData.action;
      if (action === "lamp") {
        this.callbacks.onToggleLamp();
        return;
      }
      this.focusAndOpen(action);
    });

    window.addEventListener("resize", () => this.resize());
  }

  focusAndOpen(action) {
    const targetObj = this.interactables.find((m) => m.userData.action === action);
    if (targetObj && targetObj.userData.rootGroup) {
      const ud = targetObj.userData.rootGroup.userData;
      this.targetCamPos.copy(ud.camPos);
      this.targetLookAt.copy(ud.lookAt);
    }
    if (this.transitionTimer) clearTimeout(this.transitionTimer);
    this.transitionTimer = setTimeout(() => {
      this.transitionTimer = null;
      this.callbacks.onSelect(action);
    }, 320);
  }

  resetCamera() {
    if (this.transitionTimer) {
      clearTimeout(this.transitionTimer);
      this.transitionTimer = null;
    }
    this._applyResponsiveCamera();
    this.targetCamPos.copy(this.baseCamPos);
    this.targetLookAt.copy(this.baseLookAt);
  }

  setLamp(isOn) {
    this.lampOn = isOn;
    this.lampSpot.intensity = isOn ? 42 : 0;
    this.ambientLight.intensity = isOn ? 0.42 : 0.1;
    this.fillLight.intensity = isOn ? 0.42 : 0.12;
    this.lampBulbMat.emissiveIntensity = isOn ? 2.3 : 0.0;
    this.dustPoints.material.opacity = isOn ? 0.34 : 0.08;
  }

  setRadioDial(freq) {
    if (!this.radioDialMat) return;
    const nextTex = makeRadioDialTexture(freq);
    if (this.radioDialMat.map) this.radioDialMat.map.dispose();
    if (this.radioDialMat.emissiveMap) this.radioDialMat.emissiveMap.dispose();
    this.radioDialMat.map = nextTex;
    this.radioDialMat.emissiveMap = nextTex;
    this.radioDialMat.needsUpdate = true;
  }

  setPhosphorTheme(themeId) {
    const hex = THEME_HEX[themeId] || THEME_HEX.green;
    this.screenGlow.color.setHex(hex);
    this.reactorGlow.color.setHex(hex);
  }

  resize() {
    if (!this.mount) return;
    const w = this.mount.clientWidth || window.innerWidth;
    const h = this.mount.clientHeight || window.innerHeight;
    this._applyResponsiveCamera();
    this.renderer.setSize(w, h);
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.resize();
    const tick = (t) => {
      if (!this.running) return;
      const desiredPos = this.targetCamPos.clone();
      if (!this.isTouchDevice && this.targetCamPos.distanceTo(this.baseCamPos) < 0.05) {
        desiredPos.x += this.mouseNdc.x * 0.38;
        desiredPos.y += this.mouseNdc.y * 0.2;
      }
      this.camera.position.lerp(desiredPos, 0.085);
      this.currentLookAt.lerp(this.targetLookAt, 0.095);
      this.camera.lookAt(this.currentLookAt);

      this.screenGlow.intensity = 3.0 + Math.sin(t * 0.008) * 0.22;
      this.dustPoints.rotation.y = t * 0.00008;
      if (this.lampChain) {
        this.lampChain.rotation.z = Math.sin(t * 0.0018) * 0.035;
      }

      this.steamParticles.forEach((p) => {
        const cycle = (t * 0.00042 + p.userData.phase) % 1;
        p.position.y = 0.36 + cycle * 0.56;
        p.position.x = Math.sin(t * 0.0015 + p.userData.phase * 2) * 0.05;
        p.scale.setScalar(0.6 + cycle * 1.15);
        p.material.opacity = Math.sin(cycle * Math.PI) * 0.16;
      });

      this.renderer.render(this.scene, this.camera);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stop() {
    this.running = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }
}

export class BunkerMap3D {
  constructor(mount, floors, onSelectRoom) {
    this.mount = mount;
    this.floors = floors;
    this.onSelectRoom = onSelectRoom;
    this.running = false;
    this.autoRotate = true;
    this.labelsVisible = true;
    this.selectedFloorId = "ALL";
    this.selectedRoomId = floors[1].rooms[0].id;
    this.themeHex = THEME_HEX.green;

    this.yaw = 0.62;
    this.pitch = 0.42;
    this.distance = 21.5;
    this.targetY = 0;
    this.currentY = 0;

    this.pointers = new Map();
    this.dragMoved = false;
    this.lastPinchDist = null;

    this.roomEntries = [];
    this.floorGroups = new Map();
    this.ductMats = [];
    this.raycaster = new THREE.Raycaster();

    this._init();
    this._buildBunker();
    this._bind();
  }

  _init() {
    this.scene = new THREE.Scene();
    const w = this.mount.clientWidth || 640;
    const h = this.mount.clientHeight || 420;
    this.camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 120);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h);
    this.mount.appendChild(this.renderer.domElement);

    this.root = new THREE.Group();
    this.scene.add(this.root);
  }

  _buildBunker() {
    const totalHeight = 13.8;

    this.shaftMat = new THREE.MeshBasicMaterial({
      color: this.themeHex,
      wireframe: true,
      transparent: true,
      opacity: 0.36
    });
    const mainShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.46, totalHeight, 8, 10, true),
      this.shaftMat
    );
    this.root.add(mainShaft);

    const ductCoords = [
      [-5.1, -3.1],
      [5.1, -3.1],
      [-5.1, 3.1],
      [5.1, 3.1]
    ];
    ductCoords.forEach(([x, z]) => {
      const dMat = new THREE.LineBasicMaterial({
        color: this.themeHex,
        transparent: true,
        opacity: 0.22
      });
      this.ductMats.push(dMat);
      const col = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(0.32, totalHeight, 0.32)),
        dMat
      );
      col.position.set(x, 0, z);
      this.root.add(col);
    });

    this.floors.forEach((floor) => {
      const fGroup = new THREE.Group();
      fGroup.position.y = floor.yPos;

      const plateMat = new THREE.LineBasicMaterial({
        color: this.themeHex,
        transparent: true,
        opacity: 0.28
      });
      const plate = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(11.0, 0.08, 7.4)),
        plateMat
      );
      plate.position.y = -0.5;
      fGroup.add(plate);

      const corrPts = [
        new THREE.Vector3(-4.5, -0.45, 0),
        new THREE.Vector3(4.5, -0.45, 0),
        new THREE.Vector3(0, -0.45, -2.9),
        new THREE.Vector3(0, -0.45, 2.9)
      ];
      const corr = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(corrPts), plateMat);
      fGroup.add(corr);

      floor.rooms.forEach((room) => {
        const geo = new THREE.BoxGeometry(room.size[0], room.size[1], room.size[2]);
        const fillMat = new THREE.MeshBasicMaterial({
          color: this.themeHex,
          transparent: true,
          opacity: 0.14
        });
        const mesh = new THREE.Mesh(geo, fillMat);
        mesh.position.set(room.pos[0], 0, room.pos[1]);
        mesh.userData = { roomId: room.id, floorId: floor.id };

        const edgeMat = new THREE.LineBasicMaterial({
          color: this.themeHex,
          transparent: true,
          opacity: 0.88
        });
        const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat);
        mesh.add(edges);

        const { sprite, mat: labelMat } = makeRoomLabelSprite(room.code, room.short);
        sprite.position.set(room.pos[0], room.size[1] * 0.5 + 0.42, room.pos[1]);
        fGroup.add(sprite);

        fGroup.add(mesh);
        this.roomEntries.push({
          room,
          floor,
          mesh,
          fillMat,
          edgeMat,
          sprite,
          labelMat
        });
      });

      this.root.add(fGroup);
      this.floorGroups.set(floor.id, { group: fGroup, plateMat });
    });

    this.refreshHighlights();
  }

  _bind() {
    const dom = this.renderer.domElement;
    dom.style.touchAction = "none";

    dom.addEventListener("pointerdown", (e) => {
      this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.pointers.size === 1) {
        this.dragMoved = false;
        this.lastPinchDist = null;
      }
      dom.setPointerCapture(e.pointerId);
    });

    dom.addEventListener("pointermove", (e) => {
      if (!this.pointers.has(e.pointerId)) return;
      const prev = this.pointers.get(e.pointerId);
      const curr = { x: e.clientX, y: e.clientY };
      this.pointers.set(e.pointerId, curr);

      if (this.pointers.size === 2) {
        const pts = Array.from(this.pointers.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (this.lastPinchDist !== null) {
          const delta = this.lastPinchDist - dist;
          this.distance = Math.max(9.5, Math.min(30, this.distance + delta * 0.04));
        }
        this.lastPinchDist = dist;
        this.dragMoved = true;
        return;
      }

      const dx = curr.x - prev.x;
      const dy = curr.y - prev.y;
      if (Math.abs(dx) + Math.abs(dy) > 3) this.dragMoved = true;
      this.yaw -= dx * 0.008;
      this.pitch = Math.max(-0.55, Math.min(1.18, this.pitch + dy * 0.007));
    });

    const handleUp = (e) => {
      const wasSingle = this.pointers.size === 1;
      this.pointers.delete(e.pointerId);
      if (this.pointers.size < 2) this.lastPinchDist = null;

      if (!wasSingle || this.dragMoved) return;

      const rect = dom.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      this.raycaster.setFromCamera(ndc, this.camera);
      const visibleMeshes = this.roomEntries
        .filter((r) => this.selectedFloorId === "ALL" || r.floor.id === this.selectedFloorId)
        .map((r) => r.mesh);
      const hits = this.raycaster.intersectObjects(visibleMeshes, false);
      if (hits.length > 0) {
        const { roomId, floorId } = hits[0].object.userData;
        this.selectRoom(roomId, floorId);
        this.onSelectRoom(roomId, floorId);
      }
    };

    dom.addEventListener("pointerup", handleUp);
    dom.addEventListener("pointercancel", handleUp);

    dom.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        this.distance = Math.max(9.5, Math.min(30, this.distance + e.deltaY * 0.012));
      },
      { passive: false }
    );

    window.addEventListener("resize", () => this.resize());
  }

  setFloorFilter(floorId) {
    this.selectedFloorId = floorId;
    if (floorId === "ALL") {
      this.targetY = 0;
      this.distance = 21.5;
    } else {
      const fl = this.floors.find((f) => f.id === floorId);
      if (fl) {
        this.targetY = fl.yPos;
        this.distance = 13.0;
      }
    }
    this.refreshHighlights();
  }

  selectRoom(roomId, floorId) {
    this.selectedRoomId = roomId;
    if (this.selectedFloorId === "ALL" && floorId) {
      const fl = this.floors.find((f) => f.id === floorId);
      if (fl) this.targetY = fl.yPos * 0.55;
    }
    this.refreshHighlights();
  }

  setAutoRotate(flag) {
    this.autoRotate = flag;
  }

  setLabelsVisible(flag) {
    this.labelsVisible = flag;
    this.refreshHighlights();
  }

  resetCamera() {
    this.yaw = 0.62;
    this.pitch = 0.42;
    this.distance = this.selectedFloorId === "ALL" ? 21.5 : 13.0;
  }

  setTheme(themeId) {
    this.themeHex = THEME_HEX[themeId] || THEME_HEX.green;
    this.shaftMat.color.setHex(this.themeHex);
    this.ductMats.forEach((m) => m.color.setHex(this.themeHex));
    this.floorGroups.forEach(({ plateMat }) => plateMat.color.setHex(this.themeHex));
    this.refreshHighlights();
  }

  refreshHighlights() {
    const warnHex = 0xff7a33;
    this.floorGroups.forEach(({ plateMat }, flId) => {
      const activeFloor = this.selectedFloorId === "ALL" || this.selectedFloorId === flId;
      plateMat.opacity = activeFloor ? 0.34 : 0.06;
    });

    this.roomEntries.forEach((entry) => {
      const inFocusFloor = this.selectedFloorId === "ALL" || this.selectedFloorId === entry.floor.id;
      const isSelected = entry.room.id === this.selectedRoomId;
      const baseColor = entry.room.alertLevel === "warn" ? warnHex : this.themeHex;

      entry.fillMat.color.setHex(isSelected ? this.themeHex : baseColor);
      entry.edgeMat.color.setHex(isSelected ? this.themeHex : baseColor);
      entry.labelMat.color.setHex(isSelected ? 0xffffff : baseColor);

      if (isSelected) {
        entry.fillMat.opacity = 0.54;
        entry.edgeMat.opacity = 1.0;
      } else if (inFocusFloor) {
        entry.fillMat.opacity = 0.14;
        entry.edgeMat.opacity = 0.78;
      } else {
        entry.fillMat.opacity = 0.02;
        entry.edgeMat.opacity = 0.12;
      }

      const showLabel =
        this.labelsVisible &&
        (isSelected || (this.selectedFloorId !== "ALL" && inFocusFloor));
      entry.sprite.visible = showLabel;
      entry.labelMat.opacity = isSelected ? 1.0 : 0.78;
    });
  }

  resize() {
    if (!this.mount) return;
    const w = this.mount.clientWidth;
    const h = this.mount.clientHeight;
    if (w < 10 || h < 10) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.resize();
    const loop = () => {
      if (!this.running) return;
      if (this.autoRotate && this.pointers.size === 0) {
        this.yaw += 0.0036;
      }
      this.currentY += (this.targetY - this.currentY) * 0.08;
      const cx = Math.cos(this.pitch) * Math.sin(this.yaw) * this.distance;
      const cy = Math.sin(this.pitch) * this.distance + this.currentY;
      const cz = Math.cos(this.pitch) * Math.cos(this.yaw) * this.distance;

      this.camera.position.set(cx, cy, cz);
      this.camera.lookAt(0, this.currentY, 0);
      this.renderer.render(this.scene, this.camera);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    this.running = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }
}