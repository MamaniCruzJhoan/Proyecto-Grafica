// Estado del juego
const gameState = {
    mode: 'exterior', // 'exterior' o 'interior'
    nearDoor: false,
    autoRotate: false
};

// Galería de imágenes
const galleryImages = [
    {
        title: 'Edificio Principal',
        url: 'D:/Grafica/investigacion 4TO Parcial F/Image/Edificio CEA.png',
        description: 'Entrada principal del CEA-CATAVI'
    },
    {
        title: 'Taller de Sastrería',
        url: '"D:/Grafica/investigacion 4TO Parcial F/Image/taller de sastereria.jpg"',
        description: 'Proyectos en clase de corte y confección'
    },
    {
        title: 'Feria de Electrónica',
        url: '"D:/Grafica/investigacion 4TO Parcial F/Image/elect.jpg"',
        description: 'Práctica con Arduino y robótica'
    },
    {
        title: 'Cocina de Gastronomía',
        url: 'D:/Grafica/investigacion 4TO Parcial F/Image/gastro.jpg',
        description: 'Clases de cocina profesional'
    },
    {
        title: 'Taller de Electricidad',
        url: 'D:/Grafica/investigacion 4TO Parcial F/Image/electricidad.jpg',
        description: 'Instalaciones eléctricas'
    },
    {
        title: 'Aula de Primaria',
        url: 'D:/Grafica/investigacion 4TO Parcial F/Image/primaria.jpg',
        description: 'Educación integral'
    },
    {
        title: 'Aula de Secundaria',
        url: 'D:/Grafica/investigacion 4TO Parcial F/Image/secundaria.jpg',
        description: 'Bachillerato humanístico'
    },
    {
        title: 'Taller de Mecánica',
        url: 'D:/Grafica/investigacion 4TO Parcial F/Image/mecanica.jpg',
        description: 'Reparación automotriz'
    },
    {
        title: 'Graduación 2024',
        url: 'D:/Grafica/investigacion 4TO Parcial F/Image/graduacion.jpg',
        description: 'Ceremonia de graduación'
    }
];

// Información de las áreas
const areaInfo = {
    'edificio-principal': {
        title: 'Edificio Principal CEA-CATAVI',
        description: 'Centro administrativo y académico. Aquí encontrarás dirección, secretaría, salas de profesores y aulas polivalentes.',
        features: ['Administración', 'Biblioteca', 'Aulas multimedia', 'Oficinas']
    },
    'sastreria': {
        title: 'Taller de Sastrería',
        description: 'Nivel Técnico Medio. Aprende corte y confección, diseño de prendas, patronaje y más.',
        features: ['Máquinas de coser', 'Sala de diseño', 'Taller práctico', 'Duración: 1 semestre']
    },
    'electronica': {
        title: 'Laboratorio de Electrónica',
        description: 'Carrera técnica de 4 semestres. Arduino, robótica, circuitos digitales y análogos.',
        features: ['Arduino y robótica', 'Laboratorio equipado', 'Proyectos prácticos', 'Duración: 2 años']
    },
    'gastronomia': {
        title: 'Área de Gastronomía',
        description: 'Cocina tradicional y moderna, repostería, nutrición y gestión de restaurantes.',
        features: ['Cocina equipada', 'Repostería', 'Prácticas', 'Duración: 4 semestres']
    },
    'electricidad': {
        title: 'Taller de Electricidad',
        description: 'Instalaciones eléctricas residenciales e industriales, domótica y seguridad.',
        features: ['Circuitos', 'Normativas', 'Domótica', 'Duración: 8 meses']
    },
    'primaria': {
        title: 'Educación Primaria',
        description: 'Educación humanística de 1ro a 6to grado con enfoque integral.',
        features: ['Grados 1-6', 'Educación gratuita', 'Formación integral', 'Horarios flexibles']
    },
    'secundaria': {
        title: 'Educación Secundaria',
        description: 'Bachillerato con enfoque humanístico. Mañana, tarde y noche.',
        features: ['Tres horarios', 'Adultos +18', 'Bono bachiller', 'Certificado válido']
    },
    'mecanica': {
        title: 'Taller de Mecánica Automotriz',
        description: 'Diagnóstico, reparación y mantenimiento de vehículos. Formación práctica.',
        features: ['Motores', 'Frenos', 'Electrónica auto', 'Duración: 9 meses']
    }
};

// Variables globales
let scene, camera, renderer;
let buildings = [];
let player = {
    position: new THREE.Vector3(0, 1.6, 50),
    velocity: new THREE.Vector3(),
    rotation: 0,
    speed: 0.4
};

const keys = {
    w: false,
    a: false,
    s: false,
    d: false,
    e: false
};

let mouseX = 0, mouseY = 0;
let prevMouseX = 0;
let mainBuilding;

// Inicializar
function init() {
    const container = document.getElementById('container');

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb);
    scene.fog = new THREE.Fog(0x87ceeb, 50, 200);

    camera = new THREE.PerspectiveCamera(
        75,
        container.clientWidth / container.clientHeight,
        0.1,
        500
    );
    camera.position.copy(player.position);

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    setupLighting();
    setupMaterials();
    createGround();
    createMainBuilding();
    createPaths();
    createTrees();
    setupEventListeners();
    animate();
}

function setupLighting() {
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 0.8);
    sunLight.position.set(50, 50, 50);
    sunLight.castShadow = true;
    sunLight.shadow.camera.left = -80;
    sunLight.shadow.camera.right = 80;
    sunLight.shadow.camera.top = 80;
    sunLight.shadow.camera.bottom = -80;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    scene.add(sunLight);
}

function setupMaterials() {
    window.materials = {
        yellow: new THREE.MeshStandardMaterial({ color: 0xd4a144 }),
        red: new THREE.MeshStandardMaterial({ color: 0xc93a3a }),
        gray: new THREE.MeshStandardMaterial({ color: 0x6b6b6b }),
        green: new THREE.MeshStandardMaterial({ color: 0x4a7c59 }),
        blue: new THREE.MeshStandardMaterial({ color: 0x4a7cb8 }),
        orange: new THREE.MeshStandardMaterial({ color: 0xff8844 }),
        purple: new THREE.MeshStandardMaterial({ color: 0x8b4fff }),
        window: new THREE.MeshStandardMaterial({ 
            color: 0x2a3a4a,
            metalness: 0.8,
            roughness: 0.2
        }),
        door: new THREE.MeshStandardMaterial({ color: 0x3d2817 }),
        frame: new THREE.MeshStandardMaterial({ color: 0x8b5a2b }),
        grass: new THREE.MeshStandardMaterial({ color: 0x4a7c59 }),
        path: new THREE.MeshStandardMaterial({ color: 0x9b8b7e })
    };
}

function createGround() {
    const groundGeometry = new THREE.PlaneGeometry(200, 200);
    const ground = new THREE.Mesh(groundGeometry, materials.grass);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);
}

function createTextSign(text, color) {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 100px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);
    
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 4;
    ctx.strokeText(text, canvas.width / 2, canvas.height / 2);
    
    const texture = new THREE.CanvasTexture(canvas);
    return new THREE.MeshStandardMaterial({ map: texture });
}

function createMainBuilding() {
    mainBuilding = new THREE.Group();
    
    // Base concrete
    const baseGeometry = new THREE.BoxGeometry(16, 1.5, 4);
    const base = new THREE.Mesh(baseGeometry, materials.gray);
    base.position.y = 0.75;
    base.castShadow = true;
    base.receiveShadow = true;
    mainBuilding.add(base);

    // Left section
    const leftWallGeometry = new THREE.BoxGeometry(5, 5, 4);
    const leftWall = new THREE.Mesh(leftWallGeometry, materials.yellow);
    leftWall.position.set(-5.5, 3.25, 0);
    leftWall.castShadow = true;
    mainBuilding.add(leftWall);

    // Left roof
    const leftRoofGeometry = new THREE.ConeGeometry(3.8, 2, 4);
    const leftRoof = new THREE.Mesh(leftRoofGeometry, materials.red);
    leftRoof.position.set(-5.5, 6.75, 0);
    leftRoof.rotation.y = Math.PI / 4;
    leftRoof.castShadow = true;
    mainBuilding.add(leftRoof);

    // Right section
    const rightWall = new THREE.Mesh(leftWallGeometry, materials.yellow);
    rightWall.position.set(5.5, 3.25, 0);
    rightWall.castShadow = true;
    mainBuilding.add(rightWall);

    // Right roof
    const rightRoof = new THREE.Mesh(leftRoofGeometry, materials.red);
    rightRoof.position.set(5.5, 6.75, 0);
    rightRoof.rotation.y = Math.PI / 4;
    rightRoof.castShadow = true;
    mainBuilding.add(rightRoof);

    // Center section (taller)
    const centerWallGeometry = new THREE.BoxGeometry(5, 7, 4);
    const centerWall = new THREE.Mesh(centerWallGeometry, materials.yellow);
    centerWall.position.set(0, 4.25, 0);
    centerWall.castShadow = true;
    mainBuilding.add(centerWall);

    // Center roof
    const centerRoofGeometry = new THREE.ConeGeometry(3.8, 2.5, 4);
    const centerRoof = new THREE.Mesh(centerRoofGeometry, materials.red);
    centerRoof.position.set(0, 8.5, 0);
    centerRoof.rotation.y = Math.PI / 4;
    centerRoof.castShadow = true;
    mainBuilding.add(centerRoof);

    // Windows function
    const createWindow = (x, y, z) => {
        const windowGroup = new THREE.Group();
        
        const frame = new THREE.Mesh(
            new THREE.BoxGeometry(0.9, 1.1, 0.1),
            materials.frame
        );
        windowGroup.add(frame);
        
        const glass = new THREE.Mesh(
            new THREE.BoxGeometry(0.75, 0.95, 0.05),
            materials.window
        );
        glass.position.z = 0.03;
        windowGroup.add(glass);
        
        // Cross bars
        const barH = new THREE.Mesh(
            new THREE.BoxGeometry(0.75, 0.05, 0.06),
            materials.frame
        );
        barH.position.z = 0.06;
        windowGroup.add(barH);
        
        const barV = new THREE.Mesh(
            new THREE.BoxGeometry(0.05, 0.95, 0.06),
            materials.frame
        );
        barV.position.z = 0.06;
        windowGroup.add(barV);
        
        windowGroup.position.set(x, y, z);
        return windowGroup;
    };

    // Left section windows
    mainBuilding.add(createWindow(-6.5, 4.5, 2.05));
    mainBuilding.add(createWindow(-4.5, 4.5, 2.05));
    mainBuilding.add(createWindow(-6.5, 2.5, 2.05));
    mainBuilding.add(createWindow(-4.5, 2.5, 2.05));

    // Right section windows
    mainBuilding.add(createWindow(4.5, 4.5, 2.05));
    mainBuilding.add(createWindow(6.5, 4.5, 2.05));
    mainBuilding.add(createWindow(4.5, 2.5, 2.05));
    mainBuilding.add(createWindow(6.5, 2.5, 2.05));

    // Large arched window
    const archShape = new THREE.Shape();
    archShape.moveTo(-1, 0);
    archShape.lineTo(-1, 1.5);
    archShape.quadraticCurveTo(-1, 2.5, 0, 2.5);
    archShape.quadraticCurveTo(1, 2.5, 1, 1.5);
    archShape.lineTo(1, 0);
    archShape.lineTo(-1, 0);

    const archGeometry = new THREE.ShapeGeometry(archShape);
    const archWindow = new THREE.Mesh(archGeometry, materials.window);
    archWindow.position.set(0, 5.5, 2.01);
    mainBuilding.add(archWindow);

    const archFrame = new THREE.Mesh(
        new THREE.TorusGeometry(1.3, 0.08, 16, 32, Math.PI),
        materials.frame
    );
    archFrame.position.set(0, 5.5, 2.05);
    archFrame.rotation.x = Math.PI / 2;
    mainBuilding.add(archFrame);

    // Door
    const doorGeometry = new THREE.BoxGeometry(1.5, 2, 0.1);
    const door = new THREE.Mesh(doorGeometry, materials.door);
    door.position.set(0, 2, 2.05);
    door.userData = { isDoor: true };
    mainBuilding.add(door);

    const doorFrame = new THREE.Mesh(
        new THREE.BoxGeometry(1.7, 2.2, 0.15),
        materials.frame
    );
    doorFrame.position.set(0, 2, 2.02);
    mainBuilding.add(doorFrame);

    // Door cross
    const doorBarH = new THREE.Mesh(
        new THREE.BoxGeometry(1.5, 0.08, 0.12),
        materials.frame
    );
    doorBarH.position.set(0, 2, 2.1);
    mainBuilding.add(doorBarH);

    const doorBarV = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 2, 0.12),
        materials.frame
    );
    doorBarV.position.set(0, 2, 2.1);
    mainBuilding.add(doorBarV);

    // CEA-CATAVI Sign
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    
    // Background
    ctx.fillStyle = '#d4a144';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Text
    ctx.fillStyle = '#1a1a1a';
    ctx.font = 'bold 140px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('CEA-CATAVI', canvas.width / 2, canvas.height / 2);
    
    // Add text outline
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 4;
    ctx.strokeText('CEA-CATAVI', canvas.width / 2, canvas.height / 2);
    
    const signTexture = new THREE.CanvasTexture(canvas);
    signTexture.needsUpdate = true;
    
    const signMaterial = new THREE.MeshStandardMaterial({ 
        map: signTexture,
        transparent: false
    });
    
    const signGeometry = new THREE.BoxGeometry(4, 0.8, 0.1);
    const sign = new THREE.Mesh(signGeometry, signMaterial);
    sign.position.set(0, 4, 2.06);
    mainBuilding.add(sign);
    
    // Sign border/frame
    const signBorderGeometry = new THREE.BoxGeometry(4.2, 1, 0.15);
    const signBorder = new THREE.Mesh(signBorderGeometry, materials.frame);
    signBorder.position.set(0, 4, 2.03);
    mainBuilding.add(signBorder);

    mainBuilding.position.set(0, 0, 0);
    mainBuilding.userData = { info: 'edificio-principal' };
    scene.add(mainBuilding);
}

function createPaths() {
    const pathGeometry = new THREE.PlaneGeometry(6, 80);
    const pathMain = new THREE.Mesh(pathGeometry, materials.path);
    pathMain.rotation.x = -Math.PI / 2;
    pathMain.position.set(0, 0.01, 20);
    pathMain.receiveShadow = true;
    scene.add(pathMain);
}

function createTree(x, z) {
    const treeGroup = new THREE.Group();
    
    const trunkGeometry = new THREE.CylinderGeometry(0.2, 0.3, 2, 8);
    const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x4a3520 });
    const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
    trunk.position.y = 1;
    trunk.castShadow = true;
    treeGroup.add(trunk);
    
    const foliageGeometry = new THREE.ConeGeometry(1.5, 4, 8);
    const foliageMaterial = new THREE.MeshStandardMaterial({ color: 0x2d5016 });
    const foliage = new THREE.Mesh(foliageGeometry, foliageMaterial);
    foliage.position.y = 3.5;
    foliage.castShadow = true;
    treeGroup.add(foliage);
    
    treeGroup.position.set(x, 0, z);
    return treeGroup;
}

function createTrees() {
    for (let i = 0; i < 20; i++) {
        const angle = (i / 20) * Math.PI * 2;
        const radius = 35 + Math.random() * 10;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        
        // Evitar árboles en el camino principal (x cercano a 0, z entre -10 y 50)
        if (Math.abs(x) > 8 || z < -10 || z > 50) {
            scene.add(createTree(x, z));
        }
    }

    scene.add(createTree(-15, 10));
    scene.add(createTree(15, 10));
    scene.add(createTree(-20, -5));
    scene.add(createTree(20, -5));
}

function setupEventListeners() {
    // Keyboard events
    window.addEventListener('keydown', (e) => {
        const key = e.key.toLowerCase();
        if (keys.hasOwnProperty(key)) {
            keys[key] = true;
        }
        
        // Prevent default behavior for movement keys
        if (['w', 'a', 's', 'd', ' '].includes(key)) {
            e.preventDefault();
        }
    });

    window.addEventListener('keyup', (e) => {
        const key = e.key.toLowerCase();
        if (keys.hasOwnProperty(key)) {
            keys[key] = false;
        }
    });

    // Mouse movement
    let isMouseLocked = false;
    
    renderer.domElement.addEventListener('click', () => {
        renderer.domElement.requestPointerLock();
    });

    document.addEventListener('pointerlockchange', () => {
        isMouseLocked = document.pointerLockElement === renderer.domElement;
    });

    document.addEventListener('mousemove', (event) => {
        if (!isMouseLocked) return;
        
        mouseX = event.movementX * 0.002;
    });

    // Click to show mission/vision (when not in pointer lock)
    renderer.domElement.addEventListener('click', (event) => {
        if (!isMouseLocked && gameState.mode === 'exterior' && !gameState.nearDoor) {
            showMissionPanel();
        }
    });

    // Resize
    window.addEventListener('resize', () => {
        const container = document.getElementById('container');
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
}

function updatePlayer() {
    // Rotation based on mouse delta
    player.rotation += mouseX;
    mouseX *= 0.8; // Decay

    // Movement
    const moveVector = new THREE.Vector3();
    
    if (keys.w) moveVector.z -= 1;
    if (keys.s) moveVector.z += 1;
    if (keys.a) moveVector.x -= 1;
    if (keys.d) moveVector.x += 1;

    if (moveVector.length() > 0) {
        moveVector.normalize();
        moveVector.applyAxisAngle(new THREE.Vector3(0, 1, 0), player.rotation);
        moveVector.multiplyScalar(player.speed);
        
        player.position.add(moveVector);
    }

    // Update camera
    camera.position.copy(player.position);
    camera.rotation.y = player.rotation;

    // Check distance to door
    const distanceToDoor = player.position.distanceTo(new THREE.Vector3(0, 1.6, 2));
    
    if (distanceToDoor < 5 && gameState.mode === 'exterior') {
        gameState.nearDoor = true;
        document.getElementById('enterPrompt').style.display = 'block';
        
        if (keys.e) {
            enterBuilding();
            keys.e = false; // Reset key state
        }
    } else {
        gameState.nearDoor = false;
        document.getElementById('enterPrompt').style.display = 'none';
    }
}

function enterBuilding() {
    gameState.mode = 'interior';
    document.getElementById('enterPrompt').style.display = 'none';
    
    // Clear exterior scene
    while(scene.children.length > 0) { 
        scene.remove(scene.children[0]); 
    }
    
    // Reset player position for interior
    player.position.set(0, 1.6, 40);
    
    // Create interior world
    createInteriorWorld();
}

function createInteriorWorld() {
    setupLighting();

    // Ground
    const groundGeometry = new THREE.PlaneGeometry(200, 200);
    const ground = new THREE.Mesh(groundGeometry, materials.grass);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Create buildings for each area
    const buildingData = [
        { x: 0, z: 0, w: 8, h: 8, d: 6, roof: 0xc93a3a, text: 'ADMINISTRACIÓN', color: '#d4a144', info: 'edificio-principal' },
        { x: -20, z: -10, w: 6, h: 6, d: 5, roof: 0xff4f8b, text: 'SASTRERÍA', color: '#ff4f8b', info: 'sastreria' },
        { x: 20, z: -10, w: 6, h: 6, d: 5, roof: 0x3fe28f, text: 'ELECTRÓNICA', color: '#3fe28f', info: 'electronica' },
        { x: -20, z: 10, w: 6, h: 6, d: 5, roof: 0xff8800, text: 'GASTRONOMÍA', color: '#ff8800', info: 'gastronomia' },
        { x: 20, z: 10, w: 6, h: 6, d: 5, roof: 0xffe066, text: 'ELECTRICIDAD', color: '#ffe066', info: 'electricidad' },
        { x: -12, z: 25, w: 5, h: 5, d: 4, roof: 0x4f8bff, text: 'PRIMARIA', color: '#4f8bff', info: 'primaria' },
        { x: 0, z: 25, w: 5, h: 5, d: 4, roof: 0x8b4fff, text: 'SECUNDARIA', color: '#8b4fff', info: 'secundaria' },
        { x: 12, z: 25, w: 5, h: 5, d: 4, roof: 0xff4f4f, text: 'MECÁNICA', color: '#ff4f4f', info: 'mecanica' }
    ];

    buildingData.forEach(data => {
        const building = createSimpleBuilding(data.x, data.z, data.w, data.h, data.d, data.roof, data.text, data.color);
        building.userData = { info: data.info, name: data.text };
        buildings.push(building);
        scene.add(building);
    });

    // Create paths
    const pathGeometry = new THREE.PlaneGeometry(4, 60);
    const pathH = new THREE.Mesh(pathGeometry, materials.path);
    pathH.rotation.x = -Math.PI / 2;
    pathH.position.y = 0.01;
    pathH.receiveShadow = true;
    scene.add(pathH);

    const pathV1 = new THREE.Mesh(new THREE.PlaneGeometry(40, 4), materials.path);
    pathV1.rotation.x = -Math.PI / 2;
    pathV1.position.set(-10, 0.01, -10);
    pathV1.receiveShadow = true;
    scene.add(pathV1);

    const pathV2 = new THREE.Mesh(new THREE.PlaneGeometry(40, 4), materials.path);
    pathV2.rotation.x = -Math.PI / 2;
    pathV2.position.set(10, 0.01, 10);
    pathV2.receiveShadow = true;
    scene.add(pathV2);

    // Add trees
    createTrees();

    // Setup raycaster for building clicks
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    renderer.domElement.addEventListener('click', (event) => {
        if (gameState.mode !== 'interior') return;

        const rect = renderer.domElement.getBoundingClientRect();
        mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(buildings, true);

        if (intersects.length > 0) {
            let building = intersects[0].object;
            while (building.parent && !building.userData.info) {
                building = building.parent;
            }
            if (building.userData.info) {
                showInfoPanel(building.userData);
            }
        }
    });
}

function createSimpleBuilding(x, z, width, height, depth, roofColor, signText, signColor) {
    const building = new THREE.Group();
    
    const wallGeometry = new THREE.BoxGeometry(width, height, depth);
    const wall = new THREE.Mesh(wallGeometry, materials.yellow);
    wall.position.y = height / 2;
    wall.castShadow = true;
    wall.receiveShadow = true;
    building.add(wall);

    const roofGeometry = new THREE.ConeGeometry(width * 0.7, height * 0.3, 4);
    const roofMat = new THREE.MeshStandardMaterial({ color: roofColor });
    const roof = new THREE.Mesh(roofGeometry, roofMat);
    roof.position.y = height + height * 0.15;
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    building.add(roof);

    // Sign
    const signMaterial = createTextSign(signText, signColor);
    const signGeometry = new THREE.BoxGeometry(width * 0.6, height * 0.15, 0.1);
    const sign = new THREE.Mesh(signGeometry, signMaterial);
    sign.position.set(0, height * 0.7, depth / 2 + 0.06);
    building.add(sign);

    // Door
    const doorGeometry = new THREE.BoxGeometry(width * 0.2, height * 0.4, 0.1);
    const door = new THREE.Mesh(doorGeometry, materials.door);
    door.position.set(0, height * 0.2, depth / 2 + 0.05);
    building.add(door);

    // Windows
    for (let i = -1; i <= 1; i += 2) {
        const windowGeometry = new THREE.BoxGeometry(width * 0.12, height * 0.2, 0.05);
        const windowMesh = new THREE.Mesh(windowGeometry, materials.window);
        windowMesh.position.set(i * width * 0.25, height * 0.6, depth / 2 + 0.05);
        building.add(windowMesh);
    }

    building.position.set(x, 0, z);
    return building;
}

function animate() {
    requestAnimationFrame(animate);
    
    updatePlayer();
    
    renderer.render(scene, camera);
}

// UI Functions
function hideInstructions() {
    document.getElementById('instructions').classList.add('hidden');
}

function showInfoPanel(areaData) {
    const info = areaInfo[areaData.info];
    if (!info) return;

    document.getElementById('panelTitle').textContent = info.title;
    document.getElementById('panelDescription').textContent = info.description;
    
    const featuresList = document.getElementById('panelFeatures');
    featuresList.innerHTML = '';
    info.features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        featuresList.appendChild(li);
    });

    document.getElementById('infoPanel').style.display = 'block';
}

function hideInfoPanel() {
    document.getElementById('infoPanel').style.display = 'none';
}

function showMissionPanel() {
    document.getElementById('missionPanel').style.display = 'block';
}

function hideMissionPanel() {
    document.getElementById('missionPanel').style.display = 'none';
}

function showGalleryPanel() {
    const galleryGrid = document.getElementById('galleryGrid');
    galleryGrid.innerHTML = '';
    
    galleryImages.forEach(image => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `
            <img src="${image.url}" alt="${image.title}">
            <div class="gallery-item-title">${image.title}</div>
        `;
        item.onclick = () => {
            window.open(image.url, '_blank');
        };
        galleryGrid.appendChild(item);
    });
    
    document.getElementById('galleryPanel').style.display = 'block';
}

function hideGalleryPanel() {
    document.getElementById('galleryPanel').style.display = 'none';
}

// Start the application
window.addEventListener('DOMContentLoaded', init);