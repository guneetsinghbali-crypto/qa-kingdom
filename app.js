const $ = id => document.getElementById(id);
const questionBank = {
kbc:[
["What is the primary purpose of regression testing?",["Check new features only","Ensure existing features still work","Measure server speed","Test user interface design"],1],
["Which HTTP status code means Not Found?",["200","301","404","500"],2],
["What does POM stand for in automation?",["Page Object Model","Program Object Method","Process Output Mapping","Page Operation Module"],0],
["Which tool is commonly used for API testing?",["Postman","Figma","Photoshop","Excel"],0],
["What is a flaky test?",["A test that always passes","A test with inconsistent results","A test without assertions","A test that runs once"],1],
["What does CI stand for?",["Code Inspection","Continuous Integration","Critical Issue","Continuous Inspection"],1],
["Which locator is generally preferred when available?",["Absolute XPath","Stable unique ID","Long CSS chain","Screen coordinates"],1],
["What is the purpose of an assertion?",["Generate test data","Verify expected outcomes","Start a browser","Create a report"],1],
["Which SQL clause filters grouped results?",["WHERE","ORDER BY","HAVING","LIMIT"],2],
["What does BDD stand for?",["Behavior Driven Development","Browser Data Design","Build Driven Deployment","Backend Design Document"],0],
["Which Playwright feature waits for elements automatically?",["Auto-waiting","Manual sleep","Hard refresh","Fixed delay"],0],
["What is a test oracle?",["A browser","A source for determining expected results","A database","A test report"],1],
["Which testing checks system behavior under heavy load?",["Smoke","Load","Sanity","Static"],1],
["What is the purpose of mocking?",["Replace dependencies with controlled substitutes","Delete production data","Speed up typing","Change UI themes"],0],
["What is shift-left testing?",["Testing only after release","Testing earlier in development","Removing automation","Testing only in production"],1]
],
daily:[
["What is smoke testing?",["Basic build verification","Full performance testing","Code review","Security audit"],0],
["Which is a valid API method to retrieve data?",["GET","PATCH","DELETE","TRACE"],0],
["What is a test case?",["A documented set of steps and expected results","A defect ID","A deployment","A code branch"],0],
["What does UI stand for?",["User Interface","Unique Integration","Universal Input","User Inspection"],0],
["What is exploratory testing?",["Simultaneous learning and testing","Only scripted testing","Only load testing","Code compilation"],0]
],
bug:[
["A checkout total is incorrect after applying a coupon. What should you test first?",["Discount calculation and total","Logo alignment","Footer links","Font size"],0],
["A form accepts an invalid email. What kind of issue is this?",["Validation defect","Performance issue","Network outage","Accessibility success"],0],
["An app crashes only when users upload large files. What is a useful next step?",["Test file-size boundaries","Change the logo","Skip reproduction","Delete the test"],0],
["A button works in Chrome but not Safari. This suggests:",["Cross-browser compatibility issue","Database normalization","No defect","SEO issue"],0],
["A bug cannot be reproduced. What should QA collect?",["Environment, steps and evidence","Only developer name","Only screen color","Nothing"],0]
],
genai:[
["What is an LLM hallucination?",["Confident but incorrect generated output","A browser crash","A database backup","A CSS issue"],0],
["What is prompt injection?",["An attempt to manipulate model instructions","A test report","A UI animation","A deployment method"],0],
["Why evaluate AI outputs?",["They can vary and be inaccurate","They never change","They are always deterministic","They need no testing"],0],
["What is RAG?",["Retrieval-Augmented Generation","Random Agent Gateway","Regression Automation Group","Runtime API Generator"],0],
["Which is useful for testing an AI chatbot?",["Check accuracy, safety and relevance","Check only button color","Skip edge cases","Test only once"],0]
]
};

let player = localStorage.getItem("qaName") || "QA Champion";
let xp = +(localStorage.getItem("qaXp") || 0);
let games = +(localStorage.getItem("qaGames") || 0);
let streak = +(localStorage.getItem("qaStreak") || 0);
let lastDay = localStorage.getItem("qaLastDay") || "";
let game = null, timerId = null, remaining = 20, locked = false, earned = 0;
const badges = [
["🌱","First Steps",()=>games>=1],
["🎯","Sharp Shooter",()=>xp>=100],
["🏆","Champion",()=>xp>=300],
["🐞","Bug Hunter",()=>xp>=50],
["🤖","AI Explorer",()=>xp>=150],
["🔥","Dedicated Tester",()=>streak>=3]
];

function save(){
 localStorage.setItem("qaName",player);localStorage.setItem("qaXp",xp);
 localStorage.setItem("qaGames",games);localStorage.setItem("qaStreak",streak);
 localStorage.setItem("qaLastDay",lastDay);
}
function render(){
 $("playerName").textContent=player;$("xp").textContent=xp;
 $("statXp").textContent=xp;$("statGames").textContent=games;
 $("statStreak").textContent=streak;
 $("statBadges").textContent=badges.filter(b=>b[2]()).length;
 $("badges").innerHTML=badges.map(b=>`<span class="badge ${b[2]()?"":"locked"}">${b[0]} ${b[1]}</span>`).join("");
 renderLeaderboard();
}
function renderLeaderboard(){
 let scores=JSON.parse(localStorage.getItem("qaScores")||"[]");
 scores.sort((a,b)=>b.xp-a.xp);
 $("leaderboard").innerHTML=scores.slice(0,10).map(s=>`<li>${escapeHtml(s.name)} — ${s.xp} XP</li>`).join("")||"<li>Play a game to appear here.</li>";
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("saveName").onclick=()=>{let n=$("nameInput").value.trim();if(n){player=n;save();render();}};
$("nameInput").value=player==="QA Champion"?"":player;

function start(mode){
 if(mode==="kbc" && Date.now()<(+localStorage.getItem("qaLockUntil")||0)){
   alert("Championship locked. Try again after the 2-minute break.");return;
 }
 const count=mode==="kbc"?15:5;
 const source=questionBank[mode];
 const questions=mode==="kbc"?source.slice():source.slice();
 game={mode,questions:questions.sort(()=>Math.random()-.5).slice(0,count),index:0,score:0,answered:false,used50:false,usedSkip:false};
 $("gamePanel").classList.remove("hidden");$("resultPanel").classList.add("hidden");
 $("gamePanel").scrollIntoView({behavior:"smooth"});
 $("modeLabel").textContent=mode.toUpperCase()+" ARENA";
 $("lifelines").classList.toggle("hidden",mode!=="kbc");
 showQuestion();
}
document.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>start(b.dataset.mode));

function showQuestion(){
 clearInterval(timerId);remaining=game.mode==="daily"?15:20;
 game.answered=false;
 const q=game.questions[game.index];
 $("questionCount").textContent=`Question ${game.index+1} / ${game.questions.length}`;
 $("question").textContent=q[0];$("feedback").textContent="";
 $("progressBar").style.width=(game.index/game.questions.length*100)+"%";
 $("next").classList.add("hidden");
 $("answers").innerHTML=q[1].map((a,i)=>`<button data-answer="${i}">${String.fromCharCode(65+i)}. ${a}</button>`).join("");
 $("answers").querySelectorAll("button").forEach(b=>b.onclick=()=>answer(+b.dataset.answer));
 $("timer").textContent=remaining;
 timerId=setInterval(()=>{remaining--;$("timer").textContent=remaining;if(remaining<=0){clearInterval(timerId);timeout();}},1000);
}
function answer(index){
 if(game.answered)return;
 game.answered=true;clearInterval(timerId);
 const correct=game.questions[game.index][2];
 $("answers").querySelectorAll("button").forEach((b,i)=>{
   b.disabled=true;if(i===correct)b.classList.add("correct");else if(i===index)b.classList.add("wrong");
 });
 if(index===correct){game.score+=10;$("feedback").textContent="Correct! +10 points";}
 else $("feedback").textContent="Not quite. The correct answer is highlighted.";
 $("next").textContent=game.index===game.questions.length-1?"See results →":"Next question →";
 $("next").classList.remove("hidden");
}
function timeout(){
 if(game.answered)return;
 game.answered=true;
 if(game.mode==="kbc")localStorage.setItem("qaLockUntil",Date.now()+120000);
 $("answers").querySelectorAll("button").forEach(b=>b.disabled=true);
 $("feedback").textContent="Time's up! The question has ended.";
 $("next").textContent="Continue →";$("next").classList.remove("hidden");
}
$("next").onclick=()=>{if(!game.answered)return;game.index++;if(game.index>=game.questions.length)finish();else showQuestion();};
$("fifty").onclick=()=>{
 if(game.used50||game.answered)return;game.used50=true;
 const correct=game.questions[game.index][2];
 let wrong=[...$("answers").querySelectorAll("button")].filter((b,i)=>i!==correct);
 wrong.sort(()=>Math.random()-.5).slice(0,2).forEach(b=>b.disabled=true);
 $("fifty").disabled=true;
};
$("skip").onclick=()=>{
 if(game.usedSkip||game.answered)return;game.usedSkip=true;
 $("skip").disabled=true;game.answered=true;clearInterval(timerId);
 $("feedback").textContent="Question skipped.";
 $("next").textContent="Next question →";$("next").classList.remove("hidden");
};
function finish(){
 clearInterval(timerId);games++;
 xp+=game.score;
 const today=new Date().toISOString().slice(0,10);
 if(lastDay!==today){streak=lastDay===new Date(Date.now()-86400000).toISOString().slice(0,10)?streak+1:1;lastDay=today;}
 save();
 let scores=JSON.parse(localStorage.getItem("qaScores")||"[]");
 scores.push({name:player,xp:game.score,date:today});
 localStorage.setItem("qaScores",JSON.stringify(scores.slice(-50)));
 $("gamePanel").classList.add("hidden");$("resultPanel").classList.remove("hidden");
 $("resultTitle").textContent=game.score>=100?"QA Champion!": "Challenge completed!";
 $("resultText").textContent=`You answered ${game.questions.length} questions. Keep learning and improving!`;
 $("resultScore").textContent=`${game.score} XP`;
 earned=game.score;render();$("resultPanel").scrollIntoView({behavior:"smooth"});
}
$("quit").onclick=()=>{
 clearInterval(timerId);
 if(game?.mode==="kbc" && game.index>0)localStorage.setItem("qaLockUntil",Date.now()+120000);
 $("gamePanel").classList.add("hidden");
};
$("playAgain").onclick=()=>{$("resultPanel").classList.add("hidden");window.scrollTo({top:0,behavior:"smooth"});};
$("shareScore").onclick=()=>{
 const message=`I scored ${earned} XP in QA Kingdom! 👑\nI'm sharpening my Software Testing, QA Automation and GenAI Testing skills.\nCan you beat my score?\n#QA #SoftwareTesting #AutomationTesting #GenAITesting`;
 if(navigator.share)navigator.share({text:message}).catch(()=>{});
 else navigator.clipboard.writeText(message).then(()=>alert("Scorecard copied! Paste it into your LinkedIn post."));
};
render();
