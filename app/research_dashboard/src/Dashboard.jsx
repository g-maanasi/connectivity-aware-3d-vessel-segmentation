import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import {
  ArrowUpFromLine,
  ChevronDown,
  Sun,
  Moon,
  MousePointer2,
  RotateCcw,
  Move,
  ZoomOut,
  Box,
  Eye,
  EyeOff,
  Maximize,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const roots = new WeakMap();
const volumeVertex = `varying vec3 vWorld; void main(){vec4 world=modelMatrix*vec4(position,1.0);vWorld=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}`;
const volumeFragment = `precision highp float; precision highp sampler3D;
uniform sampler3D uVolume; uniform vec3 uSize; varying vec3 vWorld;
void main(){
 vec3 ro=cameraPosition/uSize+0.5; vec3 rd=normalize(vWorld-cameraPosition)/uSize;
 vec3 t0=(vec3(0.0)-ro)/rd; vec3 t1=(vec3(1.0)-ro)/rd;
 vec3 mn=min(t0,t1);vec3 mx=max(t0,t1);
 float near=max(max(mn.x,mn.y),mn.z);float far=min(min(mx.x,mx.y),mx.z);
 near=max(near,0.0);if(far<=near)discard;
 vec4 result=vec4(0.0);float stepSize=(far-near)/192.0;
 for(int i=0;i<192;i++){
  vec3 p=ro+rd*(near+(float(i)+0.5)*stepSize);float density=texture(uVolume,p).r;
  float alpha=density*0.17;vec3 color=vec3(0.20,0.72,0.62)*(0.65+0.35*p.z);
  result.rgb+=(1.0-result.a)*color*alpha;result.a+=(1.0-result.a)*alpha;
  if(result.a>0.98)break;
 }
 if(result.a<0.01)discard;gl_FragColor=result;
}`;

function Scene({ asset, theme, mode, show, tool, resetToken, zoomToken }) {
  const host = useRef(null),
    api = useRef(null),
    saved = useRef(null);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!asset || !host.current) return;
    const el = host.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
      setError("");
    } catch {
      setError(
        "WebGL is unavailable. Try a browser with hardware acceleration.",
      );
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(
      theme === "Dark" ? "#17262e" : "#f7f9f8",
    );
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100000);
    camera.up.set(0, 0, 1);
    const orbit = new OrbitControls(camera, renderer.domElement);
    orbit.enableDamping = true;
    const size = new THREE.Vector3(...asset.size);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(asset.vertices, 3),
    );
    geometry.setIndex(
      new THREE.BufferAttribute(new Uint32Array(asset.faces), 1),
    );
    geometry.computeVertexNormals();
    geometry.computeBoundingBox();
    const center = new THREE.Vector3();
    geometry.boundingBox.getCenter(center);
    center.sub(size.clone().multiplyScalar(0.5));
    const extent = new THREE.Vector3();
    geometry.boundingBox.getSize(extent);
    const radius = Math.max(extent.x, extent.y, extent.z, 1);
    geometry.translate(-size.x / 2, -size.y / 2, -size.z / 2);
    const material = new THREE.MeshStandardMaterial({
      color: "#4bc4ae",
      roughness: 0.5,
      metalness: 0.08,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);
    const bytes = Uint8Array.from(atob(asset.volume), (c) => c.charCodeAt(0));
    const texture = new THREE.Data3DTexture(bytes, ...asset.shape);
    texture.format = THREE.RedFormat;
    texture.type = THREE.UnsignedByteType;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.unpackAlignment = 1;
    texture.needsUpdate = true;
    const boxGeometry = new THREE.BoxGeometry(size.x, size.y, size.z);
    const volumeMaterial = new THREE.ShaderMaterial({
      vertexShader: volumeVertex,
      fragmentShader: volumeFragment,
      uniforms: { uVolume: { value: texture }, uSize: { value: size } },
      side: THREE.BackSide,
      transparent: true,
    });
    const volume = new THREE.Mesh(boxGeometry, volumeMaterial);
    scene.add(volume);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x49756a, 2.6));
    const keylight = new THREE.DirectionalLight(0xffffff, 2.8);
    keylight.position.set(radius, -radius, radius * 2);
    scene.add(keylight);
    function reset() {
      orbit.target.copy(center);
      camera.position
        .copy(center)
        .add(new THREE.Vector3(0, -radius * 2.2, radius * 0.15));
      orbit.update();
    }
    reset();
    if (saved.current?.key === asset.key) {
      camera.position.fromArray(saved.current.position);
      orbit.target.fromArray(saved.current.target);
      orbit.update();
    }
    api.current = { orbit, camera, mesh, volume, reset, renderer };
    mesh.visible = show && mode === "Mesh";
    volume.visible = show && mode === "Volume";
    const resize = new ResizeObserver(() => {
      const w = el.clientWidth,
        h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    });
    resize.observe(el);
    renderer.setAnimationLoop(() => {
      orbit.update();
      renderer.render(scene, camera);
    });
    return () => {
      saved.current = {
        key: asset.key,
        position: camera.position.toArray(),
        target: orbit.target.toArray(),
      };
      resize.disconnect();
      renderer.setAnimationLoop(null);
      orbit.dispose();
      geometry.dispose();
      material.dispose();
      texture.dispose();
      boxGeometry.dispose();
      volumeMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      api.current = null;
    };
  }, [asset?.key, theme]);
  useEffect(() => {
    if (api.current) {
      api.current.mesh.visible = show && mode === "Mesh";
      api.current.volume.visible = show && mode === "Volume";
    }
  }, [show, mode, asset?.key, theme]);
  useEffect(() => {
    if (api.current) {
      const { orbit } = api.current;
      orbit.mouseButtons.LEFT =
        tool === "pan" ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE;
    }
  }, [tool, asset?.key, theme]);
  useEffect(() => {
    api.current?.reset();
  }, [resetToken]);
  useEffect(() => {
    if (api.current && zoomToken) {
      const { camera, orbit } = api.current;
      camera.position.sub(orbit.target).multiplyScalar(1.2).add(orbit.target);
      orbit.update();
    }
  }, [zoomToken]);
  return (
    <>
      <div
        ref={host}
        className="scene"
        aria-label="Interactive vessel reconstruction"
      />
      {(!asset || error) && (
        <p className="canvas-message">
          {error || "No nonempty vessel surface is available for this model."}
        </p>
      )}
    </>
  );
}

function Results({ rows = [], canScore, onScore }) {
  const format = (v, key) =>
    typeof v === "number" && Number.isFinite(v)
      ? v.toFixed(key === "hd95_mm" ? 2 : 4)
      : "—";
  return (
    <section className="results panel">
      <div className="results-heading">
        <h2>Results</h2>
        <button className="text-button" disabled={!canScore} onClick={onScore}>
          Calculate metrics
        </button>
      </div>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Model</th>
              <th>Dice</th>
              <th>clDice</th>
              <th>Recall</th>
              <th>HD95</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.model}>
                <td>{row.model}</td>
                {["dice", "cldice", "recall", "hd95_mm"].map((key) => (
                  <td key={key}>{format(row[key], key)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="fine-print">Full-volume case metrics · HD95 in mm</p>
    </section>
  );
}

function useSystemTheme() {
  const [systemTheme, setSystemTheme] = useState(() =>
    window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "Dark"
      : "Light",
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const handleChange = () => {
      setSystemTheme(media.matches ? "Dark" : "Light");
    };

    handleChange();
    media.addEventListener("change", handleChange);

    return () => media.removeEventListener("change", handleChange);
  }, []);

  return systemTheme;
}

function Dashboard({ data, setStateValue, setTriggerValue }) {
  const [ui, setUi] = useState(data.ui),
    [opacity, setOpacity] = useState(0.5),
    [truth, setTruth] = useState(false),
    [mode, setMode] = useState("Mesh");
  const [tool, setTool] = useState("rotate"),
    [show, setShow] = useState(true),
    [reset, setReset] = useState(0),
    [zoom, setZoom] = useState(0),
    [slice, setSlice] = useState(data.ui.index ?? 0);
  const [experimentTab, setExperimentTab] = useState("Results");
  const [heatmapType, setHeatmapType] = useState("errors");
  const [maskType, setMaskType] = useState("raw");
  const [showCt, setShowCt] = useState(true);
  const meshCard = useRef(null);
  useEffect(() => {
    setUi(data.ui);
    setSlice(data.ui.index ?? 0);
  }, [data.ui]);
  const systemTheme = useSystemTheme();
  const themePreference = ui.themePreference ?? "Auto";
  const resolvedTheme =
    themePreference === "Auto" ? systemTheme : themePreference;

  // Keep Streamlit's outer background synchronized with React.
  useEffect(() => {
    if (ui.theme !== resolvedTheme) {
      const next = { ...ui, theme: resolvedTheme };
      setUi(next);
      setStateValue("ui", next);
    }
  }, [ui, resolvedTheme, setStateValue]);

  function chooseTheme(preference) {
    update({
      themePreference: preference,
      theme: preference === "Auto" ? systemTheme : preference,
    });
  }
  function update(changes) {
    const next = { ...ui, ...changes };
    setUi(next);
    setStateValue("ui", next);
  }
  function sliceTo(index) {
    update({ index: Math.max(0, Math.min(data.sliceCount - 1, index)) });
  }
  const action = (name) => setTriggerValue("action", name);
  const icons = [
    ["rotate", "Rotate", MousePointer2],
    ["reset", "Reset view", RotateCcw],
    ["pan", "Pan", Move],
    ["zoom", "Zoom out", ZoomOut],
    ["mesh", "Show mesh", Box],
    ["visibility", show ? "Hide vessel" : "Show vessel", show ? Eye : EyeOff],
    ["fullscreen", "Fullscreen", Maximize],
  ];
  function toolbar(id) {
    if (id === "reset") setReset((v) => v + 1);
    else if (id === "zoom") setZoom((v) => v + 1);
    else if (id === "visibility") setShow((v) => !v);
    else if (id === "mesh") setMode("Mesh");
    else if (id === "fullscreen") meshCard.current?.requestFullscreen?.();
    else setTool(id);
  }
  return (
    <div className="app-shell" data-theme={resolvedTheme}>
      <header className="topbar">
        <div className="identity">
          <span className="cornell">Cornell Tech</span>
          <span className="brand">
            <strong>Aortic Vessel Explorer</strong>
            <small>Vessel Segmentation Research Application</small>
          </span>
        </div>
        <nav aria-label="Main navigation">
          {["About", "Tutorial", "Viewer", "Experiments"].map((page) => (
            <button
              key={page}
              className={ui.page === page ? "active" : ""}
              onClick={() => update({ page })}
            >
              {page}
            </button>
          ))}
        </nav>
        <div className="theme-switch" aria-label="Appearance">
          <button
            type="button"
            title="Follow computer appearance"
            aria-pressed={themePreference === "Auto"}
            className={themePreference === "Auto" ? "selected" : ""}
            onClick={() => chooseTheme("Auto")}
          >
            Auto
          </button>

          <button
            type="button"
            title="Light mode"
            aria-label="Light mode"
            aria-pressed={themePreference === "Light"}
            className={themePreference === "Light" ? "selected" : ""}
            onClick={() => chooseTheme("Light")}
          >
            <Sun size={17} />
          </button>

          <button
            type="button"
            title="Dark mode"
            aria-label="Dark mode"
            aria-pressed={themePreference === "Dark"}
            className={themePreference === "Dark" ? "selected" : ""}
            onClick={() => chooseTheme("Dark")}
          >
            <Moon size={17} />
          </button>
        </div>
      </header>
      {ui.page === "About" ? (
        <main className="information">
          <h1>Aortic Vessel Explorer</h1>
          <p className="intro">
            Explore 3D vessel reconstructions and compare segmentation models on
            CT angiography scans.
          </p>
          <div className="about-columns">
            <section>
              <h2>Our project</h2>
              <p>
                We study how centerline-aware training affects segmentation of
                the aorta and its annotated branches. The MONAI 3D U-Net is
                trained on the Aortic Vessel Tree dataset using a fixed 39 / 8 /
                9 training, validation, and test split.
              </p>
              <button
                className="primary"
                onClick={() => update({ page: "Viewer" })}
              >
                Open viewer
              </button>
            </section>
            <section className="panel about-models">
              <h2>Training objectives</h2>
              <p>
                <b>Baseline</b>
                <br />
                Dice + cross-entropy
              </p>
              <p>
                <b>Connectivity-aware</b>
                <br />
                Dice + soft-clDice
              </p>
              <p>
                <b>Combined</b>
                <br />
                Dice + cross-entropy + soft-clDice
              </p>
            </section>
          </div>
          <p className="fine-print authors">
            Maanasi Ganapathy · Imren More · Kanta Garg · Cornell Tech CS 5787
          </p>
        </main>
      ) : ui.page === "Tutorial" ? (
        <main className="information">
          <h1>Explore your first case</h1>
          <ol className="tutorial">
            <li>
              Choose a case, or upload a CTA scan with its exported masks.
            </li>
            <li>
              Compare Baseline with Combined or Connectivity-aware using the
              comparison selector.
            </li>
            <li>
              Drag the vessel to rotate. Use Pan, Zoom out, Reset view, and
              Fullscreen in the toolbar.
            </li>
            <li>
              Choose Mesh for a surface or Volume for a rendering of the
              vessel-mask volume.
            </li>
            <li>
              Move the shared slice slider and choose Axial, Coronal, or
              Sagittal.
            </li>
            <li>
              Enable the reference outline and adjust overlay opacity to inspect
              vessel boundaries.
            </li>
            <li>
              Calculate metrics to fill the Results table. Higher Dice, clDice,
              and recall are better. Lower HD95 is better.
            </li>
          </ol>
          <p>
            All masks must share the CTA's voxel grid. 3D views may be
            downsampled for display. Metrics use full-resolution masks.
          </p>
          <button
            className="primary"
            onClick={() => update({ page: "Viewer" })}
          >
            Open viewer
          </button>
        </main>
      ) : (
        <main className="workspace">
          <section className="case-banner">
            <div className="banner-title">
              <h1>Aortic Vessel Explorer</h1>
              <p>
                Interactive visualization and evaluation of aortic vessel
                segmentation.
              </p>
            </div>
            <label className="case-select">
              Case
              <select
                aria-label="Case"
                value={ui.case}
                onChange={(e) => update({ case: e.target.value, index: null })}
              >
                {!data.cases.length && (
                  <option value="">No cases available</option>
                )}
                {data.cases.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="select-chevron" size={17} />
            </label>
            <button className="primary upload" onClick={() => action("upload")}>
              <ArrowUpFromLine size={19} />
              Upload CT Volume
            </button>
          </section>
          {data.message ? (
            <div className="empty-state" role="status">
              {data.message}
            </div>
          ) : ui.page === "Experiments" ? (
            <>
              {/* Results / Heatmaps tabs */}

              <div className="view-controls">
                {["Results", "Heatmaps"].map((tab) => (
                  <button
                    key={tab}
                    className={experimentTab === tab ? "selected" : ""}
                    onClick={() => setExperimentTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              {/* Visualization categories */}
              <div className="analysis-tab-groups">
                <div className="analysis-group">
                  <p className="analysis-group-label">Segmentation Quality</p>

                  <div className="analysis-tab-list">
                    {[
                      [
                        "errors",
                        "Prediction Errors",
                        "Correct, extra & missed",
                      ],
                      [
                        "improvement",
                        "Model Improvement",
                        "Compare with baseline",
                      ],
                      ["density", "Error Density", "Find error clusters"],
                    ].map(([id, title, description]) => (
                      <button
                        key={id}
                        type="button"
                        className={`analysis-tab ${heatmapType === id ? "selected" : ""}`}
                        aria-pressed={heatmapType === id}
                        onClick={() => {
                          setHeatmapType(id);
                          setExperimentTab("Heatmaps");
                        }}
                      >
                        <span className="analysis-tab-title">{title}</span>
                        <span className="analysis-tab-description">
                          {description}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="analysis-group">
                  <p className="analysis-group-label">Vessel Structure</p>

                  <div className="analysis-tab-list">
                    {[
                      ["lcc", "LCC Analysis", "See what filtering removes"],
                      ["mask", "Vessel Masks", "Compare segmentation masks"],
                    ].map(([id, title, description]) => (
                      <button
                        key={id}
                        type="button"
                        className={`analysis-tab ${heatmapType === id ? "selected" : ""}`}
                        aria-pressed={heatmapType === id}
                        onClick={() => setHeatmapType(id)}
                      >
                        <span className="analysis-tab-title">{title}</span>
                        <span className="analysis-tab-description">
                          {description}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {experimentTab === "Results" ? (
                <>
                  <h2 className="experiment-title">Selected case comparison</h2>
                  <Results
                    rows={data.results}
                    canScore={data.canScore}
                    onScore={() => action("metrics")}
                  />
                  <p className="fine-print">
                    Scores describe the selected scan.
                  </p>
                </>
              ) : (
                <>
                  <h2 className="experiment-title">Segmentation Heatmaps</h2>

                  {/* Heatmap type */}
                  <div className="view-controls">
                    {[
                      ["errors", "Prediction Errors"],
                      ["improvement", "Model Improvement"],
                      ["density", "Error Density"],
                      ["lcc", "LCC Analysis"],
                      ["mask", "Vessel Masks"],
                    ].map(([id, label]) => (
                      <button
                        key={id}
                        className={heatmapType === id ? "selected" : ""}
                        onClick={() => setHeatmapType(id)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {/* Vessel mask controls */}
                  {heatmapType === "mask" && (
                    <div className="view-controls">
                      {[
                        ["raw", "Raw Prediction"],
                        ["lcc", "After LCC"],
                        ["truth", "Ground Truth"],
                      ].map(([id, label]) => (
                        <button
                          key={id}
                          className={maskType === id ? "selected" : ""}
                          disabled={!data.maskViews?.[id]}
                          onClick={() => setMaskType(id)}
                        >
                          {label}
                        </button>
                      ))}

                      <label>
                        <input
                          type="checkbox"
                          checked={showCt}
                          onChange={(e) => setShowCt(e.target.checked)}
                        />
                        Show CT background
                      </label>
                    </div>
                  )}

                  {/* Model, orientation, and slice selection */}
                  <div className="view-controls">
                    <label>
                      Compare with
                      <select
                        value={ui.model}
                        onChange={(e) => update({ model: e.target.value })}
                      >
                        <option value="combined">Combined</option>
                        <option value="connectivity">Connectivity-aware</option>
                      </select>
                    </label>

                    <label>
                      Orientation
                      <select
                        value={ui.plane}
                        onChange={(e) =>
                          update({ plane: e.target.value, index: null })
                        }
                      >
                        {["Axial", "Coronal", "Sagittal"].map((plane) => (
                          <option key={plane}>{plane}</option>
                        ))}
                      </select>
                    </label>

                    <label>
                      Slice {slice + 1} / {data.sliceCount}
                      <input
                        type="range"
                        min="0"
                        max={Math.max(0, data.sliceCount - 1)}
                        value={slice}
                        onChange={(e) => setSlice(Number(e.target.value))}
                        onPointerUp={() => sliceTo(slice)}
                        onKeyUp={() => sliceTo(slice)}
                        onBlur={() => {
                          if (slice !== ui.index) sliceTo(slice);
                        }}
                      />
                    </label>
                  </div>

                  {/* Heatmap displayed over CT scan */}
                  <section className="scan-card panel">
                    <h2>Heatmap Visualization</h2>
                    <div style={{ marginBottom: 16 }}>
                      <h3>About This Heatmap</h3>
                      <p className="fine-print">
                        {heatmapType === "errors"
                          ? "Highlights correctly detected vessels, false positives, and missed vessels compared to ground truth."
                          : heatmapType === "improvement"
                            ? "Shows where the selected model corrects or introduces errors compared to the baseline."
                            : heatmapType === "mask"
                              ? "Compare the original vessel prediction, the mask after LCC filtering, and the ground-truth annotation."
                              : heatmapType === "lcc"
                                ? "Shows which predictions remain after 3D Largest Connected Component filtering, and which correct or incorrect vessel predictions were removed."
                                : "Visualizes the concentration of segmentation errors. Warmer colors indicate more errors, not model confidence."}
                      </p>
                    </div>
                    <div className="view-controls" style={{ marginBottom: 16 }}>
                      {(heatmapType === "errors"
                        ? [
                            ["#2DD4BF", "Correct vessel"],
                            ["#FB7185", "False positive"],
                            ["#60A5FA", "Missed vessel"],
                          ]
                        : heatmapType === "improvement"
                          ? [
                              ["#2DD4BF", "Corrected error"],
                              ["#FB7185", "New error"],
                            ]
                          : heatmapType === "mask"
                            ? [
                                ["#2DD4BF", "Raw prediction"],
                                ["#60A5FA", "After LCC"],
                                ["#FBBF24", "Ground truth"],
                              ]
                            : heatmapType === "lcc"
                              ? [
                                  ["#2DD4BF", "Retained prediction"],
                                  ["#FB7185", "Correct vessel removed"],
                                  ["#FBBF24", "False positive removed"],
                                ]
                              : [
                                  ["#FDE047", "Lower error density"],
                                  ["#FB923C", "Moderate"],
                                  ["#EF4444", "Higher error density"],
                                ]
                      ).map(([color, label]) => (
                        <span
                          key={label}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 8,
                          }}
                        >
                          <span
                            style={{
                              background: color,
                              width: 12,
                              height: 12,
                              borderRadius: "50%",
                              display: "inline-block",
                            }}
                          />
                          <span className="fine-print">{label}</span>
                        </span>
                      ))}
                    </div>

                    <div className="scan-image" style={{ height: 400 }}>
                      <img
                        src={data.scan}
                        alt="CT scan"
                        style={{
                          opacity: heatmapType === "mask" && !showCt ? 0 : 1,
                        }}
                      />

                      {heatmapType === "mask"
                        ? data.maskViews?.[maskType] && (
                            <img
                              className="overlay"
                              src={data.maskViews[maskType]}
                              alt={`${maskType} vessel segmentation mask`}
                              style={{ opacity: showCt ? 0.75 : 1 }}
                            />
                          )
                        : data.heatmaps?.[heatmapType] && (
                            <img
                              className="overlay"
                              src={data.heatmaps[heatmapType]}
                              alt="Segmentation heatmap"
                            />
                          )}
                    </div>

                    {!(heatmapType === "mask"
                      ? data.maskViews?.[maskType]
                      : data.heatmaps?.[heatmapType]) && (
                      <p className="fine-print">
                        Selected visualization unavailable for this case.
                      </p>
                    )}
                    {/* LCC statistics */}
                    {heatmapType === "lcc" && data.lccStats && (
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns:
                            "repeat(auto-fit, minmax(180px, 1fr))",
                          gap: 12,
                          marginTop: 16,
                        }}
                      >
                        {[
                          [
                            "Connected Components",
                            data.lccStats.components,
                            "Regions before LCC",
                          ],
                          [
                            "False Positives Removed",
                            data.lccStats.falsePositivesRemoved,
                            "Incorrect vessel voxels deleted",
                          ],
                          [
                            "Correct Voxels Lost",
                            data.lccStats.correctVoxelsRemoved,
                            "Correct vessel voxels deleted",
                          ],
                        ].map(([title, value, description]) => (
                          <div
                            key={title}
                            style={{
                              padding: 16,
                              borderRadius: 12,
                              background: "rgba(120, 140, 150, 0.10)",
                            }}
                          >
                            <p className="fine-print">{title}</p>

                            <h2 style={{ margin: "8px 0" }}>
                              {Number(value).toLocaleString()}
                            </h2>

                            <p className="fine-print">{description}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {!data.heatmaps?.[heatmapType] && (
                      <p className="fine-print">
                        Heatmap unavailable. Python overlay data is required.
                      </p>
                    )}
                  </section>

                  <p className="fine-print">
                    {heatmapType === "errors"
                      ? "Turquoise: correct vessel | Coral: false positive | Blue: missed vessel"
                      : heatmapType === "improvement"
                        ? "Turquoise: corrected error | Coral: new error"
                        : heatmapType === "mask"
                          ? "Raw shows the full prediction. LCC keeps only the largest connected region. Ground truth shows the annotated vessels."
                          : heatmapType === "lcc"
                            ? "LCC removes disconnected regions but cannot reconnect broken vessel branches. Retained predictions may still contain errors."
                            : "Yellow to red: increasing local segmentation error density"}
                  </p>
                </>
              )}
            </>
          ) : (
            <>
              <div className="work-grid">
                <div className="left-column">
                  <section className="mesh-card panel" ref={meshCard}>
                    <Scene
                      asset={data.mesh}
                      theme={resolvedTheme}
                      mode={mode}
                      show={show}
                      tool={tool}
                      resetToken={reset}
                      zoomToken={zoom}
                    />
                    <div className="mesh-toolbar" aria-label="3D controls">
                      {icons.map(([id, label, Icon]) => (
                        <button
                          key={id}
                          title={label}
                          aria-label={label}
                          className={tool === id ? "selected" : ""}
                          onClick={() => toolbar(id)}
                          disabled={!data.mesh}
                        >
                          <Icon size={19} />
                        </button>
                      ))}
                    </div>
                    <label className="mesh-selector">
                      <select
                        aria-label="3D model"
                        value={ui.mesh}
                        onChange={(e) => update({ mesh: e.target.value })}
                      >
                        {!data.meshOptions?.length && <option>No mask</option>}
                        {data.meshOptions?.map((item) => (
                          <option value={item.id} key={item.id}>
                            {item.label}
                          </option>
                        ))}
                      </select>
                    </label>
                    <div
                      className="axis-label"
                      title="Canonical voxel-axis directions"
                    >
                      x · y · z <span>mm</span>
                    </div>
                    <div className="render-switch">
                      {["Mesh", "Volume"].map((item) => (
                        <button
                          key={item}
                          className={mode === item ? "selected" : ""}
                          onClick={() => setMode(item)}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </section>
                  <Results
                    rows={data.results}
                    canScore={data.canScore}
                    onScore={() => action("metrics")}
                  />
                </div>
                <div className="right-column">
                  {data.panels?.map((panel) => (
                    <section key={panel.name} className="scan-card panel">
                      <h2>{panel.name}</h2>
                      <div className="scan-image">
                        <img src={data.scan} alt={`${panel.name} CTA slice`} />
                        {panel.overlay && (
                          <img
                            className="overlay"
                            src={panel.overlay}
                            style={{ opacity }}
                            alt=""
                          />
                        )}
                        {truth && data.reference && (
                          <img
                            className="overlay"
                            src={data.reference}
                            alt=""
                          />
                        )}
                      </div>
                      {panel.note && (
                        <p className="fine-print" role="status">
                          {panel.note}
                        </p>
                      )}
                    </section>
                  ))}
                </div>
              </div>
              <div className="view-controls">
                <label>
                  Compare with
                  <select
                    aria-label="Comparison model"
                    value={ui.model}
                    onChange={(e) => update({ model: e.target.value })}
                  >
                    <option value="combined">Combined</option>
                    <option value="connectivity">Connectivity-aware</option>
                  </select>
                </label>
                <label>
                  Orientation
                  <select
                    aria-label="Orientation"
                    value={ui.plane}
                    onChange={(e) =>
                      update({ plane: e.target.value, index: null })
                    }
                  >
                    {["Axial", "Coronal", "Sagittal"].map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </label>
                <div className="slice-controls">
                  <button
                    aria-label="Previous slice"
                    disabled={ui.index <= 0}
                    onClick={() => sliceTo(ui.index - 1)}
                  >
                    <ChevronLeft size={17} />
                  </button>
                  <label>
                    Slice {slice + 1} / {data.sliceCount}
                    <input
                      aria-label="Slice"
                      type="range"
                      min="0"
                      max={Math.max(0, data.sliceCount - 1)}
                      value={slice}
                      disabled={data.sliceCount <= 1}
                      onChange={(e) => setSlice(Number(e.target.value))}
                      onPointerUp={() => sliceTo(slice)}
                      onKeyUp={() => sliceTo(slice)}
                      onBlur={() => {
                        if (slice !== ui.index) sliceTo(slice);
                      }}
                    />
                  </label>
                  <button
                    aria-label="Next slice"
                    disabled={ui.index >= data.sliceCount - 1}
                    onClick={() => sliceTo(ui.index + 1)}
                  >
                    <ChevronRight size={17} />
                  </button>
                </div>
                <label className="opacity-label">
                  Overlay
                  <input
                    aria-label="Overlay opacity"
                    type="range"
                    min="0"
                    max="1"
                    step=".05"
                    value={opacity}
                    onChange={(e) => setOpacity(Number(e.target.value))}
                  />
                </label>
                <label className="check">
                  <input
                    type="checkbox"
                    checked={truth}
                    disabled={!data.reference}
                    onChange={(e) => setTruth(e.target.checked)}
                  />
                  Ground-truth outline
                </label>
              </div>
            </>
          )}
        </main>
      )}
    </div>
  );
}

export default function render(args) {
  const { parentElement, data } = args;
  let root = roots.get(parentElement);
  if (!root) {
    root = createRoot(parentElement.querySelector(".dashboard-root"));
    roots.set(parentElement, root);
  }
  root.render(
    <Dashboard
      data={data}
      setStateValue={args.setStateValue}
      setTriggerValue={args.setTriggerValue}
    />,
  );
  return () => {
    root.unmount();
    roots.delete(parentElement);
  };
}
