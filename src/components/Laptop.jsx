import { useState, useLayoutEffect, useRef, useEffect, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
    Html,
    Environment,
    Lightformer,
    ContactShadows,
    Sparkles,
    useGLTF,
    useProgress,
} from "@react-three/drei";
import * as THREE from "three";
import { profile } from "../data/profile";

const MACBOOK_URL =
    "https://threejs-journey.com/resources/models/macbook_model.gltf";

const SCREEN_NAV = [
    { id: "home", label: "home" },
    { id: "about", label: "about" },
    { id: "skills", label: "skills" },
    { id: "projects", label: "projects" },
];

const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

/* ---------- Interactive Pages Rendered Inside the Laptop Screen ---------- */
function ScreenPages({ activeTab, onOpenProjects }) {
    if (activeTab === "about") {
        return (
            <div className="screen-body">
                <div className="screen-panel">
                    <span className="screen-kicker">{"//"} about.me</span>
                    <h3>
                        .NET &amp; Full Stack <span>Engineer</span>
                    </h3>
                    <p>
                        Computer Science graduate from Ain Shams University focused on
                        ASP.NET Core APIs, SQL Server &amp; MongoDB optimization, and
                        responsive React frontends.
                    </p>
                    <button
                        type="button"
                        className="screen-cta"
                        onClick={() => scrollToSection("about")}
                    >
                        Read Full Bio ↓
                    </button>
                </div>

                <div className="screen-grid-2">
                    <div className="screen-mini-card">
                        <strong>.NET</strong>
                        <span>ASP.NET Core &amp; EF</span>
                    </div>
                    <div className="screen-mini-card">
                        <strong>~40%</strong>
                        <span>Faster APIs via Redis</span>
                    </div>
                    <div className="screen-mini-card">
                        <strong>NILES &apos;24</strong>
                        <span>Published AI Paper</span>
                    </div>
                    <div className="screen-mini-card">
                        <strong>DEPI</strong>
                        <span>.NET Bootcamp Grad</span>
                    </div>
                </div>
            </div>
        );
    }

    if (activeTab === "skills") {
        return (
            <div className="screen-body screen-single">
                <div className="screen-panel">
                    <div className="screen-row-between">
                        <h3>
                            Core <span>Tech Stack</span>
                        </h3>
                        <button
                            type="button"
                            className="screen-cta"
                            onClick={() => scrollToSection("skills")}
                        >
                            Full Skills ↓
                        </button>
                    </div>
                    <div className="screen-chips">
                        {[
                            "C# / ASP.NET Core",
                            "Entity Framework",
                            "Node.js & Express",
                            "React 18",
                            "SQL Server",
                            "MongoDB",
                            "Redis",
                            "Socket.io",
                            "JWT & OAuth2",
                            "Docker",
                        ].map((skill) => (
                            <span key={skill} className="screen-chip">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (activeTab === "projects") {
        return (
            <div className="screen-body screen-single">
                <div className="screen-panel">
                    <div className="screen-row-between">
                        <h3>
                            Featured <span>Projects</span>
                        </h3>
                        <button
                            type="button"
                            className="screen-cta"
                            onClick={onOpenProjects}
                        >
                            Open Projects Page →
                        </button>
                    </div>
                    <div className="screen-projects">
                        <div className="screen-proj-card">
                            <strong>PaymentOrderManager</strong>
                            <p>Real-time approvals, wallet ledger &amp; A5 RTL reports.</p>
                            <span>React · Node.js · MongoDB</span>
                        </div>
                        <div className="screen-proj-card">
                            <strong>StockSquares</strong>
                            <p>Virtual trading platform with Redis &amp; Onion Architecture.</p>
                            <span>ASP.NET Core · SQL · Redis</span>
                        </div>
                        <div className="screen-proj-card">
                            <strong>ReviveUI 4.2</strong>
                            <p>Modern touch shell &amp; browser built for Android 4.2.</p>
                            <span>Android 4.2 · Custom UI</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="screen-body">
            <div className="screen-panel">
                <h3>
                    Node.js Backend &amp;
                    <br />
                    <span>Full Stack Dev</span>
                </h3>
                <p>
                    Architecting secure APIs, real-time workflows, and scalable web
                    applications with Node.js, Express, MongoDB, and React.
                </p>
                <button
                    type="button"
                    className="screen-cta"
                    onClick={onOpenProjects}
                >
                    View My Projects →
                </button>
            </div>

            <pre className="screen-code">
                <code>
                    <span className="c-kw">const</span> developer = {"{\n"}
                    {"  "}name: <span className="c-str">&quot;Adham Mohamed&quot;</span>,{"\n"}
                    {"  "}focus: <span className="c-str">&quot;Node.js &amp; Full Stack&quot;</span>,{"\n"}
                    {"  "}stack: [<span className="c-str">&quot;Node.js&quot;</span>,{"\n"}
                    {"    "}<span className="c-str">&quot;Express&quot;</span>,{" "}
                    <span className="c-str">&quot;MongoDB&quot;</span>,{" "}
                    <span className="c-str">&quot;React&quot;</span>],{"\n"}
                    {"  "}location: <span className="c-str">&quot;Cairo, Egypt&quot;</span>
                    {"\n"}
                    {"}"};
                </code>
            </pre>
        </div>
    );
}

/* ---------- Full Screen UI Inside the Laptop ---------- */
function ScreenUI({ onOpenProjects }) {
    const [activeTab, setActiveTab] = useState("home");

    return (
        <div className="laptop-screen">
            <div className="screen-nav">
                <button
                    type="button"
                    className="screen-logo"
                    onClick={() => setActiveTab("home")}
                >
                    <span className="screen-logo-box">{"{A}"}</span>
                    <span>{profile.shortName}</span>
                </button>

                <div className="screen-links">
                    {SCREEN_NAV.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveTab(item.id)}
                            className={activeTab === item.id ? "active" : ""}
                        >
                            <span>{item.label}</span>
                        </button>
                    ))}
                </div>

                <span className="screen-status">
                    <i className="status-dot" /> online
                </span>
            </div>

            <ScreenPages
                activeTab={activeTab}
                onOpenProjects={onOpenProjects}
            />
        </div>
    );
}

/* ---------- Floating Glass Interface Panels Around Laptop ---------- */
function SideCards({ onOpenProjects }) {
    return (
        <>
            {/* Left Terminal Card */}
            <group position={[-1.92, 1.48, -0.35]} rotation={[0, 0.2, 0.01]}>
                <Html transform distanceFactor={2.15} zIndexRange={[12, 0]}>
                    <div className="float-card terminal-card">
                        <div className="float-card-bar">
                            <span className="dot red" />
                            <span className="dot yellow" />
                            <span className="dot green" />
                            <span className="float-card-title">~/adham — bash</span>
                        </div>
                        <div className="terminal-badge">✦ Backend &amp; Full Stack</div>
                        <div className="terminal-lines">
                            <p>
                                <span className="prompt">$ whoami</span>
                                <br />
                                Adham Mohamed
                            </p>
                            <p>
                                <span className="prompt">$ cat focus.txt</span>
                                <br />
                                Node.js · Express · MongoDB · React
                            </p>
                            <p>
                                <span className="prompt">$ echo $LOCATION</span>
                                <br />
                                Cairo, Egypt
                            </p>
                        </div>
                    </div>
                </Html>
            </group>

            {/* Right About() + Real Highlights Card */}
            <group position={[1.92, 1.44, -0.38]} rotation={[0, -0.2, -0.01]}>
                <Html transform distanceFactor={2.15} zIndexRange={[12, 0]}>
                    <div className="float-card about-card">
                        <div className="about-pill">☆ developer.profile</div>
                        <div className="about-header">About()</div>
                        <pre className="about-snippet">
                            <code>
                                <span className="c-kw">const</span> profile = {"{\n"}
                                {"  "}degree: <span className="c-str">&quot;B.Sc. CS&quot;</span>,{"\n"}
                                {"  "}uni: <span className="c-str">&quot;Ain Shams&quot;</span>,{"\n"}
                                {"  "}core: <span className="c-str">&quot;Node.js &amp; React&quot;</span>
                                {"\n"}
                                {"}"};
                            </code>
                        </pre>
                        <div className="about-stats">
                            <div>
                                <strong>Node.js</strong>
                                <span>&amp; Express.js</span>
                            </div>
                            <div>
                                <strong>MongoDB</strong>
                                <span>&amp; SQL Server</span>
                            </div>
                            <div>
                                <strong>React</strong>
                                <span>Modern UI</span>
                            </div>
                            <div>
                                <strong>AI</strong>
                                <span>NILES &apos;24 Paper</span>
                            </div>
                        </div>
                    </div>
                </Html>
            </group>

            {/* Bottom-Right CTA */}
            <group position={[1.65, 0.08, 0.18]} rotation={[0, -0.18, 0]}>
                <Html
                    transform
                    distanceFactor={2.05}
                    zIndexRange={[14, 0]}
                    style={{ pointerEvents: "auto" }}
                >
                    <button
                        type="button"
                        className="float-cta"
                        onClick={onOpenProjects}
                    >
                        <span>
                            LET&apos;S BUILD
                            <br />
                            TOGETHER
                        </span>
                        <span className="float-cta-arrow">→</span>
                    </button>
                </Html>
            </group>
        </>
    );
}

/* ---------- Silver MacBook Assembly with Subtle Floating Motion ---------- */
function LaptopModel({ onOpenProjects, reducedMotion }) {
    const computer = useGLTF(MACBOOK_URL);
    const groupRef = useRef(null);

    useLayoutEffect(() => {
        computer.scene.traverse((child) => {
            if (!child.isMesh || !child.material) return;

            const materials = Array.isArray(child.material)
                ? child.material
                : [child.material];

            materials.forEach((mat) => {
                const name = (mat.name || child.name || "").toLowerCase();
                const isDarkPart =
                    name.includes("key") ||
                    name.includes("black") ||
                    name.includes("bezel") ||
                    name.includes("screen") ||
                    name.includes("rubber") ||
                    name.includes("plastic") ||
                    (mat.color &&
                        mat.color.r < 0.22 &&
                        mat.color.g < 0.22 &&
                        mat.color.b < 0.22);

                if (isDarkPart) {
                    mat.color = new THREE.Color("#0d1114");
                    mat.metalness = 0.25;
                    mat.roughness = 0.5;
                } else {
                    mat.color = new THREE.Color("#1f262d");
                    mat.metalness = 0.82;
                    mat.roughness = 0.26;
                    mat.envMapIntensity = 1.2;
                }
                mat.needsUpdate = true;
            });
        });
    }, [computer]);

    useFrame((state) => {
        if (!groupRef.current || reducedMotion) return;
        const t = state.clock.getElapsedTime();
        groupRef.current.position.y = -1.05 + Math.sin(t * 1.1) * 0.045;
        groupRef.current.rotation.y = -0.18 + state.pointer.x * 0.05;
        groupRef.current.rotation.x = 0.06 - state.pointer.y * 0.03;
    });

    return (
        <group
            ref={groupRef}
            position={[0, -1.12, 0]}
            rotation={[0.06, -0.18, 0]}
            scale={1.12}
        >
            <pointLight
                intensity={14}
                distance={5}
                color="#22ff88"
                position={[0, 1.0, -1.15]}
            />

            <primitive object={computer.scene} />

            <Html
                transform
                distanceFactor={1.15}
                position={[0, 1.56, -1.38]}
                rotation-x={-0.256}
                zIndexRange={[10, 0]}
                style={{ pointerEvents: "auto" }}
            >
                <ScreenUI onOpenProjects={onOpenProjects} />
            </Html>

            <SideCards onOpenProjects={onOpenProjects} />
        </group>
    );
}

useGLTF.preload(MACBOOK_URL);

/* ---------- Lightweight Mobile Fallback (No Heavy WebGL on Phones) ---------- */
function MobileDevCard({ onOpenProjects }) {
    return (
        <div className="mobile-dev-card">
            <div className="float-card-bar">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green" />
                <span className="float-card-title">adham.dev — workspace</span>
            </div>
            <pre className="mobile-dev-code">
                <code>
                    <span className="c-kw">const</span> engineer = {"{\n"}
                    {"  "}name: <span className="c-str">&quot;Adham Mohamed&quot;</span>,{"\n"}
                    {"  "}role: <span className="c-str">&quot;Node js &amp; Full Stack&quot;</span>,{"\n"}
                    {"  "}backend: [<span className="c-str">&quot;Node js&quot;</span>,{" "}
                    <span className="c-str">&quot;Node.js&quot;</span>],{"\n"}
                    {"  "}data: [<span className="c-str">&quot;SQL Server&quot;</span>,{" "}
                    <span className="c-str">&quot;MongoDB&quot;</span>,{" "}
                    <span className="c-str">&quot;Redis&quot;</span>]{"\n"}
                    {"}"};
                </code>
            </pre>
            <div className="mobile-dev-footer">
                <span className="mobile-dev-pill">Cairo, Egypt</span>
                <button
                    type="button"
                    className="btn-ghost-sm"
                    onClick={onOpenProjects}
                >
                    View Projects →
                </button>
            </div>
        </div>
    );
}

/* ---------- The 3D Scene Wrapper ---------- */
function Laptop3D({ onOpenProjects }) {
    const [isMobile, setIsMobile] = useState(
        typeof window !== "undefined" ? window.innerWidth <= 768 : false
    );
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
        const mqMobile = window.matchMedia("(max-width: 768px)");
        const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

        const update = () => {
            setIsMobile(mqMobile.matches);
            setReducedMotion(mqMotion.matches);
        };
        update();

        mqMobile.addEventListener("change", update);
        mqMotion.addEventListener("change", update);
        return () => {
            mqMobile.removeEventListener("change", update);
            mqMotion.removeEventListener("change", update);
        };
    }, []);

    const { active, progress } = useProgress();
    const isReady = !active && progress >= 100;

    if (isMobile) {
        return <MobileDevCard onOpenProjects={onOpenProjects} />;
    }

    return (
        <div className="scene">
            {!isReady && (
                <div className="scene-placeholder" aria-hidden="true">
                    <span className="tag">
                        Loading 3D Workspace… {Math.round(progress)}%
                    </span>
                </div>
            )}

            <div className={`scene-canvas-wrap ${isReady ? "ready" : ""}`}>
                <Canvas
                    dpr={[1, 1.5]}
                    gl={{ antialias: true, alpha: true }}
                    camera={{ position: [0, 0.8, 7.15], fov: 36 }}
                >
                    <directionalLight position={[2, 5, 5]} intensity={1.2} color="#f4f8ff" />
                    <spotLight
                        position={[-6, 1.5, 2.5]}
                        angle={0.55}
                        penumbra={1}
                        intensity={22}
                        color="#22ff88"
                    />
                    <pointLight position={[5.5, 2.5, 3]} intensity={14} color="#22d3ee" />

                    <Environment resolution={128}>
                        <Lightformer
                            form="rect"
                            intensity={2.4}
                            color="#ffffff"
                            position={[0, 6, 3]}
                            scale={[10, 3, 1]}
                            target={[0, 0, 0]}
                        />
                        <Lightformer
                            form="rect"
                            intensity={1.6}
                            color="#d8f5e5"
                            position={[-6, 2, 2]}
                            scale={[6, 3, 1]}
                            target={[0, 0, 0]}
                        />
                        <Lightformer
                            form="rect"
                            intensity={1.5}
                            color="#d6f4ff"
                            position={[6, 2, 2]}
                            scale={[6, 3, 1]}
                            target={[0, 0, 0]}
                        />
                    </Environment>

                    <Sparkles
                        count={reducedMotion ? 16 : 32}
                        scale={[7.5, 4.5, 4]}
                        size={1.6}
                        speed={reducedMotion ? 0 : 0.2}
                        opacity={0.32}
                        color="#22ff88"
                    />

                    <Suspense fallback={null}>
                        <LaptopModel
                            onOpenProjects={onOpenProjects}
                            reducedMotion={reducedMotion}
                        />
                    </Suspense>

                    <ContactShadows
                        position={[0, -1.25, 0]}
                        opacity={0.75}
                        scale={11}
                        blur={2.4}
                        far={4}
                        resolution={256}
                        color="#003d1f"
                    />
                </Canvas>
            </div>
        </div>
    );
}

export default Laptop3D;
