const $ = id => document.getElementById(id);

let audioCtx=null;
function audio(){ if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)(); }
function beep(freq,dur,type="sine",gainVal=.04){ audio(); const osc=audioCtx.createOscillator(), gain=audioCtx.createGain(); osc.type=type; osc.frequency.value=freq; gain.gain.value=gainVal; osc.connect(gain); gain.connect(audioCtx.destination); osc.start(); gain.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+dur); osc.stop(audioCtx.currentTime+dur); }
function sfx(name){ if(name==="click")beep(260,.05,"triangle",.025); if(name==="alarm"){beep(740,.18,"square",.05);setTimeout(()=>beep(740,.18,"square",.05),300)} if(name==="safe")beep(650,.2,"sine",.04); if(name==="fail")beep(80,.35,"sawtooth",.06); if(name==="button")beep(520,.08,"sine",.04); }

const introSteps = [
  ["黑屏中，远处传来一声电梯到站提示。", "doorOpen"],
  ["电梯门已经打开。你向里面走去。", "walkIn"],
  ["一个陌生人随后走进来，站在你的右侧。", "strangerEnter"],
  ["你低头看向控制面板。", "lookPanel"],
  ["右侧伸来一只手，按下了17楼。", "press17"],
  ["你的手伸向按钮，按下19楼。", "press19"],
  ["19楼。你的住所。也是这栋建筑的顶层。", "caption"],
  ["电梯门缓缓关闭。", "doorClose"],
  ["楼层显示停在17。电梯开始上升。", "rise17"],
  ["楼层显示变为18。", "rise18"],
  ["突然，电梯猛烈抖动。", "shake", true],
  ["17。18。19。ERR。██。SYSTEM。", "glitch", true],
  ["检测到两名参与者。游戏正在初始化。", "system"],
  ["身份分配完成。", "ruleIdentity"],
  ["RULE 01：本局仅允许一名参与者存活。", "rule01", true],
  ["RULE 02：追击者在身份确认完成前与你形成有效接触，立即获胜。", "rule02"],
  ["RULE 03：逃逸者找到守卫并完成身份确认，立即获胜。", "rule03"],
  ["RULE 04：19楼前，电梯锁定上行。", "rule04"],
  ["RULE 05：报警按钮只能在电梯内使用。", "rule05"],
  ["RULE 06：电梯内无法接收守卫无线电。", "rule06"],
  ["RULE 07：公共模式后，电梯开门只会广播：电梯已被再次使用。", "rule07"],
  ["RULE 08：追击者一局只能使用一次电梯，且必须等待电梯到达他的楼层。", "rule08"],
  ["RULE 09：所有信息均存在获取成本。", "rule09", true],
  ["请牢记：你看到的信息，未必是真相。", "ruleFinal", true],
  ["17楼。电梯门打开。", "doorOpenAgain"],
  ["追击者快速离开电梯。", "fastExit"],
  ["门正在关闭。", "doorCloseAgain"],
  ["最后一秒，他突然冲向楼梯。", "sprint", true],
  ["逃逸者行动开始。", "enter"]
];

let introIndex = 0;

function openCinemaDoors(){
  $("cinemaDoorLeft")?.classList.add("open");
  $("cinemaDoorRight")?.classList.add("open");
}

function closeCinemaDoors(){
  $("cinemaDoorLeft")?.classList.remove("open");
  $("cinemaDoorRight")?.classList.remove("open");
}

function handTap(){
  const h = $("cinemaHand");
  h?.classList.add("show");
  setTimeout(()=>h?.classList.add("tap"), 120);
  setTimeout(()=>h?.classList.remove("show","tap"), 650);
}

function runCinemaGlitch(){
  const d = $("cinemaFloor");
  const vals = ["18","19","ERR","██","17","SYSTEM"];
  let i = 0;
  d.classList.add("glitch");
  const timer = setInterval(()=>{
    d.textContent = vals[i % vals.length];
    i++;
    if(i > 12){
      clearInterval(timer);
      d.classList.remove("glitch");
      d.textContent = "SYSTEM";
    }
  }, 85);
}

function showCinemaRule(code, head, text, extra=""){
  $("ruleCode").textContent = code;
  $("ruleHead").textContent = head;
  $("ruleText").textContent = text;
  $("ruleExtra").textContent = extra;
  $("cinemaRule").classList.add("show");
}

function hideCinemaRule(){
  $("cinemaRule")?.classList.remove("show");
}

function nextIntro(){
  sfx("click");

  if(introIndex >= introSteps.length){
    startGame();
    return;
  }

  const [text, action, danger] = introSteps[introIndex++];
  $("introText").textContent = text;
  $("introText").classList.toggle("danger", !!danger);

  if(action==="doorOpen"){ sfx("button"); openCinemaDoors(); }
  if(action==="walkIn"){ $("cinemaElevator").classList.add("walk-in"); }
  if(action==="strangerEnter"){ $("cinemaStranger").classList.add("enter"); }
  if(action==="lookPanel"){ $("cinemaElevator").classList.add("look-panel"); }
  if(action==="press17"){ $("cinema17").classList.add("lit"); sfx("button"); }
  if(action==="press19"){ handTap(); $("cinema19").classList.add("lit"); sfx("button"); }
  if(action==="caption"){ $("cinemaCaption").classList.add("show"); }
  if(action==="doorClose"){ $("cinemaCaption").classList.remove("show"); $("cinemaElevator").classList.remove("look-panel"); closeCinemaDoors(); }
  if(action==="rise17"){ $("cinemaFloor").textContent="17"; $("cinemaElevator").classList.add("shake"); setTimeout(()=>$("cinemaElevator").classList.remove("shake"), 650); }
  if(action==="rise18"){ $("cinemaFloor").textContent="18"; sfx("button"); }
  if(action==="shake"){ $("cinemaElevator").classList.add("shake"); sfx("danger"); setTimeout(()=>$("cinemaElevator").classList.remove("shake"), 1200); }
  if(action==="glitch"){ runCinemaGlitch(); sfx("danger"); }
  if(action==="system"){ $("cinemaFloor").textContent="SYSTEM"; }
  if(action==="ruleIdentity"){ showCinemaRule("SYSTEM", "IDENTITY ASSIGNMENT", "身份分配完成。", "PLAYER 01 → ESCAPER\nPLAYER 02 → PURSUER"); }
  if(action==="rule01"){ showCinemaRule("RULE 01", "ONLY ONE SURVIVES", "本局仅允许一名参与者存活。", "NO DRAW\nNO COOPERATION"); }
  if(action==="rule02"){ showCinemaRule("RULE 02", "PURSUER WIN CONDITION", "追击者在身份确认完成前与你形成有效接触，立即获胜。", "CONTACT BEFORE CONFIRMATION"); }
  if(action==="rule03"){ showCinemaRule("RULE 03", "ESCAPER WIN CONDITION", "逃逸者找到守卫，并完成身份确认，立即获胜。", "FIND GUARD → CONFIRM"); }
  if(action==="rule04"){ showCinemaRule("RULE 04", "ELEVATOR LOCK", "19楼前，电梯锁定上行。", "17F ↑ 18F ↑ 19F"); }
  if(action==="rule05"){ showCinemaRule("RULE 05", "ALARM BUTTON", "报警按钮属于电梯设施。\n只有在电梯内才能使用。", "STAIRS = NO ALARM"); $("cinemaAlarm").classList.add("lit"); }
  if(action==="rule06"){ showCinemaRule("RULE 06", "SIGNAL SHIELD", "电梯内无法接收守卫无线电。", "ELEVATOR = SIGNAL BLOCKED"); }
  if(action==="rule07"){ showCinemaRule("RULE 07", "PUBLIC BROADCAST", "公共模式后，任何人使用电梯，只广播：\n电梯已被再次使用。", "NO IDENTITY / NO FLOOR"); }
  if(action==="rule08"){ showCinemaRule("RULE 08", "PURSUER ELEVATOR LIMIT", "追击者一局只能使用一次电梯。\n并且必须等待电梯到达他的楼层。", "NO TELEPORT"); }
  if(action==="rule09"){ showCinemaRule("RULE 09", "INFORMATION HAS COST", "系统不会提供免费信息。", "OBSERVE / CONFIRM / PREDICT"); }
  if(action==="ruleFinal"){ showCinemaRule("SYSTEM", "REMEMBER", "你看到的信息，未必是真相。", "OBSERVATION ≠ TRUTH"); }
  if(action==="doorOpenAgain"){ hideCinemaRule(); $("cinemaFloor").textContent="17"; openCinemaDoors(); }
  if(action==="fastExit"){ $("cinemaStranger").classList.add("fast-exit"); sfx("step"); }
  if(action==="doorCloseAgain"){ closeCinemaDoors(); }
  if(action==="sprint"){ $("cinemaStranger").classList.add("sprint-out"); sfx("step"); }
  if(action==="enter"){ startGame(); }
}

function startGame(){
  hideCinemaRule();
  $("intro").classList.add("done");
  setTimeout(()=>{
    $("intro").style.display = "none";
    $("game").classList.remove("hidden");
    render();
  }, 520);
}

$("intro").addEventListener("click", e => {
  if(e.target.id !== "skipIntro") nextIntro();
});

$("skipIntro").onclick = e => {
  e.stopPropagation();
  startGame();
};

function initialState(){
  return {
    round:1,
    phase:"PHASE I / PREDICTION",
    gameOver:false,
    player:{location:"elevator", floor:17, elevatorStay:0},
    elevator:{floor:17, direction:"up", passenger:"player", call:null, callFloor:null, lockedUp:true},
    reached19:false,
    publicMode:false,
    lastOpenFloor:17,
    elevatorTrust:100,
    alarm:{status:"available", used:false, usedThisRound:false, cooldown:0},
    guard:{dispatched:false, eta:0, active:false, floor:null, target:null, judgement:null},
    pursuer:{floor:17, location:"stairs", usedElevator:false, waiting:false, inElevator:false, elevatorStay:0},
    log:[],
    secret:[]
  };
}

let S = initialState();

function randChoice(a){ return a[Math.floor(Math.random()*a.length)]; }
function log(text){ S.log.push({round:S.round, text}); renderLog(); }
function secret(text){ S.secret.push({round:S.round, text}); }
function floorTop(f){ const c=Math.max(1,Math.min(19,Number(f)||1)); const topMin=18, topMax=468; const ratio=(19-c)/18; return `${topMin+ratio*(topMax-topMin)}px`; }

function buildFloorScale(){
  const scale = $("floorScale");
  if(scale.dataset.ready) return;
  for(let f=19; f>=1; f--){
    const line = document.createElement("div");
    line.className = "floor-line" + ([1,5,10,15,17,18,19].includes(f) ? " major" : "");
    line.style.top = floorTop(f);
    const label = document.createElement("span");
    label.textContent = `${f}F`;
    line.appendChild(label);
    scale.appendChild(line);
  }
  scale.dataset.ready = "true";
}

function elevatorStateText(){
  if(S.elevator.call) return `前往${S.elevator.callFloor}F`;
  if(S.elevator.passenger === "player") return "你正在乘坐";
  if(S.elevator.passenger === "pursuer") return "被占用";
  if(S.elevator.lockedUp && !S.reached19) return "上升锁定";
  return "空闲";
}

function guardSignalText(){
  if(S.player.location === "elevator") return "电梯内无信号";
  if(!S.guard.active) return S.guard.dispatched ? `守卫抵达中 ${S.guard.eta}:00` : "未介入";
  const d = Math.abs(S.player.floor - S.guard.floor);
  if(d===0) return "信号100%：守卫同层";
  if(d<=1) return "信号强烈";
  if(d<=3) return "信号中等";
  if(d<=6) return "信号微弱";
  return "几乎无信号";
}

function render(){
  buildFloorScale();

  $("roundText").textContent = S.round;
  $("playerLocationText").textContent = S.player.location === "elevator" ? "电梯内" : "楼梯间";
  $("playerFloorText").textContent = `${S.player.floor}F`;
  $("elevatorText").textContent = `${S.elevator.floor}F｜${elevatorStateText()}`;
  $("alarmText").textContent = S.alarm.used ? "已使用" : S.alarm.status === "available" ? "可使用" : S.alarm.status === "active" ? (S.guard.active ? "已启动" : `守卫抵达中 ${S.guard.eta}:00`) : `冷却中 ${S.alarm.cooldown}:00`;
  $("guardSignalText").textContent = guardSignalText();
  $("displayText").textContent = `${S.elevator.direction === "up" ? "▲" : "▼"} ${S.elevator.floor}F`;
  $("pursuerElevatorText").textContent = S.pursuer.usedElevator ? "已使用" : "未使用";
  $("phaseBadge").textContent = S.phase;

  $("elevatorDot").style.top = floorTop(S.elevator.floor);
  $("playerDot").style.top = floorTop(S.player.floor);
  $("guardDot").style.top = floorTop(S.guard.floor || 1);
  $("guardDot").classList.toggle("visible", S.guard.active && S.player.location==="stairs" && S.player.floor===S.guard.floor);

  renderAlarm();
  renderActions();
}

function renderLog(){
  $("logBox").innerHTML = S.log.map(x=>`<div class="log-entry"><b>Round ${x.round}</b>　${x.text}</div>`).join("");
  $("logBox").scrollTop = $("logBox").scrollHeight;
}

function addAction(text, fn, cls=""){
  const b = document.createElement("button");
  b.textContent = text;
  if(cls) b.className = cls;
  b.onclick = fn;
  $("actions").appendChild(b);
}

function renderAlarm(){
  const b = $("alarmButton");

  if(S.player.location !== "elevator"){
    b.disabled = true;
    b.textContent = "报警按钮仅可在电梯内使用";
    return;
  }

  if(S.alarm.used){
    b.disabled = true;
    b.textContent = "报警按钮（已使用）";
    return;
  }

  b.disabled = S.gameOver || S.alarm.status !== "available" || S.alarm.usedThisRound;
  b.textContent = S.alarm.usedThisRound ? "本回合已报警" : "使用报警按钮";
}

$("alarmButton").onclick = () => {
  if(S.gameOver) return;
  if(S.player.location !== "elevator"){
    log("SYSTEM：报警按钮属于电梯设施，只有在电梯内才能使用。");
    render();
    return;
  }
  if(S.alarm.used || S.alarm.status !== "available" || S.alarm.usedThisRound) return;

  S.alarm.status = "active";
  S.alarm.used = true;
  S.alarm.usedThisRound = true;
  S.phase = "PHASE II / SEARCH";
  S.guard.dispatched = true;
  S.guard.eta = 3;
  S.guard.floor = randChoice([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]);
  S.guard.target = S.lastOpenFloor;
  S.guard.judgement = Math.random() < 0.5 ? "deceived" : "alert";
  playAlarmOverlay();
  sfx("alarm");
  log("你在电梯内按下报警按钮。守卫预计3分钟后抵达。但电梯内无法接收无线电。");
  render();
};

function playAlarmOverlay(){
  const o = $("alarmOverlay");
  o.classList.remove("hidden");
  o.classList.remove("show");
  void o.offsetWidth;
  o.classList.add("show");
  setTimeout(()=>o.classList.remove("show"), 5800);
}

function renderActions(){
  const box = $("actions");
  box.innerHTML = "";

  if(S.gameOver){
    $("turnTitle").textContent = "游戏结束";
    $("narrative").textContent = "胜负已定。下方已生成回放。";
    return;
  }

  if(S.player.location === "elevator"){
    $("turnTitle").textContent = `第${S.round}回合：电梯内`;

    if(!S.reached19 && S.player.floor < 19){
      $("narrative").textContent = "第一次上升阶段。19楼前电梯锁定上行。你只能开门出去，或继续上升。";
      addAction("开门出去", playerExitElevator, "danger");
      addAction("继续上升", () => playerMoveElevator(1));
      return;
    }

    if(S.player.floor === 19){
      $("narrative").textContent = "19楼。这里是最高层，没有向上运行。你可以开门出去、留在电梯里，或向下运行。";
      addAction("开门出去", playerExitElevator, "danger");
      addAction("留在电梯里", playerStayElevator, "secondary");
      addAction("向下运行", () => playerMoveElevator(-1));
      return;
    }

    $("narrative").textContent = "你在电梯内。电梯内无法接收守卫无线电。";
    addAction("开门出去", playerExitElevator, "danger");
    addAction("留在电梯里", playerStayElevator, "secondary");
    addAction("向上运行", () => playerMoveElevator(1));
    addAction("向下运行", () => playerMoveElevator(-1));
    return;
  }

  $("turnTitle").textContent = `第${S.round}回合：楼梯间`;
  $("narrative").textContent = S.guard.active
    ? "你在楼梯间。无线电只提示信号强弱；你必须自己选择上楼或下楼。"
    : "你在楼梯间。追击者位置未知。";

  addAction("向上走一层", () => playerMoveStairs(1));
  addAction("向下走一层", () => playerMoveStairs(-1));
  addAction("查看本层电梯显示屏", playerCheckDisplay, "secondary");

  if(S.elevator.floor === S.player.floor && !S.elevator.passenger && !S.elevator.call){
    addAction("乘坐电梯", playerBoardElevator);
  } else {
    addAction("呼叫电梯", playerCallElevator, "secondary");
  }
}

function endTurn(){
  S.round++;
  S.alarm.usedThisRound = false;

  updateElevatorCall();
  updateGuard();
  updatePursuer();

  checkWinLose();
  render();
}

function updateElevatorCall(){
  if(!S.elevator.call || S.elevator.passenger) return;

  const target = S.elevator.callFloor;
  if(S.elevator.floor < target){ S.elevator.floor++; S.elevator.direction = "up"; }
  else if(S.elevator.floor > target){ S.elevator.floor--; S.elevator.direction = "down"; }

  if(S.elevator.floor === target){
    if(S.elevator.call === "player"){
      S.player.location = "elevator";
      S.player.floor = target;
      S.player.elevatorStay = 0;
      S.elevator.passenger = "player";
      S.elevator.call = null;
      S.elevator.callFloor = null;
      log(`电梯抵达${target}楼。你进入电梯。`);
    } else if(S.elevator.call === "pursuer"){
      S.pursuer.location = "elevator";
      S.pursuer.inElevator = true;
      S.pursuer.floor = target;
      S.pursuer.elevatorStay = 0;
      S.elevator.passenger = "pursuer";
      S.elevator.call = null;
      S.elevator.callFloor = null;
      secret(`电梯抵达${target}楼。追击者进入电梯。`);
    }
  }
}

function updateGuard(){
  if(S.guard.dispatched && !S.guard.active){
    S.guard.eta--;
    if(S.guard.eta <= 0){
      S.guard.eta = 0;
      S.guard.active = true;
      S.guard.target = S.lastOpenFloor;
      log("守卫已抵达建筑。你离开电梯后才能接收无线电。");
    }
  }

  if(S.guard.active){
    if(S.guard.target == null) S.guard.target = S.lastOpenFloor;
    if(S.guard.floor < S.guard.target) S.guard.floor++;
    else if(S.guard.floor > S.guard.target) S.guard.floor--;
    else S.guard.target = S.guard.floor >= 19 ? 18 : S.guard.floor + 1;
  }
}

function updatePursuer(){
  if(S.elevator.passenger === "pursuer"){
    S.pursuer.elevatorStay++;

    if(S.pursuer.elevatorStay > 3){
      pursuerExitElevator("追击者在电梯内停留超过3回合，被迫开门离开。");
      return;
    }

    const choices = ["stay", "exit"];
    if(S.elevator.floor < 19) choices.push("up");
    if(S.elevator.floor > 1) choices.push("down");

    const action = randChoice(choices);

    if(action === "stay"){
      secret(`追击者选择留在电梯内。停留计数：${S.pursuer.elevatorStay}。`);
      return;
    }

    if(action === "exit"){
      pursuerExitElevator("追击者选择开门离开电梯。");
      return;
    }

    const dir = action === "up" ? 1 : -1;
    S.elevator.floor += dir;
    S.elevator.direction = dir > 0 ? "up" : "down";
    S.pursuer.floor = S.elevator.floor;
    publicElevatorEvent("追击者");
    secret(`追击者在电梯内选择${dir>0?"上升":"下降"}，并在${S.elevator.floor}楼制造开门线索。`);
    return;
  }

  if(!S.publicMode || S.pursuer.usedElevator || S.elevator.passenger || S.elevator.call) return;

  if(Math.random() < 0.25){
    S.pursuer.usedElevator = true;
    S.elevator.call = "pursuer";
    S.elevator.callFloor = S.pursuer.floor;
    secret(`追击者使用本局唯一一次电梯机会，在${S.pursuer.floor}楼呼叫电梯。`);
  }
}

function activatePublicMode(){
  if(!S.publicMode){
    S.publicMode = true;
    log("公共电梯模式启动：之后任何人使用电梯，系统只会播报“电梯已被再次使用”。");
  }
}

function publicElevatorEvent(by){
  if(!S.publicMode) return;
  S.lastOpenFloor = S.elevator.floor;
  log("全楼广播：电梯已被再次使用。");
  secret(`${by}让电梯在${S.elevator.floor}楼开门。`);

  if(by === "追击者"){
    S.elevatorTrust = Math.max(25, S.elevatorTrust - 25);
  }
  if((S.guard.active || S.guard.dispatched) && S.elevatorTrust >= 60){
    S.guard.target = S.lastOpenFloor;
  }
}

function playerMoveElevator(dir){
  if(!S.reached19 && dir < 0){
    log("SYSTEM：19楼前电梯无法下行。");
    render();
    return;
  }
  const next = S.elevator.floor + dir;
  if(next > 19){
    log("SYSTEM：19F为最高层，无法继续上行。");
    render();
    return;
  }
  if(next < 1){
    log("SYSTEM：无法继续下行。");
    render();
    return;
  }

  S.player.elevatorStay = 0;
  S.elevator.floor = next;
  S.player.floor = next;
  S.elevator.direction = dir > 0 ? "up" : "down";
  if(next >= 19){
    S.reached19 = true;
    S.elevator.lockedUp = false;
  }

  log(`你选择让电梯${dir>0?"向上":"向下"}运行到${next}楼。`);
  endTurn();
}

function playerStayElevator(){
  S.player.elevatorStay++;
  log(`你选择留在电梯里。停留计数：${S.player.elevatorStay}。`);
  if(S.player.elevatorStay > 3){
    lose("你在电梯内停留过久，被追击者从外部按开电梯。");
    return;
  }
  endTurn();
}

function playerExitElevator(){
  S.elevator.passenger = null;
  S.player.location = "stairs";
  S.player.floor = S.elevator.floor;
  S.player.elevatorStay = 0;

  activatePublicMode();
  publicElevatorEvent("逃逸者");
  log(`你在${S.player.floor}楼开门离开电梯。`);

  if(Math.random() < 0.12){
    lose("你离开电梯后暴露在楼梯动线中，被追击者预测。");
    return;
  }

  endTurn();
}

function playerMoveStairs(dir){
  S.player.floor = Math.max(1, Math.min(19, S.player.floor + dir));
  log(`你在楼梯间${dir>0?"向上":"向下"}移动到${S.player.floor}楼。`);

  if(Math.random() < 0.11){
    lose("追击者利用楼梯速度优势完成截获。");
    return;
  }

  endTurn();
}

function playerCheckDisplay(){
  log(`你查看本层电梯显示屏：${S.elevator.direction==="up"?"▲":"▼"} ${S.elevator.floor}F。`);

  if(Math.random() < 0.12){
    lose("你靠近电梯口查看显示屏，暴露了行动路线。");
    return;
  }

  endTurn();
}

function playerCallElevator(){
  if(S.elevator.passenger){
    log("电梯当前被占用，无法呼叫。");
    render();
    return;
  }

  if(S.elevator.call){
    log("电梯已经被呼叫，正在移动中。");
    render();
    return;
  }

  S.elevator.call = "player";
  S.elevator.callFloor = S.player.floor;
  log(`你在${S.player.floor}楼呼叫电梯。等待电梯到达。`);
  endTurn();
}

function playerBoardElevator(){
  if(S.player.location !== "stairs" || S.elevator.floor !== S.player.floor || S.elevator.passenger){
    log("电梯尚未抵达本层，无法乘坐。");
    render();
    return;
  }

  S.player.location = "elevator";
  S.player.elevatorStay = 0;
  S.elevator.passenger = "player";
  log(`你进入${S.player.floor}楼电梯。`);
  endTurn();
}

function pursuerExitElevator(reason){
  S.elevator.passenger = null;
  S.pursuer.location = "stairs";
  S.pursuer.inElevator = false;
  S.pursuer.floor = S.elevator.floor;
  S.pursuer.elevatorStay = 0;
  publicElevatorEvent("追击者");
  secret(reason);
}

function checkWinLose(){
  if(S.gameOver) return;

  if(S.guard.active && S.player.location === "stairs" && S.player.floor === S.guard.floor){
    log("无线电信号达到100%。你看见守卫。身份确认开始。");
    if(Math.random() < 0.22){
      lose("身份确认尚未完成，追击者抢在保护协议启动前赶到。");
      return;
    }
    win("身份确认完成。保护协议启动。追击者失败。");
  }
}

function win(reason){
  S.gameOver = true;
  log(reason);
  sfx("safe");
  $("resultBox").style.color = "var(--safe)";
  $("resultBox").textContent = "结果：逃逸者胜出。";
  replay(reason, true);
  render();
}

function lose(reason){
  S.gameOver = true;
  log(reason);
  sfx("fail");
  $("resultBox").style.color = "var(--danger)";
  $("resultBox").textContent = "结果：追击者胜出。";
  replay(reason, false);
  render();
}

function replay(reason, escaped){
  $("replayBox").innerHTML =
    S.log.map(x=>`<div class="replay-entry"><b>Round ${x.round}</b>　${x.text}</div>`).join("") +
    S.secret.map(x=>`<div class="replay-entry"><b>隐藏信息</b>　${x.text}</div>`).join("") +
    `<div class="replay-entry"><b>总结</b>　${escaped?"逃逸者通过守卫或信息控制获胜。":"追击者通过预测、截获或误导获胜。"}</div>` +
    `<div class="replay-entry"><b>关键原因</b>　${reason}</div>`;
  $("restartButton").classList.remove("hidden");
}

$("restartButton").onclick = () => {
  S = initialState();
  $("resultBox").style.color = "var(--text)";
  $("resultBox").textContent = "游戏进行中。";
  $("replayBox").innerHTML = "";
  $("restartButton").classList.add("hidden");
  render();
  log("追击者已经离开电梯。游戏从逃逸者视角开始。");
};

render();
log("追击者已经离开电梯。游戏从逃逸者视角开始。");
