import {
    AmbientLight, CylinderGeometry, DirectionalLight, Mesh, MeshStandardMaterial,
    OrthographicCamera, Scene, WebGLRenderer,
} from 'three';

// One cached rendering of the machined cap. The DOM rotates it with the live dial.
export function renderDial(canvas: HTMLCanvasElement, context: WebGL2RenderingContext) {
    const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true, preserveDrawingBuffer: true });
    renderer.setSize(480, 480, false);
    const scene = new Scene();
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 12);
    camera.position.z = 5;
    const key = new DirectionalLight(0xffe0b4, 3.3);
    key.position.set(-4, 6, 3);
    const rim = new DirectionalLight(0xc6dbef, 2.4);
    rim.position.set(4, -2, 2);
    scene.add(key, rim, new AmbientLight(0xffffff, 0.65));
    const parts: Mesh<CylinderGeometry, MeshStandardMaterial>[] = [];
    function disc(top: number, base: number, depth: number, z: number, color: number, facets = 96) {
        const geometry = new CylinderGeometry(top, base, depth, facets);
        const material = new MeshStandardMaterial({ color, roughness: 0.43, metalness: 0.48, flatShading: true });
        const mesh = new Mesh(geometry, material);
        mesh.rotation.x = Math.PI / 2;
        mesh.position.z = z;
        parts.push(mesh);
        scene.add(mesh);
    }
    disc(0.89, 0.99, 0.14, 0, 0x8e7962);
    disc(0.75, 0.91, 0.28, 0.16, 0x302c27, 56);
    disc(0.70, 0.77, 0.10, 0.34, 0x736556);
    disc(0.64, 0.70, 0.08, 0.425, 0x272421);
    renderer.render(scene, camera);
    canvas.dataset.rendered = 'true';
    return () => {
        for (const part of parts) { part.geometry.dispose(); part.material.dispose(); }
        renderer.dispose();
    };
}
