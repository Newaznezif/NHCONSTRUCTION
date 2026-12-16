import { useState, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js'
import { ArrowUpRight, ArrowRight, Menu, X, Sun, Moon, Building2, HardHat, Ruler, ShieldCheck, MapPin, Phone, Mail, Clock3, CheckCircle2, Droplets, Truck, GraduationCap, Leaf, FileText, Users, BriefcaseBusiness } from 'lucide-react'

const HERO_VIDEOS = [
  'https://raw.githubusercontent.com/Newaznezif/NHCONSTRUCTION/main/8964731-uhd_3840_2160_25fps.mp4',
  'https://raw.githubusercontent.com/Newaznezif/NHCONSTRUCTION/main/12351374_3840_2160_30fps.mp4',
  'https://raw.githubusercontent.com/Newaznezif/NHCONSTRUCTION/main/6164052-hd_1920_1080_30fps.mp4',
]

const services = [
  { n: '01', icon: Building2, title: 'Building Construction', desc: 'Commercial complexes, institutional facilities, educational campuses, healthcare centers and residential developments.' },
  { n: '02', icon: Ruler, title: 'Civil & Road Infrastructure', desc: 'Urban road networks, drainage systems, culverts, bridges and site earthworks.' },
  { n: '03', icon: Droplets, title: 'Water & Sanitation Works', desc: 'Community water supply networks, reservoirs and sustainable utility infrastructure.' },
  { n: '04', icon: HardHat, title: 'Renovation & Structural Upgrades', desc: 'Modernization and structural reinforcement of existing public and commercial facilities.' },
]

const projects = [
  { n: '01', category: 'COMMERCIAL & MIXED-USE', title: 'Abba Jifar Commercial & Office Plaza', location: 'Merkato Area, Jimma City, Oromia', client: 'Jimma Urban Commercial Development Group', status: 'Completed · 2025', detail: 'Construction of a 6-story reinforced concrete commercial building featuring retail spaces, modern office floors, basement parking and full electromechanical installations. Delivered on schedule with zero lost-time safety incidents.', image: 'https://assets.culanth.org/content/_t1528/New_High_Rise.JPG?focal=none&mtime=20191217084844&tmtime=20191223120612', photoCredit: 'Photo: Alise Osis · Jimma high-rise construction', sourceUrl: 'https://culanth.org/fieldsights/blackouts-and-progress-privatization-infrastructure-and-a-developmentalist-state-in-jimma-ethiopia' },
  { n: '02', category: 'INSTITUTIONAL & PUBLIC INFRASTRUCTURE', title: 'Jimma Zone Technical & Secondary Campus Expansion', location: 'Hermata Mentina, Jimma Zone, Oromia', client: 'Oromia Education & Infrastructure Bureau', status: 'Completed · 2024', detail: 'Turnkey construction of modern classroom blocks, science laboratories, administrative offices and accessible sanitation facilities designed to serve over 1,200 students and staff daily.', image: 'https://pbs.twimg.com/media/GreGy-dWEAAa4zE.jpg', photoCredit: 'Photo: Addisu Arega Kitessa · Jimma town park renewal', sourceUrl: 'https://x.com/AddisuAregaK/status/1925155593209184314' },
  { n: '03', category: 'CIVIL & ROAD INFRASTRUCTURE', title: 'Kochi–Seto Semero Urban Access Road & Drainage Network', location: 'Jimma City, Oromia', client: 'Jimma City Administration Road Authority', status: 'Ongoing · Expected completion 2027', detail: '4.2 km of earthworks, sub-base stabilization, asphalt and cobblestone paving, and reinforced concrete stormwater drainage channels aimed at improving urban mobility and flood resilience.', image: 'https://www.ena.et/o/adaptive-media/image/5596953/Preview-1000x0/Jima1.jpg', photoCredit: 'Photo: Ethiopian News Agency · Jimma corridor development', sourceUrl: 'https://www.ena.et/web/eng/w/eng_5597060' },
]

const values = [
  { title: 'Integrity & Transparency', desc: 'We honor our commitments, maintain clear communication with stakeholders and uphold ethical business practices on every contract.' },
  { title: 'Engineering Excellence', desc: 'We apply proven construction methodologies, rigorous material testing and modern equipment to support structural durability.' },
  { title: 'Safety First', desc: 'Every worker, engineer and visitor deserves a safe workplace. We make occupational health and safety a priority.' },
  { title: 'Local Empowerment', desc: 'We invest in Jimma’s workforce through local hiring, skills development and responsible sourcing.' },
]


function InteractiveModel({ language = 'en' }) {
  const tr = (phrase) => translateSite(language, phrase)
  const mountRef = useRef(null)
  const engineRef = useRef(null)
  const [mode, setMode] = useState('exterior')
  const [floor, setFloor] = useState(1)
  const [room, setRoom] = useState('Reception')
  const [locked, setLocked] = useState(false)
  const floors = 4
  const roomMap = {
    1: [{name:'Reception',x:-7,z:5},{name:'Main Lobby',x:0,z:5},{name:'Conference Room',x:7,z:5},{name:'Open Office',x:-7,z:-5},{name:'Private Office',x:2,z:-5},{name:'Restroom',x:8,z:-5}],
    2: [{name:'Design Studio',x:-7,z:5},{name:'Project Office',x:0,z:5},{name:'Meeting Room',x:7,z:5},{name:'Engineering Office',x:-7,z:-5},{name:'Director Office',x:2,z:-5},{name:'Restroom',x:8,z:-5}],
    3: [{name:'Training Room',x:-7,z:5},{name:'Collaboration Hub',x:0,z:5},{name:'Boardroom',x:7,z:5},{name:'Research Office',x:-7,z:-5},{name:'Staff Lounge',x:2,z:-5},{name:'Restroom',x:8,z:-5}],
    4: [{name:'Executive Suite',x:-7,z:5},{name:'Executive Office',x:0,z:5},{name:'Client Lounge',x:7,z:5},{name:'Planning Office',x:-7,z:-5},{name:'Roof Terrace Access',x:2,z:-5},{name:'Restroom',x:8,z:-5}]
  }
  useEffect(() => {
    const host = mountRef.current
    if (!host) return
    const isMobile = window.matchMedia('(max-width: 900px)').matches || (navigator.maxTouchPoints || 0) > 0
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0xe9eee9)
    scene.fog = new THREE.Fog(0xe9eee9, 42, 100)
    const camera = new THREE.PerspectiveCamera(58, host.clientWidth / host.clientHeight, 0.1, 180)
    camera.position.set(30, 23, 32)
    const renderFallback = (error) => {
      console.warn('NH Construction: WebGL unavailable; showing the accessible architectural preview.', error || '')
      engineRef.current = null
      const shell = host.closest('.walkthrough-shell')
      if (shell) shell.classList.add('webgl-fallback-active')
      host.innerHTML = `
        <div class="nc-webgl-fallback" role="region" aria-label="Interactive architectural preview">
          <style>
            .webgl-fallback-active .walkthrough-toolbar,.webgl-fallback-active .walkthrough-controls{display:none!important}
            .nc-webgl-fallback{height:100%;min-height:430px;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:24px;background:radial-gradient(ellipse at 50% 65%,#dce2d3 0%,#e9eee9 68%);color:#26382e;overflow:hidden;font-family:Manrope,Arial,sans-serif}
            .nc-fallback-note{position:absolute;top:16px;left:18px;right:18px;text-align:center;font-size:10px;line-height:1.5;color:#536456}
            .nc-fallback-stage{height:235px;width:min(100%,430px);display:grid;place-items:center;perspective:850px;touch-action:pan-y;cursor:grab}
            .nc-fallback-stage:active{cursor:grabbing}
            .nc-fallback-building{position:relative;width:190px;height:170px;transform-style:preserve-3d;transform:rotateX(-16deg) rotateY(-28deg);transition:transform .08s linear;filter:drop-shadow(18px 20px 12px #26382e30)}
            .nc-fallback-front{position:absolute;inset:0;background:linear-gradient(90deg,#b9c7b8,#eef0e8 20%,#dce5d9);border:2px solid #829385;transform:translateZ(35px);display:flex;flex-direction:column;justify-content:flex-end;padding:8px;gap:5px}
            .nc-fallback-floor{height:30px;display:grid;grid-template-columns:repeat(4,1fr);gap:7px;border-bottom:2px solid #9da99b;padding:3px 0}
            .nc-fallback-floor i{background:linear-gradient(135deg,#8fb7b8,#294b4c);border:2px solid #f1f2e8;box-shadow:inset 0 0 8px #c5e0d8}
            .nc-fallback-roof{position:absolute;top:-35px;left:0;width:190px;height:70px;background:#64765c;border:2px solid #53664e;transform:rotateX(90deg);transform-origin:center bottom}
            .nc-fallback-side{position:absolute;left:190px;top:0;width:70px;height:170px;background:#899a86;border:2px solid #748575;transform:rotateY(90deg) translateZ(-35px);transform-origin:left center;display:flex;flex-direction:column;justify-content:flex-end;padding:8px;gap:5px}
            .nc-fallback-side i{height:30px;background:#416667;border:2px solid #e8eee5}
            .nc-fallback-base{position:absolute;left:50%;bottom:-36px;width:265px;height:70px;transform:translateX(-50%) rotateX(90deg) translateZ(-35px);background:#b6c0ae;border:1px solid #899787}
            .nc-fallback-title{font-size:11px;font-weight:800;letter-spacing:1.2px;text-align:center}
            .nc-fallback-caption{font-size:10px;color:#657365;text-align:center}
            .nc-fallback-pickers{display:flex;flex-direction:column;align-items:center;gap:9px;width:100%;max-width:620px}
            .nc-fallback-label{font-size:9px;font-weight:800;letter-spacing:1.2px;color:#526353}
            .nc-fallback-buttons{display:flex;flex-wrap:wrap;justify-content:center;gap:6px}
            .nc-fallback-buttons button{border:1px solid #aab7a7;background:#f7f8f3;color:#34463e;padding:8px 11px;font:700 10px Manrope,Arial,sans-serif;cursor:pointer}
            .nc-fallback-buttons button[aria-pressed="true"]{background:#344b3d;color:#fff;border-color:#344b3d}
            .nc-fallback-selected{font-size:10px;font-weight:700;color:#34463e;text-align:center}
            @media(max-width:640px){.nc-webgl-fallback{min-height:410px;padding:18px 12px}.nc-fallback-stage{height:205px;transform:scale(.88)}.nc-fallback-note{font-size:9px}}
          </style>
          <div class="nc-fallback-note">The full 3D walkthrough is unavailable on this device. You can still explore the building preview using the floor and room selectors.</div>
          <div class="nc-fallback-stage" aria-label="Drag to rotate the building preview">
            <div class="nc-fallback-building">
              <div class="nc-fallback-roof"></div><div class="nc-fallback-side"><i></i><i></i><i></i><i></i></div>
              <div class="nc-fallback-front">
                <div class="nc-fallback-floor"><i></i><i></i><i></i><i></i></div>
                <div class="nc-fallback-floor"><i></i><i></i><i></i><i></i></div>
                <div class="nc-fallback-floor"><i></i><i></i><i></i><i></i></div>
                <div class="nc-fallback-floor"><i></i><i></i><i></i><i></i></div>
              </div><div class="nc-fallback-base"></div>
            </div>
          </div>
          <div class="nc-fallback-title">FOUR-STOREY COMMERCIAL BUILDING</div>
          <div class="nc-fallback-caption">Drag the model to rotate · Select a floor and room below</div>
          <div class="nc-fallback-pickers">
            <div class="nc-fallback-label">SELECT FLOOR</div>
            <div class="nc-fallback-buttons nc-fallback-floors">
              <button type="button" data-floor="1" aria-pressed="true">Floor 01</button><button type="button" data-floor="2" aria-pressed="false">Floor 02</button><button type="button" data-floor="3" aria-pressed="false">Floor 03</button><button type="button" data-floor="4" aria-pressed="false">Floor 04</button>
            </div>
            <div class="nc-fallback-label">EXPLORE SPACES</div>
            <div class="nc-fallback-buttons nc-fallback-rooms"></div>
            <div class="nc-fallback-selected" aria-live="polite">Floor 01 · Reception</div>
          </div>
        </div>`
      const rooms = {
        1:['Reception','Main Lobby','Conference Room','Open Office','Private Office','Restroom'],
        2:['Design Studio','Project Office','Meeting Room','Engineering Office','Director Office','Restroom'],
        3:['Training Room','Collaboration Hub','Boardroom','Research Office','Staff Lounge','Restroom'],
        4:['Executive Suite','Executive Office','Client Lounge','Planning Office','Roof Terrace Access','Restroom']
      }
      let selectedFloor = 1
      let selectedRoom = rooms[1][0]
      const roomButtons = host.querySelector('.nc-fallback-rooms')
      const selectedLabel = host.querySelector('.nc-fallback-selected')
      const drawRooms = () => {
        roomButtons.innerHTML = ''
        rooms[selectedFloor].forEach(name => {
          const button = document.createElement('button')
          button.type = 'button'
          button.textContent = name
          button.setAttribute('aria-pressed', String(name === selectedRoom))
          button.addEventListener('click', () => {
            selectedRoom = name
            drawRooms()
            selectedLabel.textContent = `Floor 0${selectedFloor} · ${selectedRoom}`
          })
          roomButtons.appendChild(button)
        })
        selectedLabel.textContent = `Floor 0${selectedFloor} · ${selectedRoom}`
      }
      host.querySelectorAll('[data-floor]').forEach(button => button.addEventListener('click', () => {
        selectedFloor = Number(button.dataset.floor)
        selectedRoom = rooms[selectedFloor][0]
        host.querySelectorAll('[data-floor]').forEach(item => item.setAttribute('aria-pressed', String(item === button)))
        drawRooms()
      }))
      drawRooms()
      const stage = host.querySelector('.nc-fallback-stage')
      const model = host.querySelector('.nc-fallback-building')
      let dragging = false, startX = 0, startY = 0, rotationX = -16, rotationY = -28
      stage.addEventListener('pointerdown', event => {
        dragging = true; startX = event.clientX; startY = event.clientY
        stage.setPointerCapture(event.pointerId)
      })
      stage.addEventListener('pointermove', event => {
        if (!dragging) return
        rotationY += (event.clientX - startX) * .65
        rotationX = Math.max(-65, Math.min(25, rotationX + (event.clientY - startY) * .35))
        startX = event.clientX; startY = event.clientY
        model.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`
      })
      const stopDrag = () => { dragging = false }
      stage.addEventListener('pointerup', stopDrag)
      stage.addEventListener('pointercancel', stopDrag)
    }
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({antialias:false, alpha:false, powerPreference:isMobile?'low-power':'high-performance', failIfMajorPerformanceCaveat:false, depth:true, stencil:false, preserveDrawingBuffer:false})
    } catch (error) {
      renderFallback(error)
      return () => { if (host.closest('.walkthrough-shell')) host.closest('.walkthrough-shell').classList.remove('webgl-fallback-active'); host.innerHTML = '' }
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2))
    renderer.setSize(Math.max(1, host.clientWidth), Math.max(1, host.clientHeight))
    renderer.shadowMap.enabled = !isMobile
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    host.appendChild(renderer.domElement)
    const hemi = new THREE.HemisphereLight(0xffffff,0x66705f,2.1); scene.add(hemi)
    const sun = new THREE.DirectionalLight(0xfff2d9, isMobile ? 2.3 : 3.1); sun.position.set(20,35,15); sun.castShadow=!isMobile; if(!isMobile) sun.shadow.mapSize.set(2048,2048); scene.add(sun)
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(180,180),new THREE.MeshStandardMaterial({color:0xcbd3c6,roughness:1})); ground.rotation.x=-Math.PI/2; ground.position.y=-.12; ground.receiveShadow=true; scene.add(ground)
    const building = new THREE.Group(); scene.add(building)
    const mats = {
      concrete:new THREE.MeshStandardMaterial({color:0xd8d9d1,roughness:.86}),
      wall:new THREE.MeshStandardMaterial({color:0xf0eee5,roughness:.9}),
      dark:new THREE.MeshStandardMaterial({color:0x34463e,roughness:.65}),
      glass:isMobile ? new THREE.MeshStandardMaterial({color:0x8fb7b8,metalness:.12,roughness:.35,transparent:true,opacity:.48}) : new THREE.MeshPhysicalMaterial({color:0x8fb7b8,metalness:.25,roughness:.13,transparent:true,opacity:.42,transmission:.12}),
      wood:new THREE.MeshStandardMaterial({color:0x9a7653,roughness:.72}),
      floor:new THREE.MeshStandardMaterial({color:0xb8b8a9,roughness:.9}),
      green:new THREE.MeshStandardMaterial({color:0x82964b,roughness:.8})
    }
    const box=(parent,w,h,d,x,y,z,mat,cast=true)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=cast;m.receiveShadow=true;parent.add(m);return m}
    const floorHeight=3.6, width=24, depth=18, baseY=0
    // Structural frame, floor plates, columns and glazed exterior facade.
    for(let f=0;f<4;f++){
      const y=baseY+f*floorHeight
      box(building,width,.32,depth,0,y,0,mats.concrete)
      for(const x of [-11.2,11.2]) for(const z of [-8.2,8.2]) box(building,.48,floorHeight,.48,x,y+floorHeight/2,z,mats.dark)
      // Glazed front and rear elevations, broken by structural piers.
      for(const z of [-9,9]){
        box(building,width,.22,.35,0,y+floorHeight-.12,z,mats.dark)
        for(let x=-10;x<=10;x+=2.5) box(building,.14,2.55,.18,x,y+1.75,z,mats.dark)
        box(building,width-.3,2.55,.12,0,y+1.75,z,mats.glass,false)
      }
      // Side elevations
      for(const x of [-12,12]){
        box(building,.3,.2,depth,x,y+floorHeight-.12,0,mats.dark)
        for(let z=-7.5;z<=7.5;z+=2.5) box(building,.18,2.55,.14,x,y+1.75,z,mats.dark)
        box(building,.12,2.55,depth-.3,x,y+1.75,0,mats.glass,false)
      }
      // Interior room dividers, with open door gaps between sections.
      const roomY=y+1.65
      for(const z of [0]){
        box(building,7,.0+2.9,.16,-8,roomY,z,mats.wall)
        box(building,5,2.9,.16,9.5,roomY,z,mats.wall)
        box(building,5.7,2.9,.16,-2.7,roomY,z,mats.wall)
        box(building,3.3,2.9,.16,5.8,roomY,z,mats.wall)
      }
      // Core and service rooms; openings are intentionally left as doorways.
      box(building,.18,2.9,5.8,-4,roomY,-5.8,mats.wall)
      box(building,4.2,2.9,.18,8.9,roomY,-3.3,mats.wall)
      box(building,4.2,2.9,.18,8.9,roomY,-8.2,mats.wall)
      box(building,3.4,2.9,.18,-8.3,roomY,5.8,mats.wall)
      // Stair/lift core
      box(building,2.8,2.9,.2,0,roomY,-7.8,mats.dark)
      box(building,.2,2.9,3.4,1.4,roomY,-6.1,mats.dark)
      // Interior finish details: ceiling lights and selected furniture.
      for(const x of [-8,0,8]) for(const z of [-5,5]) {
        if(!isMobile){const light=new THREE.PointLight(0xffe8c2,8,7); light.position.set(x,y+3.1,z); building.add(light)}
        box(building,1.5,.06,.16,x,y+3.32,z,mats.concrete,false)
      }
      if(f===0){
        box(building,4,.78,1.2,-7,y+.72,5.8,mats.wood)
        box(building,2.2,.75,1,1,y+.7,5.8,mats.dark)
      } else {
        for(const x of [-8,0,8]) box(building,2.8,.78,1.2,x,y+.72,5.8,mats.wood)
      }
      // Floor-edge fascia
      box(building,width,.18,.42,0,y+floorHeight-.28,9.1,mats.dark)
    }
    // Roof canopy, parapet and entrance canopy.
    box(building,width+.5,.35,depth+.5,0,4*floorHeight,0,mats.dark)
    box(building,8,.35,3,0,.25,10,mats.dark)
    for(let x=-3;x<=3;x+=3) box(building,.12,2.8,.12,x,1.4,9.2,mats.dark)
    // Landscape planters and approach path.
    for(const x of [-16,16]) {box(building,3,.65,3,x,.3,2,mats.green); for(const dx of [-.7,0,.7]){const tree=new THREE.Mesh(new THREE.SphereGeometry(.7,12,10),new THREE.MeshStandardMaterial({color:0x68865b}));tree.position.set(x+dx,1.4,2);building.add(tree)}}
    // Full compound context: paved access road, sidewalks, parking, boundary wall and gate.
    const world = new THREE.Group(); scene.add(world)
    const asphalt=new THREE.MeshStandardMaterial({color:0x343b3d,roughness:.96})
    const concreteWalk=new THREE.MeshStandardMaterial({color:0xb7b9b1,roughness:.95})
    const curbMat=new THREE.MeshStandardMaterial({color:0x777d78,roughness:1})
    const lineMat=new THREE.MeshStandardMaterial({color:0xe9e6d8,roughness:.9})
    const metal=new THREE.MeshStandardMaterial({color:0x293a34,metalness:.65,roughness:.4})
    const road=box(world,110,.12,10,0,-.015,25,asphalt,false)
    // Road shoulders, raised kerbs and pedestrian sidewalks.
    box(world,110,.18,1,0,.03,19.4,curbMat,false); box(world,110,.18,1,0,.03,30.6,curbMat,false)
    box(world,110,.16,5.2,0,.04,16.3,concreteWalk,false)
    box(world,110,.16,5.2,0,.04,33.7,concreteWalk,false)
    for(let x=-52;x<=52;x+=8) box(world,4,.025,.16,x,.065,25,lineMat,false)
    // Zebra crossing at the main entrance.
    for(let x=-4.5;x<=4.5;x+=1.5) box(world,.82,.025,4.8,x,.075,25, lineMat,false)
    // Driveway apron, accessible pedestrian route and parking bays.
    box(world,13,.12,9,0,.015,12.8,concreteWalk,false)
    box(world,3.2,.025,8,-9,.09,12.6,lineMat,false); box(world,3.2,.025,8,9,.09,12.6,lineMat,false)
    for(let x of [-10,-6,6,10]) box(world,.08,.025,8,x,.095,12.6,lineMat,false)
    // Boundary wall and railings around the landscaped compound.
    for(let x=-34;x<=34;x+=2.4){
      if(Math.abs(x)>6){box(world,.18,1.25,.18,x,.62,35.5,metal);box(world,2.4,.12,.12,x+1.2,1.12,35.5,metal,false)}
      box(world,.18,1.25,.18,x,.62,-25,metal)
      box(world,.12,1.25,.18,-34,.62,x*.72,metal);box(world,.12,1.25,.18,34,.62,x*.72,metal)
    }
    // Gate piers, sliding gate leaves and security booth.
    for(const x of [-6,6]){box(world,.75,3,.75,x,1.5,35.5,mats.dark);box(world,.95,.28,.95,x,3.05,35.5,mats.concrete)}
    for(let x=-5.3;x<=5.3;x+=.55){box(world,.09,2.2,.12,x,1.25,35.5,metal)}
    box(world,4.5,2.7,3,-11,1.35,33.2,mats.wall);box(world,4.7,.15,3.2,-11,2.78,33.2,mats.dark)
    box(world,2.1,1.1,.08,-11,1.75,31.65,mats.glass,false)
    // Compound lighting poles with warm luminaires.
    for(const x of [-25,-15,15,25]){box(world,.16,6,.16,x,3,18,metal);box(world,.9,.12,.35,x,6,18,mats.dark);const lamp=new THREE.PointLight(0xffe4b4,1.5,11);lamp.position.set(x,5.8,18);world.add(lamp)}
    // Trees, clipped hedges and planted beds.
    const treeMat=new THREE.MeshStandardMaterial({color:0x55764c,roughness:1})
    const trunkMat=new THREE.MeshStandardMaterial({color:0x72543a,roughness:1})
    for(const [x,z] of [[-25,8],[-20,8],[20,8],[25,8],[-28,29],[28,29],[-29,-18],[29,-18],[-17,-17],[17,-17]]){
      box(world,1.1,.45,2.4,x,.22,z,mats.green,false)
      const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.16,.23,2.3,8),trunkMat);trunk.position.set(x,1.45,z);trunk.castShadow=true;world.add(trunk)
      const crown=new THREE.Mesh(new THREE.SphereGeometry(1.35,14,12),treeMat);crown.position.set(x,3.1,z);crown.scale.set(1,1.15,1);crown.castShadow=true;world.add(crown)
    }
    // Low landscape edging and entrance signage.
    box(world,12,.7,.45,0,.35,14.5,mats.dark);box(world,9,.08,.48,0,.76,14.5,mats.concrete)
    // Pedestrian figures assembled from articulated primitives; their limbs animate while walking.
    const people=[]
    const skinMats=[0x8b5e43,0x6d4938,0xa87350,0x9a684c].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:.85}))
    const clothing=[0x405d79,0x9b6b36,0x5c6d50,0x7a4f55,0x343f48].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:.9}))
    const makePerson=(x,z,scale,clothIndex,skinIndex,phase)=>{
      const person=new THREE.Group();person.position.set(x,0,z);person.scale.setScalar(scale);world.add(person)
      const skin=skinMats[skinIndex%skinMats.length], shirt=clothing[clothIndex%clothing.length]
      const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.24,.58,4,8),shirt);torso.position.y=1.15;person.add(torso)
      const head=new THREE.Mesh(new THREE.SphereGeometry(.19,12,10),skin);head.position.y=1.72;person.add(head)
      const hair=new THREE.Mesh(new THREE.SphereGeometry(.195,12,8,0,Math.PI*2,0,Math.PI*.55),new THREE.MeshStandardMaterial({color:0x252321,roughness:1}));hair.position.y=1.78;person.add(hair)
      const arms=[],legs=[]
      for(const side of [-1,1]){
        const arm=new THREE.Group();arm.position.set(side*.29,1.38,0);person.add(arm)
        const upper=new THREE.Mesh(new THREE.CapsuleGeometry(.075,.42,3,6),shirt);upper.position.y=-.25;arm.add(upper)
        const hand=new THREE.Mesh(new THREE.SphereGeometry(.075,8,8),skin);hand.position.y=-.52;arm.add(hand);arms.push(arm)
        const leg=new THREE.Group();leg.position.set(side*.13,.82,0);person.add(leg)
        const thigh=new THREE.Mesh(new THREE.CapsuleGeometry(.09,.38,3,7),new THREE.MeshStandardMaterial({color:0x333a3a,roughness:1}));thigh.position.y=-.25;leg.add(thigh)
        const shoe=new THREE.Mesh(new THREE.BoxGeometry(.17,.1,.3),new THREE.MeshStandardMaterial({color:0x252727,roughness:.9}));shoe.position.set(0,-.5,.07);leg.add(shoe);legs.push(leg)
      }
      people.push({person,arms,legs,phase,origin:x,range:5.5,z,direction:clothIndex%2?1:-1})
    }
    makePerson(-13,17.3,.9,0,0,0);makePerson(-7,17.1,.86,1,1,1.2);makePerson(8,17.2,.92,2,2,2.1);makePerson(15,17.1,.84,3,3,3.4);makePerson(2,32.8,.86,4,1,.6);makePerson(-18,32.8,.9,1,0,2.8)
    // Road vehicles with glass cabins, wheels and headlights.
    const makeCar=(x,z,color,flip=false)=>{
      const g=new THREE.Group();g.position.set(x,.08,z);g.rotation.y=flip?Math.PI:0;world.add(g)
      const paint=new THREE.MeshStandardMaterial({color,metalness:.42,roughness:.34})
      box(g,4.1,.72,1.85,0,.65,0,paint)
      box(g,2.25,.82,1.58,-.15,1.38,0,mats.glass,false)
      const wheelMat=new THREE.MeshStandardMaterial({color:0x171a1a,roughness:1})
      for(const wx of [-1.35,1.35])for(const wz of [-.94,.94]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.18,16),wheelMat);w.rotation.z=Math.PI/2;w.position.set(wx,.38,wz);g.add(w)}
      for(const xh of [-1.85,1.85])box(g,.12,.2,.5,xh,.68,.48,new THREE.MeshStandardMaterial({color:xh>0?0xffe5a3:0xb84a3d,emissive:xh>0?0x332000:0x220000}),false)
      return g
    }
    const traffic=[makeCar(-19,23.4,0x526b77),makeCar(17,26.5,0x9b4f3f,true)]
    // Site context animation: pedestrians walk the footpath; traffic moves slowly along the road.
    const animateContext=(time)=>{
      people.forEach(p=>{const t=time*.00042+p.phase;const x=p.origin+Math.sin(t)*p.range;p.person.position.x=x;p.person.rotation.y=Math.cos(t)*.18+(p.direction<0?Math.PI:0);const stride=Math.sin(t*5)*.48;p.legs[0].rotation.x=stride;p.legs[1].rotation.x=-stride;p.arms[0].rotation.x=-stride*.65;p.arms[1].rotation.x=stride*.65})
      traffic[0].position.x=-19+((time*.004)%48);traffic[1].position.x=17-((time*.003)%48)
    }
    const orbit=new OrbitControls(camera,renderer.domElement); orbit.enableDamping=true; orbit.target.set(0,6,0); orbit.maxPolarAngle=Math.PI*.49; orbit.minDistance=15; orbit.maxDistance=65
    const pointer=new PointerLockControls(camera,renderer.domElement)
    const keys={}
    const onKeyDown=e=>{keys[e.code]=true}; const onKeyUp=e=>{keys[e.code]=false}
    const onLock=()=>setLocked(true); const onUnlock=()=>setLocked(false)
    let touchLookId=null, lastTouchX=0, lastTouchY=0
    const onTouchLookStart=e=>{if(!isMobile||activeMode!=='interior'||e.pointerType!=='touch')return;touchLookId=e.pointerId;lastTouchX=e.clientX;lastTouchY=e.clientY;renderer.domElement.setPointerCapture?.(e.pointerId)}
    const onTouchLookMove=e=>{if(touchLookId!==e.pointerId||activeMode!=='interior')return;const dx=e.clientX-lastTouchX,dy=e.clientY-lastTouchY;lastTouchX=e.clientX;lastTouchY=e.clientY;camera.rotation.order='YXZ';camera.rotation.y-=dx*.004;camera.rotation.x=THREE.MathUtils.clamp(camera.rotation.x-dy*.004,-1.2,1.2)}
    const onTouchLookEnd=e=>{if(touchLookId===e.pointerId)touchLookId=null}
    renderer.domElement.addEventListener('pointerdown',onTouchLookStart)
    renderer.domElement.addEventListener('pointermove',onTouchLookMove)
    renderer.domElement.addEventListener('pointerup',onTouchLookEnd)
    renderer.domElement.addEventListener('pointercancel',onTouchLookEnd)
    window.addEventListener('keydown',onKeyDown); window.addEventListener('keyup',onKeyUp); pointer.addEventListener('lock',onLock); pointer.addEventListener('unlock',onUnlock)
    let activeMode='exterior', activeFloor=1
    const enter=(f=1)=>{activeMode='interior';activeFloor=f;orbit.enabled=false;pointer.unlock();camera.position.set(-7, (f-1)*floorHeight+1.65, 5);camera.lookAt(-7,(f-1)*floorHeight+1.65,-2)}
    const exit=()=>{activeMode='exterior';pointer.unlock();orbit.enabled=true;camera.position.set(30,23,32);orbit.target.set(0,6,0);orbit.update()}
    const teleport=(x,z)=>{camera.position.set(x,(activeFloor-1)*floorHeight+1.65,z);camera.lookAt(x, (activeFloor-1)*floorHeight+1.65,z-3)}
    engineRef.current={enter,exit,teleport,renderer,scene,camera,orbit,pointer,setMove:(code,active)=>{keys[code]=active}}
    let frame
    const tick=()=>{frame=requestAnimationFrame(tick);animateContext(performance.now());if(activeMode==='exterior')orbit.update();else{const speed=isMobile?.075:.12;const forward=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0);const side=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0);if(forward||side){const dir=new THREE.Vector3();camera.getWorldDirection(dir);dir.y=0;dir.normalize();const right=new THREE.Vector3().crossVectors(dir,camera.up).negate();camera.position.addScaledVector(dir,forward*speed);camera.position.addScaledVector(right,side*speed);camera.position.x=THREE.MathUtils.clamp(camera.position.x,-10.8,10.8);camera.position.z=THREE.MathUtils.clamp(camera.position.z,-7.8,7.8)}camera.position.y=(activeFloor-1)*floorHeight+1.65}renderer.render(scene,camera)}
    tick()
    const onContextLost=e=>{e.preventDefault();cancelAnimationFrame(frame);renderFallback(new Error('WebGL context lost'))}
    renderer.domElement.addEventListener('webglcontextlost',onContextLost,false)
    const resize=()=>{if(!host.isConnected)return;const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,isMobile?1.25:2));renderer.setSize(w,h)}
    const observer=new ResizeObserver(resize);observer.observe(host)
    return ()=>{cancelAnimationFrame(frame);observer.disconnect();renderer.domElement.removeEventListener('webglcontextlost',onContextLost);renderer.domElement.removeEventListener('pointerdown',onTouchLookStart);renderer.domElement.removeEventListener('pointermove',onTouchLookMove);renderer.domElement.removeEventListener('pointerup',onTouchLookEnd);renderer.domElement.removeEventListener('pointercancel',onTouchLookEnd);window.removeEventListener('keydown',onKeyDown);window.removeEventListener('keyup',onKeyUp);pointer.removeEventListener('lock',onLock);pointer.removeEventListener('unlock',onUnlock);orbit.dispose();renderer.dispose();if(renderer.domElement.parentNode===host)host.removeChild(renderer.domElement);scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose()}});engineRef.current=null}
  },[])
  const goInside=()=>{setMode('interior');engineRef.current?.enter(floor)}
  const goOutside=()=>{setMode('exterior');engineRef.current?.exit()}
  const chooseFloor=f=>{setFloor(f);setRoom(roomMap[f][0].name);if(mode==='interior')engineRef.current?.enter(f)}
  const chooseRoom=r=>{setRoom(r.name);engineRef.current?.teleport(r.x,r.z)}
  const startMove=code=>event=>{event.preventDefault();engineRef.current?.setMove(code,true)}
  const stopMove=code=>event=>{event.preventDefault();engineRef.current?.setMove(code,false)}
  return <section className="model-section section-pad" aria-label={tr('Interactive 3D building walkthrough')}>
    <div className="wrap">
      <div className="model-heading"><div><div className="eyebrow"><span/> {tr('IMMERSIVE 3D EXPERIENCE')}</div><h2>{tr('Step inside.')}<br/><em>{tr('Explore every floor.')}</em></h2></div><p>{tr('Explore an original, illustrative four-storey commercial building. Rotate the exterior, enter the interior, and navigate its rooms and shared spaces.')}</p></div>
      <div className="walkthrough-shell">
        <div className="walkthrough-toolbar"><div className="walkthrough-tabs"><button className={mode==='exterior'?'active':''} onClick={goOutside}>{tr('Exterior view')}</button><button className={mode==='interior'?'active':''} onClick={goInside}>{tr('Enter building')}</button></div><div className="walkthrough-status">{mode==='exterior'?tr('ORBIT · DRAG TO ROTATE'):tr('INTERIOR · FIRST-PERSON VIEW')}</div></div>
        <div className="walkthrough-canvas" ref={mountRef}><div className="walkthrough-overlay">{mode==='exterior'?tr('Drag to rotate · Pinch or scroll to zoom'):tr('Drag to look · Use movement controls or WASD')}</div>{mode==='interior'&&<><button className="walkthrough-look" onClick={()=>engineRef.current?.pointer.lock()}>{tr('Enable 360° look')}</button><div className="touch-walk-controls" aria-label={tr('Touch movement controls')}><button type="button" aria-label="Move forward" onPointerDown={startMove('KeyW')} onPointerUp={stopMove('KeyW')} onPointerLeave={stopMove('KeyW')} onPointerCancel={stopMove('KeyW')}>↑</button><div><button type="button" aria-label="Move left" onPointerDown={startMove('KeyA')} onPointerUp={stopMove('KeyA')} onPointerLeave={stopMove('KeyA')} onPointerCancel={stopMove('KeyA')}>←</button><button type="button" aria-label="Move backward" onPointerDown={startMove('KeyS')} onPointerUp={stopMove('KeyS')} onPointerLeave={stopMove('KeyS')} onPointerCancel={stopMove('KeyS')}>↓</button><button type="button" aria-label="Move right" onPointerDown={startMove('KeyD')} onPointerUp={stopMove('KeyD')} onPointerLeave={stopMove('KeyD')} onPointerCancel={stopMove('KeyD')}>→</button></div></div></>}</div>
        <div className="walkthrough-controls"><div className="floor-picker"><span>{tr('SELECT FLOOR')}</span>{[1,2,3,4].map(f=><button key={f} className={floor===f?'selected':''} onClick={()=>chooseFloor(f)}>0{f}</button>)}</div><div className="room-picker"><span>{tr('EXPLORE ROOMS')} · {tr('FLOOR')} {floor}</span><div>{roomMap[floor].map(r=><button key={r.name} className={room===r.name?'selected':''} onClick={()=>{if(mode==='exterior')goInside();chooseRoom(r)}}>{r.name}</button>)}</div></div><button className="walkthrough-exit" onClick={mode==='exterior'?goInside:goOutside}>{mode==='exterior'?tr('Enter walkthrough'):tr('Back outside')} <ArrowUpRight size={15}/></button></div>
      </div>
      <p className="walkthrough-disclaimer">{tr('Illustrative architectural concept created for website demonstration. It is not an as-built model or a representation of an approved NH Construction project. Room layouts and dimensions are indicative.')}</p>
    </div>
  </section>
}
const uiText = {
  en: { home:'Home', about:'About', services:'Services', projects:'Projects', quality:'Quality & HSE', contact:'Contact', work:'Work with us', eyebrow:'JIMMA · OROMIA · ETHIOPIA', titleStart:'Building the', titleAccent:'foundations', titleEnd:' of tomorrow.', intro:'NH Construction is a licensed general construction and civil engineering enterprise headquartered in Jimma, Ethiopia. We partner with public institutions, private developers and local communities to deliver durable infrastructure, modern commercial landmarks and sustainable public works.', explore:'Explore our projects', discover:'Discover NH', grade:'GRADE 3 LICENSED GENERAL CONTRACTOR', operating:'OPERATING ACROSS ETHIOPIA ↓' },
  am: { home:'መነሻ', about:'ስለ እኛ', services:'አገልግሎቶች', projects:'ፕሮጀክቶች', quality:'ጥራት እና ደህንነት', contact:'ያግኙን', work:'አብረን እንስራ', eyebrow:'ጂማ · ኦሮሚያ · ኢትዮጵያ', titleStart:'የነገን', titleAccent:'መሠረት', titleEnd:' እየገነባን።', intro:'NH Construction በጂማ፣ ኢትዮጵያ የሚገኝ ፈቃድ ያለው የግንባታና የሲቪል ምህንድስና ድርጅት ነው። ዘላቂ መሠረተ ልማትና ዘመናዊ ሕንፃዎችን ለማቅረብ ከተቋማት፣ ከግል ባለሀብቶችና ከማኅበረሰቦች ጋር እንሰራለን።', explore:'ፕሮጀክቶቻችንን ይመልከቱ', discover:'ስለ NH ይወቁ', grade:'ደረጃ 3 ፈቃድ ያለው አጠቃላይ ተቋራጭ', operating:'በመላው ኢትዮጵያ እንሰራለን ↓' },
  om: { home:'Mana', about:'Waa’ee Keenya', services:'Tajaajiloota', projects:'Pirojektoota', quality:'Qulqullinaa fi HSE', contact:'Nu Qunnamaa', work:'Nu Waliin Hojjedhaa', eyebrow:'JIMMA · OROMIYAA · ITOOPHIYAA', titleStart:'Bu’uura', titleAccent:'boruu', titleEnd:' ijaaraa jirra.', intro:'NH Construction dhaabbata ijaarsaa waliigalaa fi injinariingii siiviilii hayyama qabu yoo ta’u, Jimma, Itoophiyaa keessatti argama. Bu’uuraalee misoomaa turan, gamoowwan daldalaa ammayyaa fi hojiiwwan uummataa itti fufiinsa qaban dhiyeessuuf dhaabbilee, invastaroota dhuunfaa fi hawaasa waliin hojjenna.', explore:'Pirojektoota keenya ilaalaa', discover:'NH Beekaa', grade:'KONTRAAKTARA WALIIGALAA HAYYAMA SADARKAA 3', operating:'ITOOPHIYAA GUUTUU KEESSATTI HOJJENNA ↓' }
}

const siteTranslations = {"am":{"ABOUT NH CONSTRUCTION":"ስለ NH CONSTRUCTION","Built on trust.":"በእምነት ላይ የተመሠረተ።","Driven by community.":"በማኅበረሰብ የሚመራ።","OUR VISION":"ራዕያችን","OUR MISSION":"ተልዕኳችን","OUR CAPABILITIES":"የሥራ አቅማችን","Infrastructure for":"ለዕለታዊ","everyday progress.":"እድገት መሠረተ ልማት።","Building Construction":"የሕንፃ ግንባታ","Civil & Road Infrastructure":"ሲቪልና የመንገድ መሠረተ ልማት","Water & Sanitation Works":"የውሃና የንፅህና ሥራዎች","Renovation & Structural Upgrades":"እድሳትና የመዋቅር ማሻሻያ","IMMERSIVE 3D EXPERIENCE":"መሳጭ የ3D ተሞክሮ","Step inside.":"ወደ ውስጥ ይግቡ።","Explore every floor.":"እያንዳንዱን ፎቅ ይመርምሩ።","Exterior view":"የውጭ እይታ","Enter building":"ወደ ሕንፃው ይግቡ","SELECT FLOOR":"ፎቅ ይምረጡ","OUR PROJECTS":"ፕሮጀክቶቻችን","TECHNICAL CAPACITY":"የቴክኒክ አቅም","LEADERSHIP & CAPACITY":"አመራርና አቅም","QUALITY, SAFETY & SUSTAINABILITY":"ጥራት፣ ደህንነትና ዘላቂነት","WHAT GUIDES US":"የሚመሩን እሴቶች","SUPPLIERS & SUBCONTRACTORS":"አቅራቢዎችና ንዑስ ተቋራጮች","CAREERS AT NH":"በNH የሥራ ዕድሎች","CONTACT NH CONSTRUCTION":"NH CONSTRUCTIONን ያግኙ","HEAD OFFICE":"ዋና መሥሪያ ቤት","PHONE":"ስልክ","WORKING HOURS":"የሥራ ሰዓት","PROJECT ENQUIRY":"የፕሮጀክት ጥያቄ","Your name *":"ስም *","Email address *":"ኢሜይል አድራሻ *","Phone number":"ስልክ ቁጥር","Prepare email draft":"የኢሜይል ረቂቅ ያዘጋጁ","About":"ስለ እኛ","Services":"አገልግሎቶች","Projects":"ፕሮጀክቶች","Contact":"ያግኙን"},"om":{"ABOUT NH CONSTRUCTION":"WAA’EE NH CONSTRUCTION","Built on trust.":"Amanamummaa irratti ijaarame.","Driven by community.":"Hawaasaan kan hoogganamu.","OUR VISION":"MUL’ATA KEENYA","OUR MISSION":"ERGAMA KEENYA","OUR CAPABILITIES":"DANDEETTII KEENYA","Infrastructure for":"Bu’uuraalee misoomaa","everyday progress.":"guyyaa guyyaan guddinaaf.","Building Construction":"Ijaarsa Gamoo","Civil & Road Infrastructure":"Bu’uuraalee Siiviilii fi Daandii","Water & Sanitation Works":"Hojii Bishaanii fi Qulqullinaa","Renovation & Structural Upgrades":"Haaromsa fi Fooyya’iinsa Caasaa","IMMERSIVE 3D EXPERIENCE":"MUUXANNOO 3D","Step inside.":"Keessa seenaa.","Explore every floor.":"Darbii hunda daawwadhaa.","Exterior view":"Mul’ata alaa","Enter building":"Gamoo keessa seenaa","SELECT FLOOR":"DARBII FILADHAA","OUR PROJECTS":"PIROJEKTOOTA KEENYA","TECHNICAL CAPACITY":"DANDEETTII TEKNIKAA","LEADERSHIP & CAPACITY":"HOGGANSA FI DANDEETTII","QUALITY, SAFETY & SUSTAINABILITY":"QULQULLINA, NAGEENYA FI ITTI FUFINSAA","WHAT GUIDES US":"WANTI NU QAJEECHU","SUPPLIERS & SUBCONTRACTORS":"DHIYEESSITOO FI KONTRAAKTAROTA XIQQAA","CAREERS AT NH":"CARAA HOOJII NH","CONTACT NH CONSTRUCTION":"NH CONSTRUCTION QUNNAMAA","HEAD OFFICE":"WAJJIRA MUUMMEE","PHONE":"BILBILA","WORKING HOURS":"SA’AATII HOJII","PROJECT ENQUIRY":"GAFFII PIROJEKTII","Your name *":"Maqaa keessan *","Email address *":"Teessoo imeelii *","Phone number":"Lakkoofsa bilbilaa","Prepare email draft":"Qabiyyee imeelii qopheessaa","About":"Waa’ee","Services":"Tajaajiloota","Projects":"Pirojektoota","Contact":"Nu qunnamaa"}};
Object.assign(siteTranslations.am, {"Commercial complexes, institutional facilities, educational campuses, healthcare centers and residential developments.":"የንግድ ሕንፃዎች፣ ተቋማዊ ተቋማት፣ የትምህርት ካምፓሶች፣ የጤና ማዕከላትና የመኖሪያ ልማቶች።","Urban road networks, drainage systems, culverts, bridges and site earthworks.":"የከተማ መንገዶች፣ የፍሳሽ ሥርዓቶች፣ ቦዮች፣ ድልድዮችና የመሬት ዝግጅት ሥራዎች።","Community water supply networks, reservoirs and sustainable utility infrastructure.":"የማኅበረሰብ የውሃ አቅርቦት ኔትወርኮች፣ የውሃ ማጠራቀሚያዎችና ዘላቂ የመገልገያ መሠረተ ልማት።","Modernization and structural reinforcement of existing public and commercial facilities.":"ያሉ የሕዝብና የንግድ ተቋማትን ማዘመንና መዋቅራዊ ማጠናከር።","Founded in Jimma, NH Construction is a construction and engineering firm dedicated to advancing physical infrastructure and urban development in Ethiopia.":"በጂማ የተመሠረተው NH Construction በኢትዮጵያ የመሠረተ ልማትና የከተማ ልማትን ለማሳደግ የሚሠራ የግንባታና የምህንድስና ድርጅት ነው።","Built on integrity, technical precision and reliable execution, we work with government agencies, NGOs, commercial enterprises and private investors. From our headquarters in Jimma, we combine modern engineering standards with deep local expertise. Every project is guided by quality assurance, workplace safety and a commitment to lasting economic value for the communities we serve.":"በታማኝነት፣ በቴክኒክ ትክክለኛነትና በታመነ አፈጻጸም ላይ ተመስርተን ከመንግሥት ተቋማት፣ ከNGOዎች፣ ከንግድ ድርጅቶችና ከግል ባለሀብቶች ጋር እንሠራለን። ከጂማ ዋና መሥሪያ ቤታችን ዘመናዊ የምህንድስና መስፈርቶችን ከአካባቢያዊ እውቀት ጋር እናጣምራለን።","NH Construction states that it operates in accordance with the Ethiopian Building Code Standards (EBCS) and applicable regulatory frameworks. Quality control is applied throughout construction, including soil and concrete compressive-strength testing and structural inspections.":"NH Construction በኢትዮጵያ የሕንፃ ኮድ መስፈርቶች (EBCS) እና በሚመለከቱ የቁጥጥር ማዕቀፎች መሠረት እንደሚሠራ ይገልጻል። የጥራት ቁጥጥር በግንባታው ሂደት ሁሉ ይተገበራል።","Our site priorities include mandatory personal protective equipment, daily toolbox safety briefings, continuous hazard assessments, proper waste management, dust control and protection of surrounding waterways and green spaces.":"በግንባታ ቦታችን የግል መከላከያ መሣሪያዎችን መጠቀም፣ ዕለታዊ የደህንነት ማብራሪያዎች፣ የአደጋ ግምገማ፣ ትክክለኛ የቆሻሻ አያያዝና የአካባቢ ጥበቃ ቅድሚያ ናቸው።","We prioritize local employment, practical internship opportunities for civil engineering and TVET students in Jimma, and support for school renovations, clean-water access and public environmental greening initiatives.":"ለአካባቢው የሥራ ዕድል፣ ለሲቪል ምህንድስናና TVET ተማሪዎች የልምምድ ዕድሎች፣ ለትምህርት ቤቶች እድሳት፣ ለንጹህ ውሃ ተደራሽነትና ለአካባቢ አረንጓዴ ልማት ድጋፍ እንሰጣለን።","We welcome qualified material suppliers, equipment lessors and specialized subcontractors to register in our vendor database. Please send your company profile, valid trade license and tax clearance.":"ብቁ የግንባታ ዕቃ አቅራቢዎችን፣ የመሣሪያ አከራዮችንና ልዩ ንዑስ ተቋራጮችን በአቅራቢዎች መዝገባችን እንዲመዘገቡ እንጋብዛለን።","Join a team where your engineering skills help build community landmarks. We recruit civil engineers, site supervisors, quantity surveyors, heavy machinery operators and safety officers.":"የምህንድስና ክህሎትዎ የማኅበረሰብ ምልክት የሚሆኑ ሕንፃዎችን እንዲገነቡ የሚያግዝበትን ቡድን ይቀላቀሉ።","Contact our Jimma head office for project enquiries, tenders, partnerships and general information.":"ስለ ፕሮጀክቶች፣ ጨረታዎች፣ ትብብሮችና አጠቃላይ መረጃ ለማግኘት የጂማ ዋና መሥሪያ ቤታችንን ያግኙ።","Client:":"ደንበኛ፡","Project information is presented as supplied by NH Construction. Photography is illustrative and should be replaced with approved project photographs before final publication.":"የፕሮጀክት መረጃው በNH Construction እንደቀረበው ተዘጋጅቷል። ፎቶዎቹ ምሳሌያዊ ናቸው።"});
Object.assign(siteTranslations.om, {"Commercial complexes, institutional facilities, educational campuses, healthcare centers and residential developments.":"Gamoo daldalaa, dhaabbilee, mooraa barnootaa, wiirtuu fayyaa fi manneen jireenyaa.","Urban road networks, drainage systems, culverts, bridges and site earthworks.":"Daandiiwwan magaalaa, sirna bishaan yaasaa, bo’oo, riqichaa fi hojii qophii lafaa.","Community water supply networks, reservoirs and sustainable utility infrastructure.":"Neetworkii dhiyeessii bishaanii hawaasaa, kuusaa bishaanii fi bu’uuraalee tajaajila itti fufiinsa qaban.","Modernization and structural reinforcement of existing public and commercial facilities.":"Dhaabbilee mootummaa fi daldalaa jiran haaromsuu fi caasaa isaanii cimsuu.","Founded in Jimma, NH Construction is a construction and engineering firm dedicated to advancing physical infrastructure and urban development in Ethiopia.":"NH Construction Jimma keessatti hundaa’ee dhaabbata ijaarsaa fi injinariingii bu’uuraalee misoomaa fi guddina magaalaa Itoophiyaa guddisuuf hojjetudha.","Built on integrity, technical precision and reliable execution, we work with government agencies, NGOs, commercial enterprises and private investors. From our headquarters in Jimma, we combine modern engineering standards with deep local expertise. Every project is guided by quality assurance, workplace safety and a commitment to lasting economic value for the communities we serve.":"Amanamummaa, sirrii ta’uu tekinikaa fi raawwii amanamaa irratti hundaa’uun dhaabbilee mootummaa, NGO, dhaabbilee daldalaa fi invastaroota dhuunfaa waliin hojjenna. Jimma irraa istaandaardii injinariingii ammayyaa beekumsa naannoo waliin walitti fidna.","NH Construction states that it operates in accordance with the Ethiopian Building Code Standards (EBCS) and applicable regulatory frameworks. Quality control is applied throughout construction, including soil and concrete compressive-strength testing and structural inspections.":"NH Construction akkaataa Istaandaardii Koodii Ijaarsa Itoophiyaa (EBCS) fi dambiiwwan hojiirra oolanitti akka hojjetu ibsa. To’annoon qulqullinaa yeroo ijaarsaa hunda ni raawwatama.","Our site priorities include mandatory personal protective equipment, daily toolbox safety briefings, continuous hazard assessments, proper waste management, dust control and protection of surrounding waterways and green spaces.":"Dursa hojii keenya meeshaalee ittisa dhuunfaa dirqama ta’an, ibsa nageenyaa guyyaa guyyaa, madaallii balaa, bulchiinsa balfaa, to’annoo awwaaraa fi eegumsa naannoo of keessatti qabata.","We prioritize local employment, practical internship opportunities for civil engineering and TVET students in Jimma, and support for school renovations, clean-water access and public environmental greening initiatives.":"Carraa hojii naannoo, carraa shaakala barattoota injinariingii siiviilii fi TVET, haaromsa mana barumsaa, bishaan qulqulluu fi magariisummaa naannoo ni deeggarra.","We welcome qualified material suppliers, equipment lessors and specialized subcontractors to register in our vendor database. Please send your company profile, valid trade license and tax clearance.":"Dhiyeessitoota meeshaalee, kireessitoota meeshaalee fi kontraaktarota xiqqaa gahumsa qaban galmee dhiyeessitootaa keessatti akka galmaa’an ni affeerra.","Join a team where your engineering skills help build community landmarks. We recruit civil engineers, site supervisors, quantity surveyors, heavy machinery operators and safety officers.":"Garee ogummaan injinariingii keessan ijaarsa hawaasaaf gumaachu keessatti makamaa. Injinara siiviilii, to’ataa dirree, safartuu baay’inaa fi hojjettoota nageenyaa ni qacarina.","Contact our Jimma head office for project enquiries, tenders, partnerships and general information.":"Gaaffii pirojektii, dorgommii, tumsa fi odeeffannoo waliigalaaf waajjira muummee Jimmaa qunnamaa.","Client:":"Maamila:","Project information is presented as supplied by NH Construction. Photography is illustrative and should be replaced with approved project photographs before final publication.":"Odeeffannoon pirojektii akkuma NH Construction dhiyeessetti dhiyaate. Suuraaleen fakkeenyaaf kan oolaniidha."});
Object.assign(siteTranslations.am, {"Commercial complexes, institutional facilities, educational campuses, healthcare centers and residential developments.":"የንግድ ሕንፃዎች፣ ተቋማዊ ተቋማት፣ የትምህርት ካምፓሶች፣ የጤና ማዕከላትና የመኖሪያ ልማቶች።","Urban road networks, drainage systems, culverts, bridges and site earthworks.":"የከተማ መንገዶች፣ የፍሳሽ ሥርዓቶች፣ ቦዮች፣ ድልድዮችና የመሬት ዝግጅት ሥራዎች።","Community water supply networks, reservoirs and sustainable utility infrastructure.":"የማኅበረሰብ የውሃ አቅርቦት ኔትወርኮች፣ የውሃ ማጠራቀሚያዎችና ዘላቂ መሠረተ ልማት።","Modernization and structural reinforcement of existing public and commercial facilities.":"ያሉ የሕዝብና የንግድ ተቋማትን ማዘመንና መዋቅራዊ ማጠናከር።","Founded in Jimma, NH Construction is a construction and engineering firm dedicated to advancing physical infrastructure and urban development in Ethiopia.":"በጂማ የተመሠረተው NH Construction በኢትዮጵያ የመሠረተ ልማትና የከተማ ልማትን ለማሳደግ የሚሠራ የግንባታና የምህንድስና ድርጅት ነው።","Built on integrity, technical precision and reliable execution, we work with government agencies, NGOs, commercial enterprises and private investors. From our headquarters in Jimma, we combine modern engineering standards with deep local expertise. Every project is guided by quality assurance, workplace safety and a commitment to lasting economic value for the communities we serve.":"በታማኝነት፣ በቴክኒክ ትክክለኛነትና በታመነ አፈጻጸም ላይ ተመስርተን ከመንግሥት ተቋማት፣ NGOዎች፣ ከንግድ ድርጅቶችና ከግል ባለሀብቶች ጋር እንሠራለን። ከጂማ ዋና መሥሪያ ቤታችን ዘመናዊ የምህንድስና መስፈርቶችን ከአካባቢያዊ እውቀት ጋር እናጣምራለን።","Operations at NH Construction are led by civil engineers, project managers, quantity surveyors and site supervisors with over a decade of field experience across diverse terrains and project scales.":"የNH Construction ሥራዎች በተለያዩ የመሬት ሁኔታዎችና የፕሮጀክት መጠኖች ከአሥር ዓመት በላይ ልምድ ባላቸው የሲቪል መሐንዲሶች፣ የፕሮጀክት አስተዳዳሪዎችና የግንባታ ቦታ ተቆጣጣሪዎች ይመራሉ።","Supported by an owned fleet of earthmoving machinery, concrete mixers and transport vehicles, the company maintains operational control from groundbreaking to final handover.":"በራሱ የመሬት ቁፋሮ ማሽኖች፣ የኮንክሪት ማቀላቀያዎችና የትራንስፖርት ተሽከርካሪዎች በመደገፍ ከመጀመሪያ ግንባታ እስከ የመጨረሻ ርክክብ ድረስ ሥራውን ይቆጣጠራል።","Quality assurance, safe work practices and environmental responsibility guide our construction activities.":"የጥራት ማረጋገጫ፣ የሥራ ደህንነትና የአካባቢ ኃላፊነት የግንባታ ሥራዎቻችንን ይመራሉ።","Integrity & Transparency":"ታማኝነትና ግልጽነት","We honor our commitments, maintain clear communication with stakeholders and uphold ethical business practices on every contract.":"ቃል ኪዳኖቻችንን እንጠብቃለን፣ ከባለድርሻ አካላት ጋር ግልጽ ግንኙነት እንጠብቃለን፣ በእያንዳንዱ ውልም ሥነ-ምግባራዊ የንግድ አሠራርን እናከብራለን።","Engineering Excellence":"የምህንድስና ብቃት","We apply proven construction methodologies, rigorous material testing and modern equipment to support structural durability.":"የመዋቅር ዘላቂነትን ለማረጋገጥ የተረጋገጡ የግንባታ ዘዴዎችን፣ ጥብቅ የቁሳቁስ ምርመራንና ዘመናዊ መሣሪያዎችን እንጠቀማለን።","Safety First":"ደህንነት ቅድሚያ","Every worker, engineer and visitor deserves a safe workplace. We make occupational health and safety a priority.":"እያንዳንዱ ሠራተኛ፣ መሐንዲስና ጎብኚ ደህንነቱ የተጠበቀ የሥራ ቦታ ሊኖረው ይገባል። የሥራ ጤናና ደህንነትን ቅድሚያ እንሰጣለን።","Local Empowerment":"የአካባቢ ማብቃት","We invest in Jimma’s workforce through local hiring, skills development and responsible sourcing.":"በአካባቢው ቅጥር፣ የክህሎት ልማትና ኃላፊነት ያለው ግዥ በጂማ የሰው ኃይል ላይ ኢንቨስት እናደርጋለን።","All rights reserved.":"መብቱ በሕግ የተጠበቀ ነው።"});
Object.assign(siteTranslations.om, {"Commercial complexes, institutional facilities, educational campuses, healthcare centers and residential developments.":"Gamoo daldalaa, dhaabbilee, mooraa barnootaa, wiirtuu fayyaa fi manneen jireenyaa.","Urban road networks, drainage systems, culverts, bridges and site earthworks.":"Daandiiwwan magaalaa, sirna bishaan yaasaa, bo’oo, riqichaa fi hojii qophii lafaa.","Community water supply networks, reservoirs and sustainable utility infrastructure.":"Neetworkii dhiyeessii bishaanii hawaasaa, kuusaa bishaanii fi bu’uuraalee tajaajila itti fufiinsa qaban.","Modernization and structural reinforcement of existing public and commercial facilities.":"Dhaabbilee mootummaa fi daldalaa jiran haaromsuu fi caasaa isaanii cimsuu.","Founded in Jimma, NH Construction is a construction and engineering firm dedicated to advancing physical infrastructure and urban development in Ethiopia.":"NH Construction Jimma keessatti hundaa’ee dhaabbata ijaarsaa fi injinariingii bu’uuraalee misoomaa fi guddina magaalaa Itoophiyaa guddisuuf hojjetudha.","Built on integrity, technical precision and reliable execution, we work with government agencies, NGOs, commercial enterprises and private investors. From our headquarters in Jimma, we combine modern engineering standards with deep local expertise. Every project is guided by quality assurance, workplace safety and a commitment to lasting economic value for the communities we serve.":"Amanamummaa, sirrii ta’uu tekinikaa fi raawwii amanamaa irratti hundaa’uun dhaabbilee mootummaa, NGO, dhaabbilee daldalaa fi invastaroota dhuunfaa waliin hojjenna. Jimma irraa istaandaardii injinariingii ammayyaa beekumsa naannoo waliin walitti fidna.","Operations at NH Construction are led by civil engineers, project managers, quantity surveyors and site supervisors with over a decade of field experience across diverse terrains and project scales.":"Hojiiwwan NH Construction injinaroota siiviilii, bulchitoota pirojektii fi to’attoota dirree muuxannoo waggaa kudhanii ol qabanin hoogganamu.","Supported by an owned fleet of earthmoving machinery, concrete mixers and transport vehicles, the company maintains operational control from groundbreaking to final handover.":"Meeshaalee hojii lafaa, makaa konkiriitii fi konkolaattota geejjibaa ofii isaatiin deeggaramee, dhaabbatichi hojii jalqabaa irraa hanga dabarsa xumuraatti to’ata.","Quality assurance, safe work practices and environmental responsibility guide our construction activities.":"Mirkaneessi qulqullinaa, nageenyi hojii fi itti gaafatamummaan naannoo hojii ijaarsaa keenya ni qajeelchu.","We honor our commitments, maintain clear communication with stakeholders and uphold ethical business practices on every contract.":"Waadaa keenya ni kabajna, qaamolee dhimmi ilaallatu waliin ifatti ni qunnamna, hojii daldalaa naamusa qabu ni hordofna.","We apply proven construction methodologies, rigorous material testing and modern equipment to support structural durability.":"Turtii caasaa mirkaneessuuf mala ijaarsaa mirkanaa’e, qorannoo meeshaalee fi meeshaalee ammayyaa fayyadamna.","Every worker, engineer and visitor deserves a safe workplace. We make occupational health and safety a priority.":"Hojjetaan, injinarri fi daaw’ataan hundi bakka hojii nageenya qabu qabaachuu qaba. Fayyaa fi nageenya hojii dursa kennina.","We invest in Jimma’s workforce through local hiring, skills development and responsible sourcing.":"Qacarrii naannoo, guddina dandeettii fi bittaa itti gaafatamummaa qabuun humna hojii Jimmaa irratti invast goona."});
Object.assign(siteTranslations.am, {"COMMERCIAL & MIXED-USE":"የንግድና ብዙ አገልግሎት ሕንፃ","INSTITUTIONAL & PUBLIC INFRASTRUCTURE":"ተቋማዊና የሕዝብ መሠረተ ልማት","CIVIL & ROAD INFRASTRUCTURE":"ሲቪልና የመንገድ መሠረተ ልማት","Abba Jifar Commercial & Office Plaza":"አባ ጅፋር የንግድና የቢሮ ሕንፃ","Jimma Zone Technical & Secondary Campus Expansion":"የጅማ ዞን ቴክኒክና ሁለተኛ ደረጃ ትምህርት ቤት ማስፋፊያ","Kochi–Seto Semero Urban Access Road & Drainage Network":"ኮቺ–ሴቶ ሰመሮ የከተማ መዳረሻ መንገድና የፍሳሽ ኔትወርክ","Merkato Area, Jimma City, Oromia":"መርካቶ አካባቢ፣ ጅማ ከተማ፣ ኦሮሚያ","Hermata Mentina, Jimma Zone, Oromia":"ሄርማታ መንቲና፣ ጅማ ዞን፣ ኦሮሚያ","Jimma City, Oromia":"ጅማ ከተማ፣ ኦሮሚያ","Completed · 2025":"ተጠናቋል · 2025","Completed · 2024":"ተጠናቋል · 2024","Ongoing · Expected completion 2027":"በሂደት ላይ · በ2027 ይጠናቀቃል","Jimma Urban Commercial Development Group":"የጅማ ከተማ የንግድ ልማት ቡድን","Oromia Education & Infrastructure Bureau":"የኦሮሚያ ትምህርትና መሠረተ ልማት ቢሮ","Jimma City Administration Road Authority":"የጅማ ከተማ አስተዳደር የመንገድ ባለሥልጣን","Construction of a 6-story reinforced concrete commercial building featuring retail spaces, modern office floors, basement parking and full electromechanical installations. Delivered on schedule with zero lost-time safety incidents.":"የስድስት ፎቅ የብረት ኮንክሪት የንግድ ሕንፃ ግንባታ፤ የመሸጫ ቦታዎች፣ ዘመናዊ የቢሮ ወለሎች፣ የታችኛው የመኪና ማቆሚያና የኤሌክትሮሜካኒካል ተከላዎችን ያካትታል።","Turnkey construction of modern classroom blocks, science laboratories, administrative offices and accessible sanitation facilities designed to serve over 1,200 students and staff daily.":"ከ1,200 በላይ ተማሪዎችንና ሠራተኞችን ለማገልገል የተዘጋጁ ዘመናዊ የመማሪያ ክፍሎች፣ የሳይንስ ላቦራቶሪዎች፣ የአስተዳደር ቢሮዎችና ተደራሽ የንፅህና ተቋማት ግንባታ።","4.2 km of earthworks, sub-base stabilization, asphalt and cobblestone paving, and reinforced concrete stormwater drainage channels aimed at improving urban mobility and flood resilience.":"የ4.2 ኪ.ሜ የመሬት ሥራ፣ የመሠረት ንጣፍ ማጠናከር፣ አስፋልትና ኮብልስቶን ንጣፍ፣ እንዲሁም የዝናብ ውሃ ማስወገጃ ቻናሎች ግንባታ።"});
Object.assign(siteTranslations.om, {"COMMERCIAL & MIXED-USE":"Daldalaa fi tajaajila walmakaa","INSTITUTIONAL & PUBLIC INFRASTRUCTURE":"Dhaabbilee fi bu’uuraalee misoomaa uummataa","CIVIL & ROAD INFRASTRUCTURE":"Bu’uuraalee siiviilii fi daandii","Abba Jifar Commercial & Office Plaza":"Abba Jifar Gamoo Daldalaa fi Waajjiraa","Jimma Zone Technical & Secondary Campus Expansion":"Bal’ina Kaampaasii Tekinikaa fi Sadarkaa Lammaffaa Godina Jimmaa","Kochi–Seto Semero Urban Access Road & Drainage Network":"Daandii Seensaa Magaalaa fi Neetworkii Bishaan Yaasaa Kochi–Seto Semero","Merkato Area, Jimma City, Oromia":"Naannoo Merkato, Magaalaa Jimmaa, Oromiyaa","Hermata Mentina, Jimma Zone, Oromia":"Hermata Mentina, Godina Jimmaa, Oromiyaa","Jimma City, Oromia":"Magaalaa Jimmaa, Oromiyaa","Completed · 2025":"Xumurame · 2025","Completed · 2024":"Xumurame · 2024","Ongoing · Expected completion 2027":"Hojii irra jira · 2027 xumurama","Jimma Urban Commercial Development Group":"Garee Misooma Daldalaa Magaalaa Jimmaa","Oromia Education & Infrastructure Bureau":"Biiroo Barnootaa fi Bu’uuraalee Misoomaa Oromiyaa","Jimma City Administration Road Authority":"Abbaa Taayitaa Daandii Bulchiinsa Magaalaa Jimmaa","Construction of a 6-story reinforced concrete commercial building featuring retail spaces, modern office floors, basement parking and full electromechanical installations. Delivered on schedule with zero lost-time safety incidents.":"Gamoo daldalaa konkiriitii jabeefame darbii ja’a qabu ijaaruu; iddoowwan gurgurtaa, waajjira ammayyaa, bakka konkolaataa gadi-aanaa fi sirna elektiroomekaanikaa guutuu qaba.","Turnkey construction of modern classroom blocks, science laboratories, administrative offices and accessible sanitation facilities designed to serve over 1,200 students and staff daily.":"Kutaa barnootaa ammayyaa, laaboraatoorii saayinsii, waajjira bulchiinsaa fi tajaajila qulqullinaa namoota qaama miidhamtootaaf mijatu ijaaruu; guyyaatti barattootaa fi hojjettoota 1,200 ol tajaajila.","4.2 km of earthworks, sub-base stabilization, asphalt and cobblestone paving, and reinforced concrete stormwater drainage channels aimed at improving urban mobility and flood resilience.":"Hojii lafaa km 4.2, jabeessa bu’uuraa, daandii asfaaltii fi cobblestone, akkasumas bo’oo bishaan roobaa konkiriitii jabeefame ijaaruu."});
Object.assign(siteTranslations.am, {"of tomorrow in Ethiopia.":"ኢትዮጵያ ውስጥ።","Building construction":"የሕንፃ ግንባታ","Civil & road infrastructure":"ሲቪልና የመንገድ መሠረተ ልማት","Water & sanitation":"ውሃና ንፅህና","Renovation & structural upgrades":"እድሳትና መዋቅራዊ ማሻሻያ","Tenders & partnerships":"ጨረታዎችና ትብብሮች","Careers":"የሥራ ዕድሎች","Other":"ሌላ","Choose language":"ቋንቋ ይምረጡ","Enquire about ":"ስለዚህ አገልግሎት ይጠይቁ፡ ","Interactive 3D building walkthrough":"የ3D ሕንፃ ጉብኝት","Your email app should open with a pre-filled enquiry. Review the details and send it from your email account. If no email app opens, contact info@ncconstruction.et directly.":"የኢሜይል መተግበሪያዎ በተሞላ የጥያቄ ረቂቅ መክፈት አለበት። ዝርዝሩን ይመርምሩና ከኢሜይል መለያዎ ይላኩ።","Move forward":"ወደ ፊት ይሂዱ","Move left":"ወደ ግራ ይሂዱ","Move backward":"ወደ ኋላ ይሂዱ","Move right":"ወደ ቀኝ ይሂዱ"});
Object.assign(siteTranslations.om, {"of tomorrow in Ethiopia.":"Itoophiyaa keessatti.","Building construction":"Ijaarsa gamoo","Civil & road infrastructure":"Bu’uuraalee siiviilii fi daandii","Water & sanitation":"Bishaanii fi qulqullina","Renovation & structural upgrades":"Haaromsa fi fooyya’iinsa caasaa","Tenders & partnerships":"Dorgommii fi tumsa","Careers":"Carraa hojii","Other":"Kan biraa","Choose language":"Afaan filadhaa","Enquire about ":"Waa’ee tajaajila kanaa gaafadhaa: ","Interactive 3D building walkthrough":"Daawwannaa gamoo 3D","Your email app should open with a pre-filled enquiry. Review the details and send it from your email account. If no email app opens, contact info@ncconstruction.et directly.":"Appiin imeelii keessan gaaffii dursee guutameen banamuu qaba. Odeeffannoo mirkaneessaa, achiis imeelii keessan irraa ergaa.","Move forward":"Fuulduratti deemaa","Move left":"Bitaa deemaa","Move backward":"Duuba deebi’aa","Move right":"Mirga deemaa","We aim to empower local talent and uphold environmental responsibility in the way we design, manage and execute our work.":"Karoora, bulchiinsa fi raawwii hojii keenyaan dandeettii naannoo cimsuu fi itti gaafatamummaa naannoo kabajuu barbaanna.","To be one of Ethiopia’s most respected and reliable construction brands.":"Dhaabbilee ijaarsaa Itoophiyaa keessatti kabajamoo fi amanamoo ta’an keessaa tokko ta’uu.","Recognized for engineering excellence, workplace safety and transformative community impact.":"Ogummaa injinariingii, nageenya hojii fi dhiibbaa jijjiiramaa hawaasa irratti uumamuun beekamuu.","Deliver high-standard projects safely, on schedule and within budget.":"Pirojektoota sadarkaa olaanaa qaban nageenyaan, yeroo fi baajata keessatti xumuru.","Integrity & Transparency":"Amanamummaa fi Iftoomina","We honor our commitments, maintain clear communication with stakeholders and uphold ethical business practices on every contract.":"Waadaa keenya ni kabajna, qaamolee dhimmi ilaallatu waliin ifatti ni qunnamna, hojii daldalaa naamusa qabu ni hordofna.","Engineering Excellence":"Cimina Injinariingii","We apply proven construction methodologies, rigorous material testing and modern equipment to support structural durability.":"Turtii caasaa mirkaneessuuf mala ijaarsaa mirkanaa’e, qorannoo meeshaalee fi meeshaalee ammayyaa fayyadamna.","Safety First":"Nageenya Dursa","Every worker, engineer and visitor deserves a safe workplace. We make occupational health and safety a priority.":"Hojjetaan, injinarri fi daaw’ataan hundi bakka hojii nageenya qabu qabaachuu qaba. Fayyaa fi nageenya hojii dursa kennina.","Local Empowerment":"Dandeettii Naannoo Cimsuu","We invest in Jimma’s workforce through local hiring, skills development and responsible sourcing.":"Qacarrii naannoo, guddina dandeettii fi bittaa itti gaafatamummaa qabuun humna hojii Jimmaa irratti invast goona."});
const translateSite = (language, phrase) => siteTranslations[language]?.[phrase] || phrase;

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const heroVideoRef = useRef(null)
  const [heroVideoIndex, setHeroVideoIndex] = useState(0)
  useEffect(() => {
    const video = heroVideoRef.current
    if (!video) return
    video.load()
    video.play().catch(() => {})
  }, [heroVideoIndex])
  const [language, setLanguage] = useState(() => localStorage.getItem('nc-site-language') || 'en')
  useEffect(() => { document.documentElement.lang = language; localStorage.setItem('nc-site-language', language) }, [language])
  const [darkMode, setDarkMode] = useState(false)
  const t = uiText[language]
  const tr = (phrase) => translateSite(language, phrase)
  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
  }, [darkMode])
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: 'Building construction', message: '' })
  const [sent, setSent] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent((language==='am'?'የፕሮጀክት ጥያቄ':language==='om'?'Gaaffii pirojektii':'Project enquiry') + ' — ' + form.service)
    const body = encodeURIComponent((language==='am'?'ስም':'Name') + ': ' + form.name + '\n' + (language==='am'?'ኢሜይል':'Email') + ': ' + form.email + '\n' + (language==='am'?'ስልክ':'Phone') + ': ' + form.phone + '\n' + (language==='am'?'አገልግሎት':'Service') + ': ' + form.service + '\n\n' + (language==='am'?'የፕሮጀክት ዝርዝር':'Project details') + ':\n' + form.message)
    window.location.href = 'mailto:info@ncconstruction.et?subject=' + subject + '&body=' + body
    setSent(true)
  }

  return <>
    <div className="announcement"><span>NH CONSTRUCTION <i>•</i> JIMMA, ETHIOPIA</span><span className="announcement-right">{tr('Building the foundations of tomorrow')}</span></div>
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu} aria-label="NH Construction home"><span className="brand-mark"><span>NH</span><i /></span><span className="brand-copy"><b>NH<span>.</span></b><small>CONSTRUCTION</small></span></a>
      <div className="header-tools">
        <label className="language-control" aria-label={tr('Choose language')}><span>文</span><select value={language} onChange={e=>setLanguage(e.target.value)}><option value="en">EN</option><option value="am">አማ</option><option value="om">AF</option></select></label>
        <button className="theme-toggle" onClick={()=>setDarkMode(v=>!v)} aria-label={darkMode?'Switch to light mode':'Switch to dark mode'} title={darkMode?'Light mode':'Dark mode'}>{darkMode?<Sun size={18}/>:<Moon size={18}/>}</button>
        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      </div>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#home" onClick={closeMenu}>{t.home}</a><a href="#about" onClick={closeMenu}>{t.about}</a><a href="#services" onClick={closeMenu}>{t.services}</a><a href="#projects" onClick={closeMenu}>{t.projects}</a><a href="#quality" onClick={closeMenu}>{t.quality}</a><a href="#contact" onClick={closeMenu}>{t.contact}</a><a className="nav-cta" href="#contact" onClick={closeMenu}>{t.work} <ArrowUpRight size={16} /></a>
      </nav>
    </header>

    <main>
      <section className="hero" id="home">
        <video ref={heroVideoRef} className="hero-video" src={HERO_VIDEOS[heroVideoIndex]} autoPlay muted playsInline preload="auto" aria-label="NH Construction project footage playing continuously" onCanPlay={(event) => { event.currentTarget.play().catch(() => {}); }} onEnded={() => setHeroVideoIndex(index => (index + 1) % HERO_VIDEOS.length)} /><div className="hero-shade" />
        <div className="hero-content wrap">
          <div className="eyebrow light"><span /> {t.eyebrow}</div>
          <h1>{t.titleStart}<br/><em>{t.titleAccent}</em>{t.titleEnd}</h1>
          <p>{t.intro}</p>
          <div className="hero-actions"><a className="button button-lime" href="#projects">{t.explore} <ArrowUpRight size={17} /></a><a className="text-link light-link" href="#about">{t.discover} <ArrowRight size={17} /></a></div>
        </div>
        <div className="hero-bottom wrap"><span>{t.grade}</span><span>{t.operating}</span></div>
        <div className="hero-stamp"><span>NH</span><small>BUILT IN<br />JIMMA</small></div>
      </section>

      <section className="stats-band"><div className="wrap stats-grid"><div><b>Grade 3</b><span>{tr('Licensed general contractor')}</span></div><div><b>35+</b><span>{tr('Completed & active projects')}</span></div><div><b>100%</b><span>{tr('Commitment to code compliance')}</span></div><div><b>Jimma</b><span>{tr('Serving Oromia & nationwide')}</span></div></div></section>

      <section className="intro section-pad" id="about"><div className="wrap intro-grid">
        <div><div className="eyebrow"><span /> {tr('ABOUT NH CONSTRUCTION')}</div><h2>{tr('Built on trust.')}<br /><em>{tr('Driven by community.')}</em></h2></div>
        <div className="intro-copy"><p className="lead">{tr('Founded in Jimma, NH Construction is a construction and engineering firm dedicated to advancing physical infrastructure and urban development in Ethiopia.')}</p><p>{tr('Built on integrity, technical precision and reliable execution, we work with government agencies, NGOs, commercial enterprises and private investors. From our headquarters in Jimma, we combine modern engineering standards with deep local expertise. Every project is guided by quality assurance, workplace safety and a commitment to lasting economic value for the communities we serve.')}</p><a className="text-link" href="#contact">{tr('Start a conversation')} <ArrowUpRight size={17} /></a></div>
      </div></section>

      <section className="purpose-section"><div className="wrap purpose-grid"><article><div className="eyebrow"><span /> {tr('OUR VISION')}</div><h3>{tr('To be one of Ethiopia’s most respected and reliable construction brands.')}</h3><p>{tr('Recognized for engineering excellence, workplace safety and transformative community impact.')}</p></article><article><div className="eyebrow"><span /> {tr('OUR MISSION')}</div><h3>{tr('Deliver high-standard projects safely, on schedule and within budget.')}</h3><p>{tr('We aim to empower local talent and uphold environmental responsibility in the way we design, manage and execute our work.')}</p></article></div></section>

      <section className="services section-pad" id="services"><div className="wrap"><div className="section-heading"><div><div className="eyebrow"><span /> {tr('OUR CAPABILITIES')}</div><h2>{tr('Infrastructure for')}<br /><em>{tr('everyday progress.')}</em></h2></div><p>{tr('From buildings and roads to water systems and structural upgrades, our capabilities support essential places and services.')}</p></div><div className="service-grid">{services.map(s => <article className="service-card" key={s.n}><div className="service-top"><span>{s.n}</span><s.icon size={25} strokeWidth={1.5} /></div><h3>{tr(s.title)}</h3><p>{tr(s.desc)}</p><a href="#contact" aria-label={tr('Enquire about ') + tr(s.title)}><ArrowUpRight size={20} /></a></article>)}</div></div></section>

      <InteractiveModel language={language} />

      <section className="project-section section-pad" id="projects"><div className="wrap"><div className="section-heading project-heading"><div><div className="eyebrow light"><span /> {tr('OUR PROJECTS')}</div><h2>{tr('Work that makes')}<br /><em>{tr('a lasting difference.')}</em></h2></div><p>{tr('We measure success by the durability of our structures and the positive impact they bring to daily life in Jimma and across the region.')}</p></div><div className="project-list">{projects.map(p => <article className="case-study" key={p.n}><div className="case-image" role="img" aria-label={p.photoCredit} title={p.photoCredit} style={{backgroundImage:'url(' + p.image + ')'}}><span>{p.n}</span><a className="photo-credit" href={p.sourceUrl} target="_blank" rel="noreferrer">{p.photoCredit}</a></div><div className="case-content"><span className="case-category">{tr(p.category)}</span><h3>{tr(p.title)}</h3><div className="case-meta"><span><MapPin size={13}/>{tr(p.location)}</span><span><CheckCircle2 size={13}/>{tr(p.status)}</span></div><p>{tr(p.detail)}</p><small>{tr('Client:')} {tr(p.client)}</small></div></article>)}</div><p className="portfolio-note">{tr('Project information is presented as supplied by NH Construction. Photos show publicly documented construction and urban infrastructure in Jimma for local context; they are credited reference images, not verified NH Construction project photographs. Obtain image-use permission before final publication.')}</p></div></section>

      <section className="leadership section-pad"><div className="wrap leadership-grid"><div className="leadership-visual"><img src="https://assets.culanth.org/content/_t1528/New_High_Rise.JPG?focal=none&mtime=20191217084844&tmtime=20191223120612" alt="Building construction site in Jimma, Ethiopia"/><div className="image-caption"><span>{tr('TECHNICAL CAPACITY')}</span><b>{tr('Local expertise.')}<br/>{tr('Professional delivery.')}</b></div></div><div className="leadership-copy"><div className="eyebrow"><span/> {tr('LEADERSHIP & CAPACITY')}</div><h2>{tr('Experience that')}<br/><em>{tr('moves projects forward.')}</em></h2><p>{tr('Operations at NH Construction are led by civil engineers, project managers, quantity surveyors and site supervisors with over a decade of field experience across diverse terrains and project scales.')}</p><p>{tr('Supported by an owned fleet of earthmoving machinery, concrete mixers and transport vehicles, the company maintains operational control from groundbreaking to final handover.')}</p><div className="capacity-points"><span><Truck/> {tr('Construction equipment & transport')}</span><span><Users/> {tr('Engineering and site teams')}</span><span><Ruler/> {tr('Project planning & supervision')}</span></div></div></div></section>

      <section className="quality-section section-pad" id="quality"><div className="wrap"><div className="section-heading"><div><div className="eyebrow"><span/> {tr('QUALITY, SAFETY & SUSTAINABILITY')}</div><h2>{tr('Built responsibly.')}<br/><em>{tr('Built to endure.')}</em></h2></div><p>{tr('Quality assurance, safe work practices and environmental responsibility guide our construction activities.')}</p></div><div className="quality-grid"><article><ShieldCheck/><h3>{tr('Quality assurance & compliance')}</h3><p>{tr('NH Construction states that it operates in accordance with the Ethiopian Building Code Standards (EBCS) and applicable regulatory frameworks. Quality control is applied throughout construction, including soil and concrete compressive-strength testing and structural inspections.')}</p></article><article><HardHat/><h3>{tr('Health, safety & environment')}</h3><p>{tr('Our site priorities include mandatory personal protective equipment, daily toolbox safety briefings, continuous hazard assessments, proper waste management, dust control and protection of surrounding waterways and green spaces.')}</p></article><article><Leaf/><h3>{tr('Community impact')}</h3><p>{tr('We prioritize local employment, practical internship opportunities for civil engineering and TVET students in Jimma, and support for school renovations, clean-water access and public environmental greening initiatives.')}</p></article></div></div></section>

      <section className="values-section"><div className="wrap"><div className="eyebrow light"><span/> {tr('WHAT GUIDES US')}</div><h2>{tr('Our values are')}<br/><em>{tr('how we build.')}</em></h2><div className="values-grid">{values.map((v,i)=><article key={v.title}><span>0{i+1}</span><h3>{tr(v.title)}</h3><p>{tr(v.desc)}</p></article>)}</div></div></section>

      <section className="opportunities section-pad"><div className="wrap opportunity-grid"><article><div className="eyebrow"><span/> {tr('SUPPLIERS & SUBCONTRACTORS')}</div><h2>{tr("Let's build")}<br/><em>{tr('strong partnerships.')}</em></h2><p>{tr('We welcome qualified material suppliers, equipment lessors and specialized subcontractors to register in our vendor database. Please send your company profile, valid trade license and tax clearance.')}</p><a className="button button-dark" href="mailto:procurement@ncconstruction.et">{tr('Contact procurement')} <ArrowUpRight size={17}/></a></article><article><div className="eyebrow"><span/> {tr('CAREERS AT NH')}</div><h2>{tr('Build your')}<br/><em>{tr('career with us.')}</em></h2><p>{tr('Join a team where your engineering skills help build community landmarks. We recruit civil engineers, site supervisors, quantity surveyors, heavy machinery operators and safety officers.')}</p><a className="button button-dark" href="mailto:careers@ncconstruction.et">{tr('Send your CV')} <ArrowUpRight size={17}/></a></article></div></section>

      <section className="contact section-pad" id="contact"><div className="wrap contact-grid"><div className="contact-copy"><div className="eyebrow light"><span/> {tr('CONTACT NH CONSTRUCTION')}</div><h2>{tr("Let's build")}<br/>{tr('what comes')} <em>{tr('next.')}</em></h2><p>{tr('Contact our Jimma head office for project enquiries, tenders, partnerships and general information.')}</p><div className="contact-details"><div><MapPin/><span><small>{tr('HEAD OFFICE')}</small><b>Near Jimma City Commercial Center, 3rd Floor, Jimma, Oromia, Ethiopia</b></span></div><div><Phone/><span><small>{tr('PHONE')}</small><b>+251 47 111 4820 / +251 91 780 4512</b></span></div><div><Mail/><span><small>{tr('GENERAL INQUIRIES')}</small><b>info@ncconstruction.et</b></span></div><div><Clock3/><span><small>{tr('WORKING HOURS')}</small><b>Monday – Saturday, 8:00 AM – 5:30 PM</b></span></div></div></div>
        <form className="contact-form" onSubmit={submit}><div className="form-heading"><span>{tr('PROJECT ENQUIRY')}</span><small>{tr('Fields marked * are required')}</small></div><div className="form-row"><label>{tr('Your name *')}<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder={tr('Full name')}/></label><label>{tr('Email address *')}<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label></div><div className="form-row"><label>{tr('Phone number')}<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+251 ..."/></label><label>{tr("I'm interested in")}<select value={form.service} onChange={e=>setForm({...form,service:e.target.value})}><option value="Building construction">{tr('Building construction')}</option><option value="Civil & road infrastructure">{tr('Civil & road infrastructure')}</option><option value="Water & sanitation">{tr('Water & sanitation')}</option><option value="Renovation & structural upgrades">{tr('Renovation & structural upgrades')}</option><option value="Tenders & partnerships">{tr('Tenders & partnerships')}</option><option value="Careers">{tr('Careers')}</option><option value="Other">{tr('Other')}</option></select></label></div><label>{tr('Tell us about your enquiry *')}<textarea required rows="4" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder={tr('Share a few details about your project or enquiry...')}/></label><button className="button button-lime form-submit" type="submit">{tr('Prepare email draft')} <ArrowUpRight size={17}/></button>{sent&&<p className="form-feedback" role="status">Your email app should open with a pre-filled enquiry. Review the details and send it from your email account. If no email app opens, contact info@ncconstruction.et directly.</p>}<small className="form-privacy">{tr('Your information is used to respond to your enquiry.')}</small></form>
      </div></section>
    </main>

    <footer className="footer"><div className="wrap footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark"><span>NH</span><i/></span><span className="brand-copy"><b>NH<span>.</span></b><small>CONSTRUCTION</small></span></a><p>{tr('Building the foundations of tomorrow')}<br/>{tr('of tomorrow in Ethiopia.')}</p><div className="footer-links"><a href="#about">{tr('About')}</a><a href="#services">{tr('Services')}</a><a href="#projects">{tr('Projects')}</a><a href="#quality">{tr('Quality & HSE')}</a><a href="#contact">{tr('Contact')}</a></div><div className="footer-contact"><a href="mailto:info@ncconstruction.et">info@ncconstruction.et</a><a href="mailto:projects@ncconstruction.et">{tr('Tenders & partnerships')}</a><a href="mailto:media@ncconstruction.et">{tr('Media & press')}</a></div></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} NH Construction. {tr('All rights reserved.')}</span><span>Jimma, Oromia, Ethiopia</span></div></footer>
  </>
}

export default App