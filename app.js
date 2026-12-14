/**
 * ============================================================================
 * PORTAL RENDERING & INFINITE CANVAS ORBAT ENGINE
 * ============================================================================
 */
let CONFIG = structuredClone(DEFAULT_CONFIG);

// Workspace Switcher
function switchWorkspace(target) {
  const isOrbat = target === "orbat";
  document.getElementById("workspaceOverview").classList.toggle("active", !isOrbat);
  document.getElementById("workspaceOrbat").classList.toggle("active", isOrbat);
  document.getElementById("tabOverview").classList.toggle("active", !isOrbat);
  document.getElementById("tabOrbat").classList.toggle("active", isOrbat);

  if (isOrbat) {
    renderOrbatTree();
    requestAnimationFrame(() => fitOrbatToViewport(true));
  }
}

function renderPortal() {
  document.documentElement.style.setProperty("--accent", CONFIG.organization.accentColor || "#1d4ed8");

  // Brand & Header
  document.getElementById("navBadge").textContent = CONFIG.organization.badgeLetter;
  document.getElementById("navOrgTitle").textContent = CONFIG.organization.shortName;
  document.getElementById("navOrgSubtitle").textContent = CONFIG.organization.subDepartment;
  document.getElementById("heroTitle").textContent = CONFIG.organization.fullName;
  document.getElementById("heroSubtitle").textContent = `Join the ${CONFIG.organization.subDepartment}. ${CONFIG.organization.tagline}`;
  document.getElementById("previewOrg").textContent = `${CONFIG.organization.shortName.split(" ")[0]} / DSPG`;

  // Intake Pill
  const pill = document.getElementById("intakePill");
  const pillText = document.getElementById("intakePillText");
  if (CONFIG.intake.isOpen) {
    pill.classList.remove("closed");
    pillText.textContent = "Intake Open";
  } else {
    pill.classList.add("closed");
    pillText.textContent = "Intake Closed";
  }

  // KPI Grid
  const kpiGrid = document.getElementById("kpiGrid");
  kpiGrid.innerHTML = CONFIG.kpis.map(k => `
    <div class="card">
      <div class="kpi-top">
        <span class="kpi-label">${k.label}</span>
        <div class="kpi-icon">
          <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 3"/></svg>
        </div>
      </div>
      <div class="kpi-value">${k.value}</div>
      <div class="kpi-sub">${k.sub}</div>
    </div>
  `).join("");

  // Quota Rings
  document.getElementById("cycleLabel").textContent = CONFIG.intake.cycleName;
  document.getElementById("quotaNotice").textContent = CONFIG.intake.noticeText;
  const ringsRow = document.getElementById("ringsRow");
  const radius = 30;
  const circumference = 2 * Math.PI * radius;

  ringsRow.innerHTML = CONFIG.intake.quotas.map(q => {
    const pct = Math.min(100, Math.round((q.current / q.target) * 100));
    const offset = circumference - (pct / 100) * circumference;
    return `
      <div class="ring-item">
        <div class="ring-wrapper">
          <svg class="ring-svg" viewBox="0 0 72 72">
            <circle class="ring-bg" cx="36" cy="36" r="${radius}"></circle>
            <circle class="ring-fg" cx="36" cy="36" r="${radius}" stroke-dasharray="${circumference}" stroke-dashoffset="${offset}"></circle>
          </svg>
          <div class="ring-text">${pct}%</div>
        </div>
        <div class="ring-label">${q.label}</div>
        <div class="ring-meta">${q.current} of ${q.target} ${q.unit}</div>
      </div>
    `;
  }).join("");

  // Personnel by Unit Donut
  const totalServing = CONFIG.units.reduce((acc, u) => acc + Number(u.count || 0), 0);
  document.getElementById("donutTotal").textContent = totalServing;

  const donutSvg = document.getElementById("unitDonutSvg");
  const dRadius = 46;
  const dCirc = 2 * Math.PI * dRadius;
  let cumulativePct = 0;

  donutSvg.innerHTML = CONFIG.units.map(u => {
    const pct = totalServing > 0 ? u.count / totalServing : 0;
    const strokeLen = pct * dCirc;
    const rotation = cumulativePct * 360 - 90;
    cumulativePct += pct;
    return `
      <circle
        cx="60" cy="60" r="${dRadius}"
        fill="none"
        stroke="${u.color}"
        stroke-width="16"
        stroke-dasharray="${strokeLen} ${dCirc}"
        transform="rotate(${rotation} 60 60)"
      />
    `;
  }).join("");

  document.getElementById("unitLegend").innerHTML = CONFIG.units.map(u => `
    <div class="legend-row">
      <div class="legend-left">
        <span class="legend-dot" style="background:${u.color};"></span>
        <span>${u.name}</span>
      </div>
      <strong>${u.count}</strong>
    </div>
  `).join("");

  // Requirements
  document.getElementById("reqList").innerHTML = CONFIG.requirements.map(req => `
    <li class="req-item">
      <span class="req-check">✓</span>
      <span>${req}</span>
    </li>
  `).join("");

  // Career Tracks
  document.getElementById("tracksGrid").innerHTML = CONFIG.tracks.map(t => `
    <div class="track-card">
      <div>
        <span class="track-badge">${t.badge}</span>
        <h4>${t.title}</h4>
        <p>${t.description}</p>
      </div>
      <div>
        <div class="track-meta">
          <span>Rank: <strong>${t.rankRange}</strong></span>
          <span>${t.slots}</span>
        </div>
        <button class="btn" style="width:100%; margin-top:12px;" onclick="selectTrack('${t.title.replace(/'/g, "\\'")}')">Select Branch</button>
      </div>
    </div>
  `).join("");

  // Pipeline
  document.getElementById("pipelineGrid").innerHTML = CONFIG.pipeline.map(p => `
    <div class="step-card">
      <div class="step-num">${p.step}</div>
      <h4>${p.title}</h4>
      <p>${p.description}</p>
    </div>
  `).join("");

  // Dynamic Form Fields
  const formFields = document.getElementById("dynamicFormFields");
  formFields.innerHTML = CONFIG.applicationQuestions.map(q => {
    const isFull = q.type === "textarea";
    if (q.type === "select") {
      return `
        <div class="form-group ${isFull ? 'full' : ''}">
          <label for="field_${q.id}">${q.label}${q.required ? ' *' : ''}</label>
          <select class="form-control" id="field_${q.id}" name="${q.id}" ${q.required ? 'required' : ''}>
            ${(q.options || []).map(opt => `<option value="${opt}">${opt}</option>`).join("")}
          </select>
        </div>
      `;
    }
    if (q.type === "textarea") {
      return `
        <div class="form-group full">
          <label for="field_${q.id}">${q.label}${q.required ? ' *' : ''}</label>
          <textarea class="form-control" id="field_${q.id}" name="${q.id}" placeholder="${q.placeholder || ''}" ${q.required ? 'required' : ''}></textarea>
        </div>
      `;
    }
    return `
      <div class="form-group">
        <label for="field_${q.id}">${q.label}${q.required ? ' *' : ''}</label>
        <input class="form-control" type="text" id="field_${q.id}" name="${q.id}" placeholder="${q.placeholder || ''}" ${q.required ? 'required' : ''} />
      </div>
    `;
  }).join("");

  attachLivePreviewListeners();
  renderOrbatUnitLegend();
}

function selectTrack(trackTitle) {
  const branchSelect = document.getElementById("field_branch");
  if (branchSelect) {
    branchSelect.value = trackTitle;
    branchSelect.dispatchEvent(new Event("change"));
  }
  document.getElementById("applySection").scrollIntoView({ behavior: "smooth" });
  showToast(`Selected branch: ${trackTitle}`);
}

function attachLivePreviewListeners() {
  const userField = document.getElementById("field_robloxUser");
  const discordField = document.getElementById("field_discordTag");
  const branchField = document.getElementById("field_branch");

  if (userField) {
    userField.addEventListener("input", () => {
      const val = userField.value.trim();
      document.getElementById("previewName").textContent = val || "Prospective Recruit";
      document.getElementById("previewInitials").textContent = val ? val.slice(0, 2).toUpperCase() : "RC";
    });
  }
  if (discordField) {
    discordField.addEventListener("input", () => {
      document.getElementById("previewDiscord").textContent = discordField.value.trim() || "—";
    });
  }
  if (branchField) {
    branchField.addEventListener("change", () => {
      document.getElementById("previewTrack").textContent = branchField.value;
    });
  }
}

/* ============================================================================
   INFINITE CANVAS CHAIN OF COMMAND (ORBAT) ENGINE
   ============================================================================ */
const ORBAT_STATE = {
  scale: 1,
  targetScale: 1,
  tx: 0,
  ty: 0,
  targetTx: 0,
  targetTy: 0,
  isDragging: false,
  dragMoved: false,
  lastMouseX: 0,
  lastMouseY: 0,
  velX: 0,
  velY: 0,
  collapsedIds: new Set(),
  selectedNodeId: null,
  nodePositions: new Map(), // id -> { x, y, width, height, node, parentId }
  bounds: { minX: 0, maxX: 800, minY: 0, maxY: 600 }
};

const NODE_W = 268;
const NODE_H = 122;
const H_GAP = 36;
const V_GAP = 76;

function renderOrbatUnitLegend() {
  const el = document.getElementById("orbatUnitLegend");
  if (!el) return;
  el.innerHTML = CONFIG.units.map(u => `
    <span class="orbat-legend-item">
      <span class="legend-dot" style="background:${u.color};"></span>
      ${u.name}
    </span>
  `).join("");
}

function getStatusColor(status) {
  const s = (status || "").toLowerCase();
  if (s.includes("active")) return "#16a34a";
  if (s.includes("leave")) return "#f59e0b";
  if (s.includes("train")) return "#1d4ed8";
  return "#64748b";
}

// Compute hierarchical Reingold-style tidy tree coordinates
function computeOrbatLayout(rootNode) {
  ORBAT_STATE.nodePositions.clear();

  function measureSubtree(node) {
    const isCollapsed = ORBAT_STATE.collapsedIds.has(node.id);
    const visibleChildren = (!isCollapsed && Array.isArray(node.children)) ? node.children : [];
    if (visibleChildren.length === 0) {
      node._subtreeWidth = NODE_W;
      return NODE_W;
    }
    let total = 0;
    visibleChildren.forEach((child, idx) => {
      total += measureSubtree(child);
      if (idx > 0) total += H_GAP;
    });
    node._subtreeWidth = Math.max(NODE_W, total);
    return node._subtreeWidth;
  }

  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;

  function placeNode(node, leftX, depth, parentId) {
    const isCollapsed = ORBAT_STATE.collapsedIds.has(node.id);
    const visibleChildren = (!isCollapsed && Array.isArray(node.children)) ? node.children : [];
    const x = leftX + (node._subtreeWidth - NODE_W) / 2;
    const y = depth * (NODE_H + V_GAP);

    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x + NODE_W);
    minY = Math.min(minY, y);
    maxY = Math.max(maxY, y + NODE_H);

    ORBAT_STATE.nodePositions.set(node.id, {
      x,
      y,
      width: NODE_W,
      height: NODE_H,
      node,
      parentId
    });

    if (visibleChildren.length > 0) {
      const childrenTotalW = visibleChildren.reduce((sum, c, i) => sum + c._subtreeWidth + (i > 0 ? H_GAP : 0), 0);
      let cursorX = leftX + (node._subtreeWidth - childrenTotalW) / 2;
      visibleChildren.forEach(child => {
        placeNode(child, cursorX, depth + 1, node.id);
        cursorX += child._subtreeWidth + H_GAP;
      });
    }
  }

  measureSubtree(rootNode);
  placeNode(rootNode, 0, 0, null);
  ORBAT_STATE.bounds = { minX, maxX, minY, maxY };
}

function getLineageIds(nodeId) {
  const set = new Set();
  let curr = nodeId;
  while (curr && ORBAT_STATE.nodePositions.has(curr)) {
    set.add(curr);
    curr = ORBAT_STATE.nodePositions.get(curr).parentId;
  }
  return set;
}

function renderOrbatTree() {
  const root = CONFIG.chainOfCommand;
  if (!root) return;

  computeOrbatLayout(root);

  const nodesContainer = document.getElementById("orbatNodesContainer");
  const edgesSvg = document.getElementById("orbatEdgesSvg");
  const activeLineage = ORBAT_STATE.selectedNodeId ? getLineageIds(ORBAT_STATE.selectedNodeId) : new Set();

  // Track existing DOM elements for smooth spring transitions
  const existingCards = new Map();
  nodesContainer.querySelectorAll(".coc-node").forEach(el => {
    existingCards.set(el.dataset.id, el);
  });

  const activeIds = new Set();
  let edgesMarkup = "";

  ORBAT_STATE.nodePositions.forEach((pos, id) => {
    activeIds.add(id);
    const n = pos.node;
    const childCount = Array.isArray(n.children) ? n.children.length : 0;
    const isCollapsed = ORBAT_STATE.collapsedIds.has(id);
    const isSelected = ORBAT_STATE.selectedNodeId === id;
    const inLineage = activeLineage.has(id);
    const isDimmed = ORBAT_STATE.selectedNodeId && !inLineage;

    let card = existingCards.get(id);
    if (!card) {
      card = document.createElement("div");
      card.className = "coc-node";
      card.dataset.id = id;
      card.style.opacity = "0";
      card.style.transform = `translate3d(${pos.x}px, ${pos.y - 14}px, 0) scale(0.96)`;
      nodesContainer.appendChild(card);

      // Trigger entrance spring on next frame
      requestAnimationFrame(() => {
        card.style.opacity = "1";
        card.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) scale(1)`;
      });
    } else {
      card.style.opacity = isDimmed ? "0.42" : "1";
      card.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) scale(1)`;
    }

    card.classList.toggle("selected", isSelected);
    card.classList.toggle("lineage", inLineage && !isSelected);
    card.classList.toggle("dimmed", Boolean(isDimmed));

    const initials = (n.name || "RF").replace(/[^a-zA-Z0-9]/g, "").slice(0, 2).toUpperCase() || "RF";
    const unitColor = n.unitColor || "#1d4ed8";
    const statusColor = getStatusColor(n.status);

    card.innerHTML = `
      <div class="coc-unit-strip" style="background:${unitColor};"></div>
      <div class="coc-top">
        <span class="coc-rank-pill">${n.rank}</span>
        <span class="coc-status">
          <span class="coc-status-dot" style="background:${statusColor};"></span>
          ${n.status || "Active"}
        </span>
      </div>
      <div class="coc-identity">
        <div class="coc-avatar" style="background:${unitColor};">${initials}</div>
        <div style="min-width:0;">
          <div class="coc-name">${n.name}</div>
          <div class="coc-role">${n.role}</div>
        </div>
      </div>
      <div class="coc-footer">
        <span class="coc-unit-name">${n.unit}</span>
        <span style="font-family:'JetBrains Mono',monospace;">${n.callsign || ""}</span>
      </div>
      ${childCount > 0 ? `
        <button class="coc-toggle-btn" data-toggle-id="${id}" title="${isCollapsed ? 'Expand subordinates' : 'Collapse subordinates'}">
          ${isCollapsed ? `+${childCount}` : `−`}
        </button>
      ` : ""}
    `;

    card.onclick = (e) => {
      if (ORBAT_STATE.dragMoved) return;
      const toggleBtn = e.target.closest("[data-toggle-id]");
      if (toggleBtn) {
        e.stopPropagation();
        toggleOrbatBranch(id);
        return;
      }
      selectOrbatNode(id, true);
    };

    // Draw smooth Apple-like cubic Bezier branch connectors from parent
    if (pos.parentId && ORBAT_STATE.nodePositions.has(pos.parentId)) {
      const pPos = ORBAT_STATE.nodePositions.get(pos.parentId);
      const startX = pPos.x + pPos.width / 2;
      const startY = pPos.y + pPos.height;
      const endX = pos.x + pos.width / 2;
      const endY = pos.y;
      const midY = startY + (endY - startY) * 0.52;

      const edgeHighlighted = activeLineage.has(id) && activeLineage.has(pos.parentId);
      const edgeDimmed = ORBAT_STATE.selectedNodeId && !edgeHighlighted;

      edgesMarkup += `
        <path
          class="orbat-edge-path ${edgeHighlighted ? 'highlighted' : ''} ${edgeDimmed ? 'dimmed' : ''}"
          d="M ${startX} ${startY} C ${startX} ${midY}, ${endX} ${midY}, ${endX} ${endY}"
        />
      `;
    }
  });

  // Remove collapsed nodes gracefully
  existingCards.forEach((el, id) => {
    if (!activeIds.has(id)) {
      el.style.opacity = "0";
      el.style.transform += " scale(0.92)";
      setTimeout(() => el.remove(), 320);
    }
  });

  edgesSvg.innerHTML = edgesMarkup;
}

function toggleOrbatBranch(nodeId) {
  if (ORBAT_STATE.collapsedIds.has(nodeId)) {
    ORBAT_STATE.collapsedIds.delete(nodeId);
  } else {
    ORBAT_STATE.collapsedIds.add(nodeId);
  }
  renderOrbatTree();
}

function selectOrbatNode(nodeId, flyToNode = false) {
  ORBAT_STATE.selectedNodeId = nodeId;
  renderOrbatTree();

  const pos = ORBAT_STATE.nodePositions.get(nodeId);
  if (!pos) return;

  const n = pos.node;
  const inspector = document.getElementById("orbatInspector");
  const initials = (n.name || "RF").replace(/[^a-zA-Z0-9]/g, "").slice(0, 2).toUpperCase() || "RF";

  document.getElementById("inspAvatar").textContent = initials;
  document.getElementById("inspAvatar").style.background = n.unitColor || "#1d4ed8";
  document.getElementById("inspName").textContent = n.name;
  document.getElementById("inspRole").textContent = n.role;
  document.getElementById("inspRank").textContent = n.rank;
  document.getElementById("inspUnit").textContent = n.unit;
  document.getElementById("inspCallsign").textContent = n.callsign || "N/A";
  document.getElementById("inspStatus").textContent = n.status || "Active";
  document.getElementById("inspReports").textContent = Array.isArray(n.children) ? n.children.length : 0;

  const quals = Array.isArray(n.qualifications) && n.qualifications.length > 0 ? n.qualifications : ["Standard Provost"];
  document.getElementById("inspQuals").innerHTML = quals.map(q => `<span class="qual-tag">${q}</span>`).join("");

  inspector.classList.add("open");

  if (flyToNode) {
    const viewport = document.getElementById("orbatViewport");
    const vw = viewport.clientWidth;
    const vh = viewport.clientHeight;
    const targetScale = Math.max(ORBAT_STATE.targetScale, 1);
    ORBAT_STATE.targetScale = targetScale;
    ORBAT_STATE.targetTx = (vw / 2) - (pos.x + pos.width / 2) * targetScale - 80;
    ORBAT_STATE.targetTy = (vh / 2) - (pos.y + pos.height / 2) * targetScale;
  }
}

function fitOrbatToViewport(instant = false) {
  const viewport = document.getElementById("orbatViewport");
  if (!viewport) return;
  const vw = viewport.clientWidth || window.innerWidth;
  const vh = viewport.clientHeight || (window.innerHeight - 60);

  const { minX, maxX, minY, maxY } = ORBAT_STATE.bounds;
  const treeW = Math.max(300, maxX - minX);
  const treeH = Math.max(200, maxY - minY);

  const padX = 120;
  const padY = 130;
  const scaleX = (vw - padX * 2) / treeW;
  const scaleY = (vh - padY * 2) / treeH;
  const fitScale = Math.min(1.05, Math.max(0.45, Math.min(scaleX, scaleY)));

  const centerX = minX + treeW / 2;
  const centerY = minY + treeH / 2;

  ORBAT_STATE.targetScale = fitScale;
  ORBAT_STATE.targetTx = vw / 2 - centerX * fitScale;
  ORBAT_STATE.targetTy = vh / 2 - centerY * fitScale - 10;

  if (instant) {
    ORBAT_STATE.scale = ORBAT_STATE.targetScale;
    ORBAT_STATE.tx = ORBAT_STATE.targetTx;
    ORBAT_STATE.ty = ORBAT_STATE.targetTy;
  }
}

// Smooth 60fps Apple-like Spring & Inertia Loop for Infinite Canvas
function startOrbatPhysicsLoop() {
  const stage = document.getElementById("orbatStage");
  const viewport = document.getElementById("orbatViewport");
  const zoomReadout = document.getElementById("zoomReadout");

  function tick() {
    if (!ORBAT_STATE.isDragging) {
      // Apply gentle momentum glide after drag release
      if (Math.abs(ORBAT_STATE.velX) > 0.05 || Math.abs(ORBAT_STATE.velY) > 0.05) {
        ORBAT_STATE.targetTx += ORBAT_STATE.velX;
        ORBAT_STATE.targetTy += ORBAT_STATE.velY;
        ORBAT_STATE.velX *= 0.88;
        ORBAT_STATE.velY *= 0.88;
      }
      // Spring interpolation toward target transform
      ORBAT_STATE.scale += (ORBAT_STATE.targetScale - ORBAT_STATE.scale) * 0.16;
      ORBAT_STATE.tx += (ORBAT_STATE.targetTx - ORBAT_STATE.tx) * 0.16;
      ORBAT_STATE.ty += (ORBAT_STATE.targetTy - ORBAT_STATE.ty) * 0.16;
    }

    if (stage && viewport) {
      stage.style.transform = `translate3d(${ORBAT_STATE.tx.toFixed(2)}px, ${ORBAT_STATE.ty.toFixed(2)}px, 0) scale(${ORBAT_STATE.scale.toFixed(4)})`;
      // Sync dot-grid parallax with canvas pan & zoom
      const gridStep = 24 * ORBAT_STATE.scale;
      viewport.style.backgroundSize = `${gridStep}px ${gridStep}px`;
      viewport.style.backgroundPosition = `${ORBAT_STATE.tx}px ${ORBAT_STATE.ty}px`;
    }

    if (zoomReadout) {
      zoomReadout.textContent = `${Math.round(ORBAT_STATE.scale * 100)}%`;
    }

    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function initOrbatInteractions() {
  const viewport = document.getElementById("orbatViewport");

  // Pointer Panning
  viewport.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".hud-glass") || e.target.closest(".coc-toggle-btn")) return;
    ORBAT_STATE.isDragging = true;
    ORBAT_STATE.dragMoved = false;
    ORBAT_STATE.lastMouseX = e.clientX;
    ORBAT_STATE.lastMouseY = e.clientY;
    ORBAT_STATE.velX = 0;
    ORBAT_STATE.velY = 0;
    viewport.classList.add("grabbing");
  });

  window.addEventListener("pointermove", (e) => {
    if (!ORBAT_STATE.isDragging) return;
    const dx = e.clientX - ORBAT_STATE.lastMouseX;
    const dy = e.clientY - ORBAT_STATE.lastMouseY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      ORBAT_STATE.dragMoved = true;
    }
    ORBAT_STATE.lastMouseX = e.clientX;
    ORBAT_STATE.lastMouseY = e.clientY;

    ORBAT_STATE.tx += dx;
    ORBAT_STATE.ty += dy;
    ORBAT_STATE.targetTx = ORBAT_STATE.tx;
    ORBAT_STATE.targetTy = ORBAT_STATE.ty;
    ORBAT_STATE.velX = dx * 0.65;
    ORBAT_STATE.velY = dy * 0.65;
  });

  window.addEventListener("pointerup", () => {
    if (!ORBAT_STATE.isDragging) return;
    ORBAT_STATE.isDragging = false;
    viewport.classList.remove("grabbing");
    setTimeout(() => { ORBAT_STATE.dragMoved = false; }, 30);
  });

  // Click empty canvas to clear selection
  viewport.addEventListener("click", (e) => {
    if (ORBAT_STATE.dragMoved) return;
    if (!e.target.closest(".coc-node") && !e.target.closest(".hud-glass")) {
      ORBAT_STATE.selectedNodeId = null;
      document.getElementById("orbatInspector").classList.remove("open");
      renderOrbatTree();
    }
  });

  // Cursor-Centered Wheel / Trackpad Pinch Zoom
  viewport.addEventListener("wheel", (e) => {
    e.preventDefault();
    const rect = viewport.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const zoomFactor = e.deltaY < 0 ? 1.12 : 0.89;
    const newScale = Math.min(2.1, Math.max(0.32, ORBAT_STATE.targetScale * zoomFactor));

    const worldX = (mouseX - ORBAT_STATE.targetTx) / ORBAT_STATE.targetScale;
    const worldY = (mouseY - ORBAT_STATE.targetTy) / ORBAT_STATE.targetScale;

    ORBAT_STATE.targetScale = newScale;
    ORBAT_STATE.targetTx = mouseX - worldX * newScale;
    ORBAT_STATE.targetTy = mouseY - worldY * newScale;
  }, { passive: false });

  // HUD Controls
  document.getElementById("btnFitView").onclick = () => fitOrbatToViewport(false);
  document.getElementById("btnZoomIn").onclick = () => {
    ORBAT_STATE.targetScale = Math.min(2.1, ORBAT_STATE.targetScale * 1.2);
  };
  document.getElementById("btnZoomOut").onclick = () => {
    ORBAT_STATE.targetScale = Math.max(0.32, ORBAT_STATE.targetScale * 0.82);
  };
  document.getElementById("btnExpandAll").onclick = () => {
    ORBAT_STATE.collapsedIds.clear();
    renderOrbatTree();
    setTimeout(() => fitOrbatToViewport(false), 80);
  };
  document.getElementById("btnCollapseAll").onclick = () => {
    ORBAT_STATE.collapsedIds.clear();
    const root = CONFIG.chainOfCommand;
    if (root && Array.isArray(root.children)) {
      root.children.forEach(c => ORBAT_STATE.collapsedIds.add(c.id));
    }
    renderOrbatTree();
    setTimeout(() => fitOrbatToViewport(false), 80);
  };
  document.getElementById("closeInspectorBtn").onclick = () => {
    ORBAT_STATE.selectedNodeId = null;
    document.getElementById("orbatInspector").classList.remove("open");
    renderOrbatTree();
  };

  // Search Personnel & Fly-To Node
  document.getElementById("orbatSearchInput").addEventListener("input", (e) => {
    const query = e.target.value.trim().toLowerCase();
    if (!query) return;

    // Expand all so hidden nodes can be found
    if (ORBAT_STATE.collapsedIds.size > 0) {
      ORBAT_STATE.collapsedIds.clear();
      renderOrbatTree();
    }

    for (const [id, pos] of ORBAT_STATE.nodePositions.entries()) {
      const n = pos.node;
      const hay = `${n.rank} ${n.name} ${n.role} ${n.unit} ${n.callsign || ""}`.toLowerCase();
      if (hay.includes(query)) {
        selectOrbatNode(id, true);
        break;
      }
    }
  });
}

// Form Submission & Optional Discord Webhook
document.getElementById("recruitmentForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!CONFIG.intake.isOpen) {
    showToast("Recruitment intake is currently closed in CONFIG.");
    return;
  }

  const formData = new FormData(e.target);
  const payload = Object.fromEntries(formData.entries());
  document.getElementById("previewStatus").textContent = "Submitted (Logged)";

  if (CONFIG.organization.discordWebhookUrl) {
    try {
      await fetch(CONFIG.organization.discordWebhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          embeds: [{
            title: `New ${CONFIG.organization.shortName} Application`,
            color: parseInt(CONFIG.organization.accentColor.replace("#", ""), 16),
            fields: Object.entries(payload).map(([k, v]) => ({ name: k, value: String(v || "N/A"), inline: true })),
            timestamp: new Date().toISOString()
          }]
        })
      });
      showToast("Application transmitted to DSPG Recruiting Discord!");
    } catch {
      showToast("Dossier logged locally (Webhook unreachable).");
    }
  } else {
    showToast("Enlistment dossier submitted! Add a Discord webhook in Config Script for live alerts.");
  }
});

// Config Modal Controls
const configModal = document.getElementById("configModal");
const configTextarea = document.getElementById("configTextarea");
const configError = document.getElementById("configError");

document.getElementById("openConfigBtn").addEventListener("click", () => {
  configTextarea.value = JSON.stringify(CONFIG, null, 2);
  configError.style.display = "none";
  configModal.classList.add("open");
});

document.getElementById("closeConfigBtn").addEventListener("click", () => {
  configModal.classList.remove("open");
});

document.getElementById("applyConfigBtn").addEventListener("click", () => {
  try {
    const parsed = JSON.parse(configTextarea.value);
    CONFIG = parsed;
    renderPortal();
    renderOrbatTree();
    configModal.classList.remove("open");
    showToast("Configuration & Chain of Command applied live!");
  } catch (err) {
    configError.textContent = "Invalid JSON syntax: " + err.message;
    configError.style.display = "block";
  }
});

document.getElementById("resetConfigBtn").addEventListener("click", () => {
  CONFIG = structuredClone(DEFAULT_CONFIG);
  configTextarea.value = JSON.stringify(CONFIG, null, 2);
  configError.style.display = "none";
  renderPortal();
  renderOrbatTree();
  showToast("Reset to default RAFP configuration.");
});

document.getElementById("copyConfigBtn").addEventListener("click", () => {
  const scriptOutput = `const DEFAULT_CONFIG = ${configTextarea.value};`;
  navigator.clipboard.writeText(scriptOutput);
  showToast("Copied `const DEFAULT_CONFIG` script to clipboard!");
});

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3400);
}

// Initialize Portal & Infinite Canvas Engine
renderPortal();
renderOrbatTree();
initOrbatInteractions();
startOrbatPhysicsLoop();
