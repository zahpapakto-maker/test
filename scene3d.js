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
  ctx.fillStyle = "#3a2719";
  ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 3) {
    const shade = 45 + Math.sin(y * 0.09) * 10 + (Math.random() * 14 - 7);
    ctx.fillStyle = `rgb(${shade + 16}, ${shade - 2}, ${shade - 18})`;
    ctx.fillRect(0, y, 512, 3);
  }
  ctx.strokeStyle = "rgba(18, 10, 5, 0.25)";
  for (let i = 0; i < 40; i++) {
    ctx.beginPath();
    ctx.moveTo(0, Math.random() * 512);
    ctx.bezierCurveTo(180, Math.random() * 512, 340, Math.random() * 512, 512, Math.random() * 512);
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
  ctx.strokeStyle = "rgba(61, 255, 114, 0.35)";
  ctx.lineWidth = 4;
  ctx.strokeRect(14, 14, 484, 356);
  ctx.fillStyle = "#3dff72";
  ctx.font = "bold 22px monospace";
  ctx.fillText("LARVINIA-OS v4.2 // ГРК-01", 32, 62);
  ctx.fillRect(32, 76, 448, 2);
  ctx.font = "18px monospace";
  const lines = [
    "> [01] ГОСУДАРСТВО И ЛОР",
    "> [02] ВНУТРЕННИЕ ФРАКЦИИ (6)",
    "> [03] 3D-СХЕМА 5 ЯРУСОВ",
    "> [04] ЛИЧНЫЙ СОСТАВ: 320",
    "> [05] ВЕДОМСТВА АППАРАТА",
    "> [06] СЕКТОР ОМЕГА [ЗАКРЫТ]",
    "",
    "НАЖМИТЕ ДЛЯ ВХОДА В ТЕРМИНАЛ_"
  ];
  lines.forEach((line, i) => ctx.fillText(line, 34, 116 + i * 30));
  ctx.fillStyle = "rgba(0, 0, 0, 0.24)";
  for (let y = 0; y < 384; y += 4) ctx.fillRect(0, y, 512, 2);
  return new THREE.CanvasTexture(c);
}

function makeRadioDialTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 160;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#0b1a0c";
  ctx.fillRect(0, 0, 512, 160);
  ctx.strokeStyle = "#48f278";
  ctx.lineWidth = 2;
  ctx.strokeRect(10, 10, 492, 140);
  ctx.fillStyle = "#8dffaa";
  ctx.font = "bold 24px monospace";
  const marks = ["88", "92", "96", "100", "104", "108"];
  marks.forEach((m, i) => {
    const x = 36 + i * 86;
    ctx.fillText(m, x, 58);
    ctx.fillRect(x + 12, 72, 2, 34);
  });
  ctx.fillStyle = "#e0473a";
  ctx.fillRect(240, 22, 5, 116);
  ctx.fillStyle = "#5ee080";
  ctx.font = "18px monospace";
  ctx.fillText("ВОЛНА-7 // ВНЕШНИЙ ЭФИР", 122, 134);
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
  ctx.fillText("ДЕЛО № 00-У", 256, 94);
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

function makeNotebookTexture() {
  const c = document.createElement("canvas");
  c.width = 384;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#2f2923";
  ctx.fillRect(0, 0, 384, 512);
  ctx.fillStyle = "#1c1814";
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
    this.highlightMeshes = new Map();

    this.baseCamPos = new THREE.Vector3(0, 3.85, 5.75);
    this.baseLookAt = new THREE.Vector3(0, 0.72, -0.35);
    this.targetCamPos = this.baseCamPos.clone();
    this.targetLookAt = this.baseLookAt.clone();
    this.currentLookAt = this.baseLookAt.clone();
    this.transitionTimer = null;

    this._initScene();
    this._buildCabinet();
    this._bindEvents();
  }

  _initScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x090806);
    this.scene.fog = new THREE.FogExp2(0x090806, 0.068);

    const w = this.mount.clientWidth || window.innerWidth;
    const h = this.mount.clientHeight || window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 45);
    this.camera.position.copy(this.baseCamPos);
    this.camera.lookAt(this.baseLookAt);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.mount.innerHTML = "";
    this.mount.appendChild(this.renderer.domElement);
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

  _buildCabinet() {
    this.ambientLight = new THREE.AmbientLight(0xd9c7a6, 0.34);
    this.scene.add(this.ambientLight);

    this.lampSpot = new THREE.SpotLight(0xffcf88, 38, 18, Math.PI / 3.1, 0.52, 1.35);
    this.lampSpot.position.set(-3.15, 3.05, -0.75);
    this.lampSpot.target.position.set(-0.3, 0, 0.4);
    this.lampSpot.castShadow = true;
    this.lampSpot.shadow.mapSize.set(1024, 1024);
    this.lampSpot.shadow.bias = -0.0008;
    this.scene.add(this.lampSpot);
    this.scene.add(this.lampSpot.target);

    this.screenGlow = new THREE.PointLight(0x3dff72, 3.4, 5.5, 1.7);
    this.screenGlow.position.set(-0.55, 1.35, -0.05);
    this.scene.add(this.screenGlow);

    this.radioGlow = new THREE.PointLight(0x4eff86, 1.5, 4.2, 1.8);
    this.radioGlow.position.set(2.35, 0.95, 0.1);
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
      bgPlaneMat.color.setHex(0x6e6255);
      bgPlaneMat.needsUpdate = true;
    });

    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(18, 9.6), bgPlaneMat);
    backWall.position.set(0, 2.7, -4.4);
    this.scene.add(backWall);

    const woodMat = new THREE.MeshStandardMaterial({
      map: makeWoodTexture(),
      roughness: 0.72,
      metalness: 0.08
    });

    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.34, 5.0), woodMat);
    deskTop.position.set(0, -0.17, 0.15);
    deskTop.receiveShadow = true;
    this.scene.add(deskTop);

    const matBlotter = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 0.03, 2.7),
      new THREE.MeshStandardMaterial({ color: 0x1e2c21, roughness: 0.92 })
    );
    matBlotter.position.set(-0.1, 0.015, 0.8);
    matBlotter.receiveShadow = true;
    this.scene.add(matBlotter);

    const termGroup = new THREE.Group();
    termGroup.position.set(-0.55, 0, -0.92);
    termGroup.rotation.y = 0.08;
    const caseMat = new THREE.MeshStandardMaterial({ color: 0x353730, roughness: 0.56, metalness: 0.42 });
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x181a16, roughness: 0.6, metalness: 0.5 });

    const crtBase = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.24, 1.85), caseMat);
    crtBase.position.set(0, 0.12, 0.08);
    crtBase.castShadow = true;
    crtBase.receiveShadow = true;
    termGroup.add(crtBase);

    const crtBody = new THREE.Mesh(new THREE.BoxGeometry(2.25, 1.65, 1.55), caseMat);
    crtBody.position.set(0, 1.06, -0.04);
    crtBody.castShadow = true;
    crtBody.receiveShadow = true;
    termGroup.add(crtBody);

    const crtBack = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.15, 0.72), darkMetal);
    crtBack.position.set(0, 1.02, -0.95);
    crtBack.castShadow = true;
    termGroup.add(crtBack);

    const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.96, 1.34, 0.12), darkMetal);
    bezel.position.set(0, 1.12, 0.72);
    termGroup.add(bezel);

    const screenMat = new THREE.MeshStandardMaterial({
      map: makeTerminalScreenTexture(),
      emissive: 0x1d7536,
      emissiveMap: makeTerminalScreenTexture(),
      emissiveIntensity: 0.95,
      roughness: 0.22
    });
    const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.76, 1.16), screenMat);
    screenPlane.position.set(0, 1.12, 0.79);
    termGroup.add(screenPlane);

    const keyboard = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.12, 0.68), caseMat);
    keyboard.position.set(0, 0.09, 1.18);
    keyboard.rotation.x = 0.11;
    keyboard.castShadow = true;
    termGroup.add(keyboard);

    this.scene.add(termGroup);
    this._registerInteractive(
      termGroup,
      "terminal",
      "[ЛКМ] ТЕРМИНАЛ ЛРВ-57 — АРХИВ, ФРАКЦИИ, 3D-КАРТА И СЕКТОР ОМЕГА",
      new THREE.Vector3(-0.45, 1.45, 1.85),
      new THREE.Vector3(-0.55, 1.08, -0.85)
    );

    const radioGroup = new THREE.Group();
    radioGroup.position.set(2.35, 0, -0.75);
    radioGroup.rotation.y = -0.32;
    const radioCaseMat = new THREE.MeshStandardMaterial({ color: 0x2f352a, roughness: 0.58, metalness: 0.45 });

    const rBody = new THREE.Mesh(new THREE.BoxGeometry(1.88, 1.12, 1.18), radioCaseMat);
    rBody.position.set(0, 0.56, 0);
    rBody.castShadow = true;
    rBody.receiveShadow = true;
    radioGroup.add(rBody);

    const dialTex = makeRadioDialTexture();
    const dialFace = new THREE.Mesh(
      new THREE.PlaneGeometry(1.18, 0.36),
      new THREE.MeshStandardMaterial({ map: dialTex, emissive: 0x279c47, emissiveMap: dialTex, emissiveIntensity: 0.85 })
    );
    dialFace.position.set(0.2, 0.74, 0.6);
    radioGroup.add(dialFace);

    const grill = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.82, 0.04), darkMetal);
    grill.position.set(-0.62, 0.56, 0.59);
    radioGroup.add(grill);

    for (let i = 0; i < 2; i++) {
      const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.12, 18), darkMetal);
      knob.rotation.x = Math.PI / 2;
      knob.position.set(-0.04 + i * 0.48, 0.3, 0.63);
      radioGroup.add(knob);
    }

    const antenna = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.028, 2.0, 10),
      new THREE.MeshStandardMaterial({ color: 0x9aa097, metalness: 0.85, roughness: 0.25 })
    );
    antenna.position.set(0.75, 1.95, -0.35);
    antenna.rotation.z = -0.08;
    radioGroup.add(antenna);

    this.scene.add(radioGroup);
    this._registerInteractive(
      radioGroup,
      "radio",
      "[ЛКМ] РАДИОПОСТ «ВОЛНА-7» — ПЕРЕХВАТ СИГНАЛОВ С ПУСТОШИ",
      new THREE.Vector3(1.65, 1.32, 1.75),
      new THREE.Vector3(2.3, 0.62, -0.7)
    );

    const charterGroup = new THREE.Group();
    charterGroup.position.set(-2.35, 0.04, 1.02);
    charterGroup.rotation.y = 0.24;

    const folderMat = new THREE.MeshStandardMaterial({ map: makeFolderTexture(), roughness: 0.85 });
    const folderSide = new THREE.MeshStandardMaterial({ color: 0xa48958, roughness: 0.88 });
    const folderMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.52, 0.08, 1.92),
      [folderSide, folderSide, folderMat, folderSide, folderSide, folderSide]
    );
    folderMesh.castShadow = true;
    folderMesh.receiveShadow = true;
    charterGroup.add(folderMesh);

    const papersEdge = new THREE.Mesh(
      new THREE.BoxGeometry(1.44, 0.05, 1.84),
      new THREE.MeshStandardMaterial({ color: 0xe7dcc2, roughness: 0.9 })
    );
    papersEdge.position.set(0.02, 0.01, 0.02);
    charterGroup.add(papersEdge);

    this.scene.add(charterGroup);
    this._registerInteractive(
      charterGroup,
      "charter",
      "[ЛКМ] ПАПКА «ВРЕМЕННЫЙ УСТАВ ФУЛ» — 6 ГЛАВ, 18 СТАТЕЙ",
      new THREE.Vector3(-2.1, 2.35, 2.25),
      new THREE.Vector3(-2.35, 0.05, 1.0)
    );

    const nbGroup = new THREE.Group();
    nbGroup.position.set(1.55, 0.05, 1.15);
    nbGroup.rotation.y = -0.22;

    const nbTopMat = new THREE.MeshStandardMaterial({ map: makeNotebookTexture(), roughness: 0.82 });
    const nbSideMat = new THREE.MeshStandardMaterial({ color: 0xd9cbb0, roughness: 0.9 });
    const nbCover = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 0.1, 1.56),
      [nbSideMat, darkMetal, nbTopMat, darkMetal, nbSideMat, nbSideMat]
    );
    nbCover.castShadow = true;
    nbCover.receiveShadow = true;
    nbGroup.add(nbCover);

    const pen = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 1.15, 10),
      new THREE.MeshStandardMaterial({ color: 0x202736, metalness: 0.4, roughness: 0.35 })
    );
    pen.rotation.z = Math.PI / 2;
    pen.rotation.y = 0.35;
    pen.position.set(0.18, 0.08, 0.36);
    pen.castShadow = true;
    nbGroup.add(pen);

    this.scene.add(nbGroup);
    this._registerInteractive(
      nbGroup,
      "notebook",
      "[ЛКМ] СЛУЖЕБНЫЙ БЛОКНОТ — ЗАМЕТКИ АРХИВАРИУСА И ЛИЧНЫЕ ЗАПИСИ",
      new THREE.Vector3(1.45, 2.25, 2.35),
      new THREE.Vector3(1.55, 0.05, 1.15)
    );

    const lampGroup = new THREE.Group();
    lampGroup.position.set(-3.45, 0, -1.05);
    lampGroup.rotation.y = 0.45;
    const brassMat = new THREE.MeshStandardMaterial({ color: 0x9b7e3e, metalness: 0.78, roughness: 0.3 });
    const shadeMat = new THREE.MeshStandardMaterial({ color: 0x1b4d2b, roughness: 0.45, metalness: 0.25 });

    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.12, 24), brassMat);
    lampBase.position.y = 0.06;
    lampBase.castShadow = true;
    lampGroup.add(lampBase);

    const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, 1.95, 14), brassMat);
    lampStem.position.set(0, 1.02, 0);
    lampStem.castShadow = true;
    lampGroup.add(lampStem);

    const lampArm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.75, 12), brassMat);
    lampArm.position.set(0.28, 1.96, 0.18);
    lampArm.rotation.z = -1.1;
    lampArm.rotation.y = -0.3;
    lampGroup.add(lampArm);

    const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.44, 24, 1, true), shadeMat);
    lampShade.position.set(0.52, 1.9, 0.28);
    lampShade.rotation.z = -0.22;
    lampShade.castShadow = true;
    lampGroup.add(lampShade);

    this.lampBulbMat = new THREE.MeshStandardMaterial({
      color: 0xfff0cc,
      emissive: 0xffc66e,
      emissiveIntensity: 2.2
    });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), this.lampBulbMat);
    bulb.position.set(0.52, 1.78, 0.28);
    lampGroup.add(bulb);

    this.scene.add(lampGroup);
    this._registerInteractive(
      lampGroup,
      "lamp",
      "[ЛКМ] НАСТОЛЬНАЯ ЛАМПА — ВКЛЮЧИТЬ / ВЫКЛЮЧИТЬ СВЕТ",
      this.baseCamPos,
      this.baseLookAt
    );

    const mug = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.2, 0.36, 18),
      new THREE.MeshStandardMaterial({ color: 0x706c64, roughness: 0.55, metalness: 0.2 })
    );
    mug.position.set(3.45, 0.18, 0.85);
    mug.castShadow = true;
    this.scene.add(mug);

    const dustCount = 90;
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
      new THREE.PointsMaterial({ color: 0xffe4b5, size: 0.032, transparent: true, opacity: 0.35 })
    );
    this.scene.add(this.dustPoints);
  }

  _bindEvents() {
    const dom = this.renderer.domElement;

    dom.addEventListener("pointermove", (e) => {
      const rect = dom.getBoundingClientRect();
      this.mouseNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.mouseNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this._updateHover();
    });

    dom.addEventListener("click", () => {
      if (!this.hoveredAction) return;
      if (this.hoveredAction === "lamp") {
        this.callbacks.onToggleLamp();
        return;
      }
      this.focusAndOpen(this.hoveredAction);
    });

    window.addEventListener("resize", () => this.resize());
  }

  _updateHover() {
    this.raycaster.setFromCamera(this.mouseNdc, this.camera);
    const hits = this.raycaster.intersectObjects(this.interactables, false);
    if (hits.length > 0) {
      const hit = hits[0].object;
      const action = hit.userData.action;
      if (this.hoveredAction !== action) {
        this.hoveredAction = action;
        this.renderer.domElement.style.cursor = "pointer";
        this.callbacks.onHover(hit.userData.label, true);
      }
    } else if (this.hoveredAction) {
      this.hoveredAction = null;
      this.renderer.domElement.style.cursor = "default";
      this.callbacks.onHover("НАВЕДИТЕ НА ПРЕДМЕТ НА СТОЛЕ И НАЖМИТЕ ДЛЯ ВЗАИМОДЕЙСТВИЯ", false);
    }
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
      this.callbacks.onSelect(action);
    }, 340);
  }

  resetCamera() {
    if (this.transitionTimer) clearTimeout(this.transitionTimer);
    this.targetCamPos.copy(this.baseCamPos);
    this.targetLookAt.copy(this.baseLookAt);
  }

  setLamp(isOn) {
    this.lampOn = isOn;
    this.lampSpot.intensity = isOn ? 38 : 0;
    this.ambientLight.intensity = isOn ? 0.34 : 0.08;
    this.lampBulbMat.emissiveIntensity = isOn ? 2.2 : 0.0;
    this.dustPoints.material.opacity = isOn ? 0.35 : 0.08;
  }

  setPhosphorTheme(themeId) {
    const hex = THEME_HEX[themeId] || THEME_HEX.green;
    this.screenGlow.color.setHex(hex);
  }

  resize() {
    if (!this.mount) return;
    const w = this.mount.clientWidth || window.innerWidth;
    const h = this.mount.clientHeight || window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.resize();
    const tick = (t) => {
      if (!this.running) return;
      const desiredPos = this.targetCamPos.clone();
      if (this.targetCamPos.distanceTo(this.baseCamPos) < 0.05) {
        desiredPos.x += this.mouseNdc.x * 0.42;
        desiredPos.y += this.mouseNdc.y * 0.22;
      }
      this.camera.position.lerp(desiredPos, 0.085);
      this.currentLookAt.lerp(this.targetLookAt, 0.095);
      this.camera.lookAt(this.currentLookAt);

      this.screenGlow.intensity = 3.1 + Math.sin(t * 0.008) * 0.25;
      this.dustPoints.rotation.y = t * 0.00008;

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
    this.selectedFloorId = "ALL";
    this.selectedRoomId = floors[1].rooms[0].id;
    this.themeHex = THEME_HEX.green;

    this.yaw = 0.62;
    this.pitch = 0.46;
    this.distance = 17.5;
    this.targetY = 0;
    this.currentY = 0;
    this.dragging = false;
    this.dragMoved = false;
    this.lastPtr = { x: 0, y: 0 };

    this.roomEntries = [];
    this.floorGroups = new Map();
    this.raycaster = new THREE.Raycaster();

    this._init();
    this._buildBunker();
    this._bind();
  }

  _init() {
    this.scene = new THREE.Scene();
    const w = this.mount.clientWidth || 640;
    const h = this.mount.clientHeight || 420;
    this.camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h);
    this.mount.appendChild(this.renderer.domElement);

    this.root = new THREE.Group();
    this.scene.add(this.root);
  }

  _buildBunker() {
    this.shaftMat = new THREE.MeshBasicMaterial({
      color: this.themeHex,
      wireframe: true,
      transparent: true,
      opacity: 0.34
    });
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 11.4, 8, 8, true), this.shaftMat);
    this.root.add(shaft);

    this.floors.forEach((floor) => {
      const fGroup = new THREE.Group();
      fGroup.position.y = floor.yPos;

      const plateEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(10.8, 0.08, 7.2));
      const plateMat = new THREE.LineBasicMaterial({
        color: this.themeHex,
        transparent: true,
        opacity: 0.25
      });
      const plate = new THREE.LineSegments(plateEdges, plateMat);
      plate.position.y = -0.5;
      fGroup.add(plate);

      const corrGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-4.2, -0.45, 0),
        new THREE.Vector3(4.2, -0.45, 0),
        new THREE.Vector3(0, -0.45, -2.5),
        new THREE.Vector3(0, -0.45, 2.5)
      ]);
      const corrLines = new THREE.LineSegments(corrGeo, plateMat);
      fGroup.add(corrLines);

      floor.rooms.forEach((room) => {
        const geo = new THREE.BoxGeometry(room.size[0], room.size[1], room.size[2]);
        const fillMat = new THREE.MeshBasicMaterial({
          color: this.themeHex,
          transparent: true,
          opacity: 0.12
        });
        const mesh = new THREE.Mesh(geo, fillMat);
        mesh.position.set(room.pos[0], 0, room.pos[1]);
        mesh.userData = { roomId: room.id, floorId: floor.id };

        const edgeMat = new THREE.LineBasicMaterial({
          color: this.themeHex,
          transparent: true,
          opacity: 0.85
        });
        const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat);
        mesh.add(edges);

        fGroup.add(mesh);
        this.roomEntries.push({
          room,
          floor,
          mesh,
          fillMat,
          edgeMat,
          plateMat
        });
      });

      this.root.add(fGroup);
      this.floorGroups.set(floor.id, { group: fGroup, plateMat });
    });

    this.refreshHighlights();
  }

  _bind() {
    const dom = this.renderer.domElement;

    dom.addEventListener("pointerdown", (e) => {
      this.dragging = true;
      this.dragMoved = false;
      this.lastPtr = { x: e.clientX, y: e.clientY };
      dom.setPointerCapture(e.pointerId);
    });

    dom.addEventListener("pointermove", (e) => {
      if (!this.dragging) return;
      const dx = e.clientX - this.lastPtr.x;
      const dy = e.clientY - this.lastPtr.y;
      if (Math.abs(dx) + Math.abs(dy) > 3) this.dragMoved = true;
      this.yaw -= dx * 0.008;
      this.pitch = Math.max(-0.55, Math.min(1.18, this.pitch + dy * 0.007));
      this.lastPtr = { x: e.clientX, y: e.clientY };
    });

    dom.addEventListener("pointerup", (e) => {
      this.dragging = false;
      if (this.dragMoved) return;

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
    });

    dom.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        this.distance = Math.max(9.5, Math.min(25, this.distance + e.deltaY * 0.01));
      },
      { passive: false }
    );

    window.addEventListener("resize", () => this.resize());
  }

  setFloorFilter(floorId) {
    this.selectedFloorId = floorId;
    if (floorId === "ALL") {
      this.targetY = 0;
      this.distance = 17.5;
    } else {
      const fl = this.floors.find((f) => f.id === floorId);
      if (fl) {
        this.targetY = fl.yPos;
        this.distance = 12.8;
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

  resetCamera() {
    this.yaw = 0.62;
    this.pitch = 0.46;
    this.distance = this.selectedFloorId === "ALL" ? 17.5 : 12.8;
  }

  setTheme(themeId) {
    this.themeHex = THEME_HEX[themeId] || THEME_HEX.green;
    this.shaftMat.color.setHex(this.themeHex);
    this.floorGroups.forEach(({ plateMat }) => plateMat.color.setHex(this.themeHex));
    this.roomEntries.forEach((entry) => {
      entry.fillMat.color.setHex(this.themeHex);
      entry.edgeMat.color.setHex(this.themeHex);
    });
    this.refreshHighlights();
  }

  refreshHighlights() {
    this.floorGroups.forEach(({ plateMat }, flId) => {
      const activeFloor = this.selectedFloorId === "ALL" || this.selectedFloorId === flId;
      plateMat.opacity = activeFloor ? 0.34 : 0.06;
    });

    this.roomEntries.forEach((entry) => {
      const inFocusFloor = this.selectedFloorId === "ALL" || this.selectedFloorId === entry.floor.id;
      const isSelected = entry.room.id === this.selectedRoomId;
      if (isSelected) {
        entry.fillMat.opacity = 0.52;
        entry.edgeMat.opacity = 1.0;
      } else if (inFocusFloor) {
        entry.fillMat.opacity = 0.12;
        entry.edgeMat.opacity = 0.72;
      } else {
        entry.fillMat.opacity = 0.02;
        entry.edgeMat.opacity = 0.12;
      }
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
      if (this.autoRotate && !this.dragging) {
        this.yaw += 0.0038;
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