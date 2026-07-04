import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeHero() {

    const mountRef = useRef();

    useEffect(() => {

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );

        camera.position.z = 5;

        const renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true
        });

        renderer.setSize(window.innerWidth, window.innerHeight);

        mountRef.current.appendChild(renderer.domElement);

        // Main object
        const geometry = new THREE.IcosahedronGeometry(1.3,2);

        const material = new THREE.MeshStandardMaterial({
            color: "#ff3b6c",
            metalness:0.6,
            roughness:0.2
        });

        const mesh = new THREE.Mesh(geometry,material);

        scene.add(mesh);

        // Light
        const light = new THREE.PointLight(0xffffff,2);

        light.position.set(5,5,5);

        scene.add(light);

        function animate(){

            requestAnimationFrame(animate);

            mesh.rotation.x+=0.01;
            mesh.rotation.y+=0.01;

            mesh.position.y=Math.sin(Date.now()*0.002)*0.3;

            renderer.render(scene,camera);

        }

        animate();

        return ()=>{

            mountRef.current.removeChild(renderer.domElement);

        }

    },[]);

    return (
        <div
            ref={mountRef}
            style={{
                position:"absolute",
                inset:0,
                zIndex:0
            }}
        />
    );
}