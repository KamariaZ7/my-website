import { useState, useEffect } from "react";

// --- การตั้งค่าเสียงประกอบ (Sound Effects) ---
const SOUNDS = {
  disarm: "https://assets.mixkit.co/active_storage/sfx/2003/2003-preview.mp3",    // เสียงปลดกลไก
  die: "https://assets.mixkit.co/active_storage/sfx/3146/3146-preview.mp3",       // เสียงเกมโอเวอร์ (พลาด)
  win: "https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3"        // เสียงชนะ/เข้าเส้นชัย
};

const playSound = (type) => {
  const audio = new Audio(SOUNDS[type]);
  audio.volume = 0.4; // ปรับความดังของเสียง (0.0 - 1.0)
  // ใช้ catch เพื่อป้องกัน Error ในกรณีที่เบราว์เซอร์บล็อกการเล่นเสียงอัตโนมัติ
  audio.play().catch(e => console.log("ไม่สามารถเล่นเสียงได้:", e)); 
};

// --- การตั้งค่ากราฟิก Isometric ---
const TILE_W = 60;
const TILE_H = 30;
const Z_H = 15;

const TILE_TYPE = {
  VOID: 0,
  GRASS: 1,
  PATH: 2,
  GOAL: 3,       // เส้นชัย (สีทอง)
  SPIKE: 4,      // หนาม (หลบอย่างเดียว)
  BEAR_TRAP: 5,  // กับดักสัตว์
  BOMB: 6        // ระเบิด (ปลดได้ และพรานเดินข้ามไม่ได้)
};

// --- ข้อมูลด่านทั้ง 5 ด่าน ---
const LEVELS = [
  {
    id: 1, title: "ด่าน 1: วิ่งหนีเข้าป่าลึก", desc: "เดินตามทางเพื่อไปยังพื้นที่ปลอดภัย (สีทอง) ลองฝึกกะระยะให้ชินก่อน พื้นที่สีเขียวสามารถเดินได้นะ!",
    start: { x: 0, y: 1, dir: 0 }, hunterStart: null,
    map: [
      [1, 1, 1, 1, 1],
      [2, 2, 2, 1, 1],
      [1, 1, 2, 2, 3],
      [1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1],
    ]
  },
  {
    id: 2, title: "ด่าน 2: เสียงฝีเท้าจากด้านหลัง", desc: "นายพรานมาแล้ว! เขาจะเดินตามคุณ 1 ก้าวทุกครั้งที่คุณขยับหรือหันหน้า รีบวิ่งเข้าล่ะ!",
    start: { x: 1, y: 1, dir: 0 }, hunterStart: { x: 1, y: 4 },
    map: [
      [1, 1, 1, 1, 1],
      [1, 2, 2, 2, 3],
      [1, 2, 1, 1, 1],
      [1, 2, 1, 1, 1],
      [1, 2, 1, 1, 1],
    ]
  },
  {
    id: 3, title: "ด่าน 3: ดงหนามอันตราย", desc: "ระวังหนามแหลม (สีเทา)! คุณเดินเหยียบไม่ได้ ต้องหาทางอ้อม ดังนั้นอย่าอ้อมเพลินจนโดนจับล่ะ",
    start: { x: 0, y: 0, dir: 0 }, hunterStart: { x: 0, y: 4 },
    map: [
      [2, 2, 2, 1, 1],
      [2, 4, 2, 1, 1],
      [2, 4, 2, 2, 2],
      [2, 4, 4, 4, 2],
      [2, 2, 2, 2, 3],
    ]
  },
  {
    id: 4, title: "ด่าน 4: กับดักเหล็กกล้า", desc: "เจอพุ่มไม้ที่มีกับดักสัตว์ (สีแดง) ให้หันหน้าเข้าหามันแล้วใช้คำสั่ง disarm() ก่อนเดินผ่าน",
    start: { x: 0, y: 2, dir: 0 }, hunterStart: { x: 0, y: 4 },
    map: [
      [1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1],
      [2, 2, 5, 2, 3],
      [2, 1, 1, 1, 1],
      [2, 1, 1, 1, 1],
    ]
  },
  {
    id: 5, title: "ด่าน 5: เขาวงกตระเบิดเวลา (Final)", desc: "นายพรานไม่สามารถเดินข้ามระเบิด (สีดำ) หรือเหวได้! ใช้ระเบิดเหล่านี้บล็อกทางเดินนายพราน และหาทางปลดระเบิดลูกที่ขวางทางคุณเพื่อหนีรอด",
    start: { x: 0, y: 0, dir: 0 }, hunterStart: { x: 5, y: 0 },
    map: [
      [2, 2, 2, 6, 2, 2], 
      [2, 0, 2, 2, 2, 2], 
      [2, 0, 6, 0, 0, 2], 
      [2, 0, 2, 2, 4, 2], 
      [2, 2, 6, 2, 2, 2], 
      [0, 0, 0, 0, 2, 3]  
    ]
  }
];

// --- กราฟิก SVG ---
const IsoBlock = ({ x, y, z, type }) => {
  if (type === TILE_TYPE.VOID) return null; 

  const left = (x - y) * (TILE_W / 2);
  const top = (x + y) * (TILE_H / 2) - (z * Z_H);
  
  let colors = { top: '#a7f3d0', left: '#34d399', right: '#059669' }; 
  if (type === TILE_TYPE.PATH) colors = { top: '#e2e8f0', left: '#cbd5e1', right: '#94a3b8' };
  if (type === TILE_TYPE.GOAL) colors = { top: '#fef08a', left: '#fde047', right: '#eab308' };
  if (type === TILE_TYPE.SPIKE) colors = { top: '#94a3b8', left: '#64748b', right: '#475569' };
  if (type === TILE_TYPE.BEAR_TRAP) colors = { top: '#334155', left: '#1e293b', right: '#0f172a' };
  if (type === TILE_TYPE.BOMB) colors = { top: '#475569', left: '#334155', right: '#1e293b' }; 

  return (
    <div style={{ position: 'absolute', left: `calc(50% + ${left}px)`, top: `${100 + top}px` }}>
      <svg width={TILE_W} height={TILE_H + Z_H * 2} style={{ position: 'absolute', left: -TILE_W/2, top: -TILE_H/2 }}>
        <polygon points={`0,${TILE_H/2} ${TILE_W/2},${TILE_H} ${TILE_W/2},${TILE_H+Z_H} 0,${TILE_H/2+Z_H}`} fill={colors.left} />
        <polygon points={`${TILE_W/2},${TILE_H} ${TILE_W},${TILE_H/2} ${TILE_W},${TILE_H/2+Z_H} ${TILE_W/2},${TILE_H+Z_H}`} fill={colors.right} />
        <polygon points={`${TILE_W/2},0 ${TILE_W},${TILE_H/2} ${TILE_W/2},${TILE_H} 0,${TILE_H/2}`} fill={colors.top} />
        
        {type === TILE_TYPE.SPIKE && <polygon points={`${TILE_W/2},${TILE_H*0.2} ${TILE_W*0.3},${TILE_H*0.8} ${TILE_W*0.7},${TILE_H*0.8}`} fill="#cbd5e1" />}
        {type === TILE_TYPE.BEAR_TRAP && <circle cx={TILE_W/2} cy={TILE_H/2} r="8" fill="#ef4444" />}
        {type === TILE_TYPE.GOAL && <circle cx={TILE_W/2} cy={TILE_H/2} r="10" fill="#ffffff" opacity="0.6" />}
        
        {type === TILE_TYPE.BOMB && (
          <g transform={`translate(${TILE_W/2}, ${TILE_H/2 - 5})`}>
            <circle cx="0" cy="0" r="12" fill="#111" />
            <path d="M 0,-12 Q 5,-20 12,-15" stroke="#fca5a5" strokeWidth="2" fill="none" />
            <circle cx="12" cy="-15" r="3" fill="#ef4444" />
          </g>
        )}
      </svg>
    </div>
  );
};

const Deer = ({ x, y, dir }) => {
  const left = (x - y) * (TILE_W / 2);
  const top = (x + y) * (TILE_H / 2);
  const scaleX = (dir === 0 || dir === 3) ? -1 : 1; 

  return (
    <div style={{ position: 'absolute', left: `calc(50% + ${left}px)`, top: `${100 + top - 45}px`, width: '40px', height: '50px', marginLeft: '-20px', transform: `scaleX(${scaleX})`, transition: 'all 0.4s ease', zIndex: 10 }}>
      <svg viewBox="0 0 100 120">
        <path d="M40,30 Q30,10 20,20" stroke="#d4a373" strokeWidth="6" fill="none" />
        <path d="M60,30 Q70,10 80,20" stroke="#d4a373" strokeWidth="6" fill="none" />
        <rect x="25" y="50" width="50" height="40" fill="#a0522d" rx="10" />
        <rect x="30" y="25" width="40" height="35" fill="#cd853f" rx="8" />
        <circle cx="40" cy="40" r="4" fill="#111" />
        <circle cx="60" cy="40" r="4" fill="#111" />
        <circle cx="50" cy="50" r="5" fill="#333" />
        <rect x="30" y="90" width="8" height="20" fill="#8b4513" />
        <rect x="62" y="90" width="8" height="20" fill="#8b4513" />
      </svg>
    </div>
  );
};

const Hunter = ({ x, y }) => {
  const left = (x - y) * (TILE_W / 2);
  const top = (x + y) * (TILE_H / 2);

  return (
    <div style={{ position: 'absolute', left: `calc(50% + ${left}px)`, top: `${100 + top - 45}px`, width: '40px', height: '50px', marginLeft: '-20px', transition: 'all 0.4s linear', zIndex: 9 }}>
      <svg viewBox="0 0 100 120">
        <rect x="35" y="20" width="30" height="30" fill="#ffcccb" rx="15" />
        <rect x="30" y="15" width="40" height="10" fill="#b91c1c" rx="5" />
        <rect x="25" y="50" width="50" height="45" fill="#b91c1c" rx="8" />
        <rect x="30" y="95" width="15" height="20" fill="#1e3a8a" />
        <rect x="55" y="95" width="15" height="20" fill="#1e3a8a" />
        <circle cx="40" cy="35" r="3" fill="#000" />
        <circle cx="60" cy="35" r="3" fill="#000" />
      </svg>
    </div>
  );
};

export default function Page1() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);

  const [player, setPlayer] = useState({ x: 0, y: 0, dir: 0 });
  const [hunter, setHunter] = useState(null);
  const [grid, setGrid] = useState([]);
  const [code, setCode] = useState("");
  const [status, setStatus] = useState("รอคำสั่ง...");
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    const savedLevel = localStorage.getItem("deerEscapeLevel");
    let initialLevel = savedLevel ? parseInt(savedLevel, 10) : 0;
    
    if (initialLevel >= LEVELS.length) {
      setGameFinished(true);
      initialLevel = 0;
    }
    
    setLevelIndex(initialLevel);
    setIsLoaded(true);
    loadLevelData(initialLevel);
  }, []);

  const loadLevelData = (index) => {
    const lvl = LEVELS[index];
    setPlayer({ ...lvl.start });
    setHunter(lvl.hunterStart ? { ...lvl.hunterStart } : null);
    setGrid(JSON.parse(JSON.stringify(lvl.map))); 
    setCode("");
    setStatus(`เริ่มด่าน ${index + 1}: พิมพ์คำสั่งเพื่อหลบหนี`);
    localStorage.setItem("deerEscapeLevel", index);
  };

  const nextLevel = () => {
    const nextIdx = levelIndex + 1;
    if (nextIdx < LEVELS.length) {
      setLevelIndex(nextIdx);
      loadLevelData(nextIdx);
    } else {
      setGameFinished(true);
      localStorage.setItem("deerEscapeLevel", LEVELS.length);
    }
  };

  const playAgain = () => {
    setGameFinished(false);
    setLevelIndex(0);
    loadLevelData(0);
  };

  const runCode = async () => {
    if (isRunning) return;
    setIsRunning(true);
    
    const curLevel = LEVELS[levelIndex];
    let curPlayer = { ...curLevel.start };
    let curHunter = curLevel.hunterStart ? { ...curLevel.hunterStart } : null;
    let curGrid = JSON.parse(JSON.stringify(curLevel.map));
    
    setPlayer(curPlayer);
    setHunter(curHunter);
    setGrid(curGrid);
    setStatus("กำลังวิ่งหนี...");

    let processedCode = code;
    const repeatRegex = /repeat\((\d+)\)\s*\{([^}]+)\}/gi;
    processedCode = processedCode.replace(repeatRegex, (_, num, cmds) => {
      let repeatedStr = "";
      for (let i = 0; i < parseInt(num, 10); i++) repeatedStr += cmds + "\n";
      return repeatedStr;
    });

    const lines = processedCode.split('\n').map(l => l.trim().toLowerCase()).filter(l => l);

    for (let i = 0; i < lines.length; i++) {
      let line = lines[i];
      let { x, y, dir } = curPlayer;
      let actionTaken = false;

      if (line === "turnleft()") {
        curPlayer.dir = (dir + 3) % 4;
        actionTaken = true;
      } 
      else if (line === "turnright()") {
        curPlayer.dir = (dir + 1) % 4;
        actionTaken = true;
      } 
      else if (line === "disarm()") {
        let tx = x, ty = y;
        if (dir === 0) tx += 1; if (dir === 1) ty += 1;
        if (dir === 2) tx -= 1; if (dir === 3) ty -= 1;
        
        if (ty >= 0 && ty < curGrid.length && tx >= 0 && tx < curGrid[0].length) {
          if (curGrid[ty][tx] === TILE_TYPE.BEAR_TRAP || curGrid[ty][tx] === TILE_TYPE.BOMB) {
            curGrid[ty][tx] = TILE_TYPE.PATH; 
            playSound('disarm'); // เล่นเสียงปลดกับดัก
            setStatus("ปลดกับดักสำเร็จ!");
          }
        }
        actionTaken = true;
      }
      else if (line === "moveforward()") {
        let nx = x, ny = y;
        if (dir === 0) nx += 1; if (dir === 1) ny += 1;
        if (dir === 2) nx -= 1; if (dir === 3) ny -= 1;

        if (ny < 0 || ny >= curGrid.length || nx < 0 || nx >= curGrid[0].length || curGrid[ny][nx] === TILE_TYPE.VOID) {
          playSound('die'); // เล่นเสียงตกเหว (เกมโอเวอร์)
          setStatus(`บรรทัด ${i+1}: กวางตกหน้าผา!`);
          setIsRunning(false); return;
        }
        if (curGrid[ny][nx] === TILE_TYPE.SPIKE || curGrid[ny][nx] === TILE_TYPE.BEAR_TRAP || curGrid[ny][nx] === TILE_TYPE.BOMB) {
          playSound('die'); // เล่นเสียงโดนกับดัก (เกมโอเวอร์)
          setStatus(`บรรทัด ${i+1}: กวางโดนระเบิด/กับดัก! เกมโอเวอร์`);
          setPlayer({ ...curPlayer, x: nx, y: ny });
          setIsRunning(false); return;
        }

        curPlayer.x = nx;
        curPlayer.y = ny;
        actionTaken = true;
      } 
      else {
        setStatus(`ข้อผิดพลาด: ไม่รู้จักคำสั่ง '${line}'`);
        setIsRunning(false); return;
      }

      setPlayer({ ...curPlayer });
      setGrid([...curGrid]);

      // --- AI ของนายพราน ---
      if (actionTaken && curHunter) {
        let hx = curHunter.x;
        let hy = curHunter.y;
        
        let diffX = curPlayer.x - hx;
        let diffY = curPlayer.y - hy;
        
        const isHunterWalkable = (cx, cy) => {
          if (cy < 0 || cy >= curGrid.length || cx < 0 || cx >= curGrid[0].length) return false;
          const t = curGrid[cy][cx];
          return t === TILE_TYPE.GRASS || t === TILE_TYPE.PATH || t === TILE_TYPE.GOAL;
        };

        let hMoved = false;

        if (Math.abs(diffX) > Math.abs(diffY)) {
          if (diffX > 0 && isHunterWalkable(hx+1, hy)) { hx++; hMoved = true; }
          else if (diffX < 0 && isHunterWalkable(hx-1, hy)) { hx--; hMoved = true; }
          
          if (!hMoved && diffY !== 0) {
            if (diffY > 0 && isHunterWalkable(hx, hy+1)) { hy++; hMoved = true; }
            else if (diffY < 0 && isHunterWalkable(hx, hy-1)) { hy--; hMoved = true; }
          }
        } else if (diffY !== 0) {
          if (diffY > 0 && isHunterWalkable(hx, hy+1)) { hy++; hMoved = true; }
          else if (diffY < 0 && isHunterWalkable(hx, hy-1)) { hy--; hMoved = true; }
          
          if (!hMoved && diffX !== 0) {
            if (diffX > 0 && isHunterWalkable(hx+1, hy)) { hx++; hMoved = true; }
            else if (diffX < 0 && isHunterWalkable(hx-1, hy)) { hx--; hMoved = true; }
          }
        }

        curHunter.x = hx;
        curHunter.y = hy;
        setHunter({ ...curHunter });

        if (curHunter.x === curPlayer.x && curHunter.y === curPlayer.y) {
          playSound('die'); // เล่นเสียงโดนพรานจับ (เกมโอเวอร์)
          setStatus("เกมโอเวอร์! นายพรานตามจับคุณได้แล้ว");
          setIsRunning(false); return;
        }
      }

      if (curGrid[curPlayer.y][curPlayer.x] === TILE_TYPE.GOAL) {
        playSound('win'); // เล่นเสียงเข้าเส้นชัย (ชนะ)
        setStatus("🎉 รอดพ้นการไล่ล่าสำเร็จ! คุณพิชิตป่านี้ได้แล้ว");
        setIsRunning(false); return;
      }

      await new Promise(resolve => setTimeout(resolve, 350));
    }

    if (curGrid[curPlayer.y][curPlayer.x] !== TILE_TYPE.GOAL) {
      setStatus("วิ่งจนหยุดแล้ว แต่ยังไม่ถึงพื้นที่ปลอดภัย ลองเขียนโค้ดใหม่ดูนะ");
    }
    setIsRunning(false);
  };

  if (!isLoaded) return <div style={{ padding: '20px', textAlign: 'center' }}>กำลังโหลดเกม...</div>;

  if (gameFinished) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', backgroundColor: '#ecfdf5', fontFamily: 'sans-serif' }}>
        <h1 style={{ color: '#059669', fontSize: '2.5rem' }}>🏆 ยินดีด้วย! คุณรอดพ้นจากป่าได้สำเร็จ 🏆</h1>
        <p style={{ fontSize: '1.2rem', color: '#334155' }}>สุดยอดนักเขียนโค้ด คุณเอาชีวิตรอดจากบททดสอบหุบเหวได้แล้ว!</p>
        <button onClick={playAgain} style={{ marginTop: '20px', padding: '15px 30px', fontSize: '18px', fontWeight: 'bold', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
          🔄 เล่นใหม่อีกครั้ง
        </button>
      </div>
    );
  }

  const curLevel = LEVELS[levelIndex];
  let blocks = [];
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      if (grid[y][x] > 0) blocks.push({ x, y, z: 0, type: grid[y][x] });
    }
  }

  const isAtGoal = grid[player.y] && grid[player.y][player.x] === TILE_TYPE.GOAL;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px', padding: '20px', fontFamily: 'sans-serif', backgroundColor: '#f0fdf4', minHeight: '100vh' }}>
      
      <div style={{ position: 'relative', width: '500px', height: '420px', backgroundColor: '#dcfce7', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>
        {blocks.map((b, i) => <IsoBlock key={`block-${i}`} x={b.x} y={b.y} z={b.z} type={b.type} />)}
        <Deer x={player.x} y={player.y} dir={player.dir} />
        {hunter && <Hunter x={hunter.x} y={hunter.y} />}
      </div>

      <div style={{ maxWidth: '500px', width: '100%' }}>
        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }}>
          <h2 style={{ marginTop: 0, color: '#166534' }}>{curLevel.title}</h2>
          <p style={{ color: '#475569', fontSize: '14px', marginBottom: '15px', lineHeight: '1.5' }}>{curLevel.desc}</p>
          
          <div style={{ backgroundColor: '#f1f5f9', padding: '12px', borderRadius: '8px', fontSize: '14px', marginBottom: '15px' }}>
            <strong>คู่มือโค้ดคำสั่งของกวางน้อย:</strong><br/>
            <code>moveForward()</code> - เดินหน้า<br/>
            <code>turnLeft()</code>, <code>turnRight()</code> - หันซ้าย/ขวา<br/>
            <code>disarm()</code> - ปลดกับดักสัตว์ (สีแดง) หรือ ระเบิด (สีดำ) ที่อยู่ตรงหน้า<br/>
            <code>repeat(ตัวเลข) {"{"} คำสั่ง {"}"}</code> - ทำซ้ำคำสั่ง<br/>
            <div style={{ backgroundColor: '#e2e8f0', padding: '8px', marginTop: '6px', borderRadius: '6px' }}>
              <span style={{ fontSize: '12px', color: '#475569' }}>
                เช่น <code>repeat(3) {"{"} moveForward() {"}"}</code> (เดินหน้า 3 ก้าว)
              </span>
            </div>
            <span style={{ color: '#ef4444', fontSize: '12px', display: 'block', marginTop: '8px' }}>
              *ข้อควรระวัง: ทุกๆ 1 คำสั่งของคุณ นายพรานจะขยับตามมา 1 ก้าวเสมอ!
            </span>
          </div>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            disabled={isRunning || isAtGoal}
            placeholder="พิมพ์โค้ดของคุณที่นี่..."
            style={{ width: '100%', height: '160px', fontFamily: 'monospace', fontSize: '15px', padding: '15px', borderRadius: '8px', border: '2px solid #cbd5e1', marginBottom: '15px', boxSizing: 'border-box' }}
          />

          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              onClick={runCode} disabled={isRunning || isAtGoal}
              style={{ flex: 1, padding: '12px', fontSize: '16px', fontWeight: 'bold', backgroundColor: (isRunning || isAtGoal) ? '#9ca3af' : '#22c55e', color: 'white', border: 'none', borderRadius: '8px', cursor: (isRunning || isAtGoal) ? 'not-allowed' : 'pointer' }}
            >
              {isRunning ? 'กำลังหนี...' : '▶ รันโค้ดหลบหนี'}
            </button>
            <button 
              onClick={() => loadLevelData(levelIndex)} disabled={isRunning}
              style={{ padding: '12px', fontSize: '16px', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '8px', cursor: isRunning ? 'not-allowed' : 'pointer' }}
            >
              🔄 รีเซ็ต
            </button>
          </div>

          <div style={{ marginTop: '15px', padding: '15px', backgroundColor: '#0f172a', color: '#34d399', borderRadius: '8px', fontFamily: 'monospace', minHeight: '50px' }}>
            &gt; {status}
          </div>

          {isAtGoal && (
            <button 
              onClick={nextLevel}
              style={{ marginTop: '15px', width: '100%', padding: '15px', fontSize: '16px', fontWeight: 'bold', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', animation: 'pulse 2s infinite' }}
            >
              วิ่งไปด่านถัดไป ➔
            </button>
          )}
        </div>
      </div>
      <style>{`
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7); }
          70% { box-shadow: 0 0 0 10px rgba(59, 130, 246, 0); }
          100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
        }
      `}</style>
    </div>
  );
}