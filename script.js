// BANK SOAL: 5 misi edukasi, masing-masing berisi 5 pertanyaan.
const missions = [
  {
    title: "Misi 1 — Mengenal Meningitis",
    questions: [
      {q:"Apa yang dimaksud dengan meningitis?",o:["Peradangan pada selaput pelindung otak dan sumsum tulang belakang","Peradangan pada paru-paru","Gangguan pada lambung"],a:0,e:"Meningitis adalah peradangan pada meninges, yaitu selaput yang melindungi otak dan sumsum tulang belakang."},
      {q:"Apa nama selaput yang melindungi otak dan sumsum tulang belakang?",o:["Pleura","Meninges","Peritoneum"],a:1,e:"Meninges merupakan tiga lapisan selaput yang melindungi otak dan sumsum tulang belakang."},
      {q:"Apakah meningitis merupakan penyakit yang menyerang sistem saraf pusat?",o:["Ya, karena melibatkan selaput otak dan sumsum tulang belakang","Tidak, hanya menyerang kulit","Tidak, hanya menyerang tulang"],a:0,e:"Meningitis melibatkan meninges yang berada di sekitar otak dan sumsum tulang belakang, bagian dari sistem saraf pusat."},
      {q:"Mengapa meningitis perlu dikenali sejak dini?",o:["Agar dapat segera diperiksa dan ditangani","Agar tidak perlu istirahat","Karena selalu sembuh tanpa pengobatan"],a:0,e:"Pengenalan dini membantu seseorang mendapatkan pemeriksaan dan penanganan yang tepat secepat mungkin."},
      {q:"Bagian tubuh apa yang dilindungi oleh meninges?",o:["Jantung dan paru-paru","Otak dan sumsum tulang belakang","Lambung dan usus"],a:1,e:"Meninges membungkus dan melindungi otak serta sumsum tulang belakang."}
    ]
  },
  {
    title: "Misi 2 — Penyebab dan Penularan",
    questions: [
      {q:"Apa saja penyebab infeksi meningitis?",o:["Bakteri, virus, dan jamur","Kurang tidur saja","Terlalu sering bermain gawai"],a:0,e:"Meningitis dapat disebabkan oleh bakteri, virus, jamur, serta penyebab noninfeksi tertentu."},
      {q:"Bagaimana beberapa kuman penyebab meningitis dapat menyebar?",o:["Melalui percikan pernapasan atau air liur pada infeksi tertentu","Melalui sinar matahari","Dengan melihat orang yang sakit"],a:0,e:"Beberapa penyebab meningitis dapat menyebar melalui cairan pernapasan atau kontak dekat, bergantung pada jenis kumannya."},
      {q:"Apakah semua jenis meningitis menular?",o:["Ya, semuanya menular","Tidak, penularan bergantung pada penyebabnya","Hanya meningitis pada orang dewasa yang menular"],a:1,e:"Tidak semua meningitis menular. Risiko penularan bergantung pada penyebabnya."},
      {q:"Kebiasaan apa yang sebaiknya dihindari untuk mengurangi penularan infeksi tertentu?",o:["Tidak berbagi botol minum","Berbagi alat makan atau minum yang terkena air liur","Mencuci tangan"],a:1,e:"Hindari berbagi barang pribadi yang terkena air liur, terutama ketika sedang sakit."},
      {q:"Apakah kontak dekat selalu membuat seseorang pasti terkena meningitis?",o:["Ya, pasti tertular","Tidak, penularan tidak selalu terjadi dan bergantung pada penyebab serta kondisi paparan","Semua orang langsung sakit"],a:1,e:"Kontak tidak berarti seseorang pasti tertular. Namun, kontak erat dengan kasus tertentu perlu dikonsultasikan kepada tenaga kesehatan."}
    ]
  },
  {
    title: "Misi 3 — Tanda dan Gejala",
    questions: [
      {q:"Manakah gejala meningitis yang perlu diwaspadai?",o:["Rambut rontok","Demam, sakit kepala hebat, dan leher kaku","Kuku panjang"],a:1,e:"Demam, sakit kepala hebat, dan leher kaku merupakan gejala penting yang perlu diwaspadai."},
      {q:"Selain demam dan sakit kepala, gejala apa yang dapat muncul pada meningitis?",o:["Mual, muntah, atau sensitif terhadap cahaya","Kuku tumbuh cepat","Rambut menjadi lurus"],a:0,e:"Gejala lain dapat meliputi mual, muntah, sensitif terhadap cahaya, dan perubahan kesadaran."},
      {q:"Apa arti leher kaku pada seseorang yang mengalami demam dan sakit kepala hebat?",o:["Gejala yang perlu diperiksa segera","Tanda pasti kelelahan biasa","Tanda bahwa orang tersebut sehat"],a:0,e:"Leher kaku bersama demam dan sakit kepala hebat dapat menjadi tanda meningitis dan memerlukan pemeriksaan segera."},
      {q:"Apakah gejala meningitis selalu sama pada setiap orang?",o:["Ya, selalu sama persis","Tidak, gejala dapat berbeda menurut usia dan penyebab","Tidak ada gejala sama sekali"],a:1,e:"Gejala dapat bervariasi menurut usia, penyebab, dan kondisi orang yang mengalami infeksi."},
      {q:"Jika seseorang sulit dibangunkan dan dicurigai mengalami meningitis, apa yang harus dilakukan?",o:["Menunggu sampai besok","Segera mencari pertolongan medis darurat","Memberinya minuman lalu membiarkannya tidur"],a:1,e:"Penurunan kesadaran atau sulit dibangunkan merupakan tanda bahaya. Segera cari pertolongan medis darurat."}
    ]
  },
  {
    title: "Misi 4 — Pencegahan dan Vaksinasi",
    questions: [
      {q:"Apa manfaat vaksin meningitis?",o:["Menyembuhkan semua penyakit","Membantu mencegah infeksi dari penyebab tertentu","Menghilangkan semua bakteri dari tubuh"],a:1,e:"Vaksin membantu melindungi dari beberapa penyebab meningitis, tetapi tidak mencakup semua jenisnya."},
      {q:"Kebiasaan apa yang membantu menjaga kebersihan tangan?",o:["Mencuci tangan dengan sabun dan air mengalir","Mengelap tangan di baju saja","Tidak perlu mencuci tangan"],a:0,e:"Cuci tangan dengan sabun dan air mengalir membantu mengurangi penyebaran berbagai infeksi."},
      {q:"Kapan sebaiknya seseorang mencari informasi tentang vaksin meningitis?",o:["Saat akan bepergian atau ketika ingin mengetahui perlindungan yang sesuai","Hanya setelah jatuh sakit parah","Tidak perlu mencari informasi vaksin"],a:0,e:"Konsultasikan kebutuhan vaksin dengan tenaga kesehatan, terutama sebelum perjalanan atau bila memiliki faktor risiko tertentu."},
      {q:"Selain mencuci tangan, kebiasaan apa yang dapat membantu mengurangi risiko penularan infeksi?",o:["Menutup mulut dan hidung saat batuk atau bersin","Berbagi alat makan saat sakit","Mengabaikan kebersihan"],a:0,e:"Terapkan etika batuk dan bersin, serta jaga kebersihan diri dan lingkungan."},
      {q:"Apakah vaksin dapat mencegah seluruh jenis meningitis?",o:["Ya, semua jenis","Tidak, vaksin hanya tersedia untuk beberapa penyebab tertentu","Vaksin tidak bermanfaat sama sekali"],a:1,e:"Vaksin tersedia untuk beberapa penyebab meningitis. Karena itu, langkah pencegahan lain tetap penting."}
    ]
  },
  {
    title: "Misi 5 — Tindakan saat Ada Gejala Bahaya",
    questions: [
      {q:"Temanmu demam tinggi, sakit kepala hebat, dan leher kaku. Apa tindakanmu?",o:["Membiarkannya sendiri","Segera mencari pertolongan medis","Mengajaknya berolahraga"],a:1,e:"Gejala tersebut dapat menandakan kondisi serius. Segera bawa untuk mendapatkan pertolongan medis."},
      {q:"Mengapa meningitis bakteri harus ditangani segera?",o:["Dapat menyebabkan komplikasi serius dan mengancam nyawa","Selalu sembuh sendiri","Hanya menyebabkan batuk"],a:0,e:"Meningitis bakteri dapat berkembang cepat dan menyebabkan komplikasi serius sehingga membutuhkan penanganan segera."},
      {q:"Apa yang sebaiknya dilakukan jika seseorang mengalami kejang dan dicurigai meningitis?",o:["Segera hubungi layanan darurat atau bawa ke IGD","Memasukkan benda ke mulutnya","Menunggu hingga kejang berulang"],a:0,e:"Kejang merupakan kondisi darurat. Jauhkan benda berbahaya di sekitarnya, jangan memasukkan benda ke mulut, dan segera cari bantuan medis."},
      {q:"Siapa yang tepat untuk menilai dan menentukan pengobatan meningitis?",o:["Teman sebaya","Tenaga medis atau dokter","Media sosial"],a:1,e:"Diagnosis dan pengobatan harus dilakukan oleh tenaga medis berdasarkan pemeriksaan yang diperlukan."},
      {q:"Apa tindakan yang tepat jika muncul gejala bahaya seperti demam, sakit kepala hebat, leher kaku, atau sulit dibangunkan?",o:["Segera mencari pertolongan medis","Mengobati sendiri dan menunda pemeriksaan","Tetap beraktivitas seperti biasa"],a:0,e:"Jangan menunda pemeriksaan. Gejala bahaya memerlukan penilaian medis segera."}
    ]
  }
];

const labels = ["START","Mengenal","Mengenal","Mengenal","Penyebab","Penyebab","Penyebab","Penyebab","Gejala","Gejala","Gejala","Gejala","Pencegahan","Pencegahan","Pencegahan","Pencegahan","Tindakan","Tindakan","Tindakan","FINISH"];
const icons = ["🚩","🧠","📘","🧠","🦠","💧","🦠","🔍","🌡️","🤕","🌡️","🚨","🛡️","🧼","💉","🛡️","🏥","🚑","❤️","🏆"];
let positions=[0,0], scores=[0,0], turn=0, activeQuestion=null, gameOver=false, lastTile=-1;
// Soal yang sudah muncul disimpan per pemain dan per misi agar tidak berulang sebelum satu set habis.
let usedQuestions = Array.from({length:2},()=>missions.map(()=>[]));
const $ = id => document.getElementById(id);
const board=$("board"), rollBtn=$("rollBtn"), modal=$("questionModal");

function missionForTile(tile){ return Math.min(4,Math.floor(tile/4)); }
function getNextQuestion(missionIndex){
  const used=usedQuestions[turn][missionIndex];
  if(used.length===missions[missionIndex].questions.length) used.length=0;
  const available=missions[missionIndex].questions.map((_,i)=>i).filter(i=>!used.includes(i));
  const chosen=available[Math.floor(Math.random()*available.length)];
  used.push(chosen);
  return {missionIndex,questionIndex:chosen};
}
function renderBoard(){
 board.innerHTML="";
 for(let i=0;i<20;i++){
  const tile=document.createElement("div");
  tile.className="tile"+(i===0?" start":"")+(i===19?" finish":"")+(i===lastTile?" current":"");
  tile.innerHTML=`<span class="tile-no">${i+1}</span><span class="tile-icon">${icons[i]}</span><span class="tile-name">${labels[i]}</span><span class="pawns">${positions[0]===i?'<span class="pawn" title="Pemain 1">🔵</span>':''}${positions[1]===i?'<span class="pawn" title="Pemain 2">🟠</span>':''}</span>`;
  board.appendChild(tile);
 }
 $("score1").textContent=scores[0];$("score2").textContent=scores[1];
 $("pos1").textContent=positions[0]+1;$("pos2").textContent=positions[1]+1;
 $("turnPill").textContent=`Giliran: ${turn===0?"🔵 Pemain 1":"🟠 Pemain 2"}`;
}
function rollDice(){
 if(activeQuestion!==null||gameOver)return;
 const roll=Math.floor(Math.random()*6)+1;
 $("dice").textContent=["⚀","⚁","⚂","⚃","⚄","⚅"][roll-1];
 $("diceMessage").textContent=`Maju ${roll} langkah`;
 positions[turn]=Math.min(19,positions[turn]+roll);
 lastTile=positions[turn];renderBoard();rollBtn.disabled=true;
 const missionIndex=missionForTile(lastTile);
 $("notice").textContent=`Pemain ${turn+1} berhenti di kotak ${lastTile+1}. Tantangan: ${missions[missionIndex].title}.`;
 activeQuestion=getNextQuestion(missionIndex);
 showQuestion(activeQuestion);
}
function showQuestion(reference){
 const mission=missions[reference.missionIndex];
 const item=mission.questions[reference.questionIndex];
 $("missionLabel").textContent=mission.title;
 $("questionTitle").textContent=`Pertanyaan ${reference.questionIndex+1} dari 5`;
 $("questionText").textContent=item.q;
 $("questionNumber").textContent="+10 POIN";
 $("answers").innerHTML="";
 $("explanation").classList.add("hidden");
 $("continueBtn").classList.add("hidden");
 item.o.forEach((option,i)=>{
  const button=document.createElement("button");
  button.className="answer-btn";button.textContent=`${String.fromCharCode(65+i)}. ${option}`;
  button.addEventListener("click",()=>chooseAnswer(i));
  $("answers").appendChild(button);
 });
 modal.classList.remove("hidden");
}
function chooseAnswer(choice){
 const item=missions[activeQuestion.missionIndex].questions[activeQuestion.questionIndex];
 const buttons=[...$("answers").querySelectorAll("button")];
 buttons.forEach((button,i)=>{button.disabled=true;if(i===item.a)button.classList.add("correct");else if(i===choice)button.classList.add("wrong");});
 if(choice===item.a){scores[turn]+=10;$("notice").textContent=`Benar! Pemain ${turn+1} mendapat 10 poin.`;}
 else{$("notice").textContent="Belum tepat. Baca penjelasannya agar semakin paham.";}
 renderBoard();
 $("explanation").textContent=(choice===item.a?"🎉 Hebat! Jawaban benar. ":"💡 Belum tepat. ")+item.e;
 $("explanation").classList.remove("hidden");
 $("continueBtn").classList.remove("hidden");
 $("continueBtn").textContent=positions[turn]===19?"Lihat hasil permainan →":"Lanjutkan →";
}
function continueGame(){
 modal.classList.add("hidden");const reachedFinish=positions[turn]===19;activeQuestion=null;
 if(reachedFinish){endGame(turn);return;}
 turn=1-turn;rollBtn.disabled=false;
 $("notice").textContent=`Sekarang giliran Pemain ${turn+1}. Lempar dadu!`;renderBoard();
}
function endGame(winner){
 gameOver=true;rollBtn.disabled=true;
 $("resultTitle").textContent=`Pemain ${winner+1} menang!`;
 $("resultText").textContent="Selamat! Kamu berhasil mencapai garis FINISH dan menyelesaikan lima misi edukasi meningitis.";
 $("finalScores").innerHTML=`<div>🔵 Pemain 1<br>${scores[0]} poin</div><div>🟠 Pemain 2<br>${scores[1]} poin</div>`;
 $("resultModal").classList.remove("hidden");
}
function resetGame(){
 positions=[0,0];scores=[0,0];turn=0;activeQuestion=null;gameOver=false;lastTile=-1;
 usedQuestions=Array.from({length:2},()=>missions.map(()=>[]));
 $("dice").textContent="🎲";$("diceMessage").textContent="Tekan tombol untuk mulai";
 $("notice").textContent="Pemain 1 memulai permainan. Semoga berhasil!";
 $("resultModal").classList.add("hidden");modal.classList.add("hidden");
 rollBtn.disabled=false;renderBoard();
}
rollBtn.addEventListener("click",rollDice);
$("continueBtn").addEventListener("click",continueGame);
$("resetBtn").addEventListener("click",resetGame);
$("playAgainBtn").addEventListener("click",resetGame);
renderBoard();
