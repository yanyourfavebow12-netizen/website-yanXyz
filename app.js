const subjects = ["Matematika","IPA","IPS","Bahasa Indonesia","Bahasa Inggris","Pendidikan Pancasila","Pendidikan Agama","PJOK","Informatika","Seni Budaya","Prakarya"];
const levels = {easy:"EASY",medium:"MEDIUM",difficult:"DIFFICULT",very:"VERY DIFFICULT"};
const grade = document.querySelector("#grade"), subject = document.querySelector("#subject");
let stage="SMP", level="easy", questions=[], answers=[], current=0, seconds=1800, timerId=null, lastConfig=null;
const $=s=>document.querySelector(s);
function updateSubjects(){subject.innerHTML=subjects.map(s=>`<option>${s}</option>`).join("");}
function setStage(s){stage=s;document.querySelectorAll("[data-stage]").forEach(b=>b.classList.toggle("active",b.dataset.stage===s));grade.innerHTML=(s==="SMP"?[7,8,9]:[10,11,12]).map(n=>`<option value="${n}">Kelas ${n}</option>`).join("");}
document.querySelectorAll("[data-stage]").forEach(b=>b.addEventListener("click",()=>setStage(b.dataset.stage)));
document.querySelectorAll("[data-level]").forEach(b=>b.addEventListener("click",()=>{level=b.dataset.level;document.querySelectorAll("[data-level]").forEach(x=>x.classList.toggle("active",x===b));}));
updateSubjects();

const bank = {
"Matematika":[
["Hasil dari {a} + {b} adalah …",({a,b})=>String(a+b),({a,b})=>[a+b,a-b,a*b,a+b+2]],
["Nilai {a} × {b} adalah …",({a,b})=>String(a*b),({a,b})=>[a*b,a+b,a*b+b,a-b]],
["Jika x + {a} = {b}, nilai x adalah …",({a,b})=>String(b-a),({a,b})=>[b-a,b+a,a*b,b-a+2]],
["Sebuah persegi memiliki sisi {a} cm. Kelilingnya adalah …",({a})=>String(4*a)+" cm",({a})=>[`${4*a} cm`,`${a*a} cm`,`${2*a} cm`,`${4*a+2} cm`]],
["Rata-rata dari {a}, {b}, dan {c} adalah …",({a,b,c})=>String((a+b+c)/3),({a,b,c})=>[(a+b+c)/3,a+b+c,(a+b+c)/2,(a+b+c)/3+2]]
],
"IPA":[
["Bagian sel yang berfungsi sebagai pusat pengendali kegiatan sel adalah …",()=>"Inti sel",()=>["Inti sel","Membran sel","Sitoplasma","Dinding sel"]],
["Perubahan wujud dari cair menjadi gas disebut …",()=>"Menguap",()=>["Menguap","Membeku","Mengembun","Menyublim"]],
["Satuan SI untuk gaya adalah …",()=>"Newton",()=>["Newton","Joule","Watt","Pascal"]],
["Organ pernapasan utama manusia adalah …",()=>"Paru-paru",()=>["Paru-paru","Lambung","Ginjal","Hati"]],
["Zat hijau daun yang membantu fotosintesis disebut …",()=>"Klorofil",()=>["Klorofil","Hemoglobin","Insulin","Enzim amilase"]]
],
"IPS":[
["Kegiatan menghasilkan atau menambah nilai guna barang disebut …",()=>"Produksi",()=>["Produksi","Distribusi","Konsumsi","Promosi"]],
["Garis khayal yang membagi bumi menjadi belahan utara dan selatan adalah …",()=>"Garis khatulistiwa",()=>["Garis khatulistiwa","Garis bujur","Garis tanggal","Garis lintang selatan"]],
["ASEAN didirikan melalui Deklarasi …",()=>"Bangkok",()=>["Bangkok","Jakarta","Manila","Kuala Lumpur"]],
["Kegiatan menyalurkan barang dari produsen ke konsumen disebut …",()=>"Distribusi",()=>["Distribusi","Produksi","Konsumsi","Investasi"]],
["Salah satu contoh sumber daya alam yang dapat diperbarui adalah …",()=>"Hutan",()=>["Hutan","Minyak bumi","Batu bara","Gas alam"]]
],
"Bahasa Indonesia":[
["Gagasan utama yang menjadi dasar pengembangan paragraf disebut …",()=>"Ide pokok",()=>["Ide pokok","Kalimat penjelas","Kata hubung","Majas"]],
["Teks yang berisi langkah-langkah melakukan sesuatu disebut teks …",()=>"Prosedur",()=>["Prosedur","Narasi","Deskripsi","Eksposisi"]],
["Persamaan kata 'cermat' adalah …",()=>"Teliti",()=>["Teliti","Lalai","Lambat","Ragu"]],
["Kalimat yang berisi ajakan biasanya ditandai kata …",()=>"Marilah",()=>["Marilah","Namun","Karena","Walaupun"]],
["Unsur intrinsik yang menunjukkan tempat dan waktu cerita adalah …",()=>"Latar",()=>["Latar","Tema","Amanat","Tokoh"]]
],
"Bahasa Inggris":[
["What is the past form of 'go'? …",()=>"Went",()=>["Went","Goed","Going","Gone"]],
["'Beautiful' has a similar meaning to …",()=>"Pretty",()=>["Pretty","Angry","Difficult","Tiny"]],
["Choose the correct sentence …",()=>"She goes to school every day.",()=>["She goes to school every day.","She go to school every day.","She going to school every day.","She gone to school every day."]],
["The opposite of 'expensive' is …",()=>"Cheap",()=>["Cheap","Large","Tall","Heavy"]],
["'They are studying now' uses … tense.",()=>"Present continuous",()=>["Present continuous","Simple past","Simple future","Present perfect"]]
],
"Pendidikan Pancasila":[
["Dasar negara Republik Indonesia adalah …",()=>"Pancasila",()=>["Pancasila","UUDS","Bhinneka Tunggal Ika","Proklamasi"]],
["Sila ketiga Pancasila berbunyi …",()=>"Persatuan Indonesia",()=>["Persatuan Indonesia","Keadilan sosial bagi seluruh rakyat Indonesia","Ketuhanan Yang Maha Esa","Kemanusiaan yang adil dan beradab"]],
["Semboyan Bhinneka Tunggal Ika memiliki arti …",()=>"Berbeda-beda tetapi tetap satu",()=>["Berbeda-beda tetapi tetap satu","Bersatu kita teguh","Satu bangsa satu bahasa","Bersama membangun bangsa"]],
["Lembaga yang memiliki fungsi membentuk undang-undang bersama presiden adalah …",()=>"DPR",()=>["DPR","MA","BPK","KY"]],
["Contoh sikap menjaga persatuan di sekolah adalah …",()=>"Menghargai perbedaan teman",()=>["Menghargai perbedaan teman","Memaksakan pendapat","Memilih teman berdasarkan suku","Mengejek budaya lain"]]
],
"Pendidikan Agama":[
["Kitab suci umat Islam adalah …",()=>"Al-Qur'an",()=>["Al-Qur'an","Injil","Weda","Tripitaka"]],
["Sikap berkata sesuai kenyataan disebut …",()=>"Jujur",()=>["Jujur","Takabur","Hasad","Riya"]],
["Salat wajib dalam sehari semalam berjumlah …",()=>"Lima waktu",()=>["Lima waktu","Tiga waktu","Empat waktu","Enam waktu"]],
["Bulan umat Islam menjalankan ibadah puasa wajib adalah …",()=>"Ramadan",()=>["Ramadan","Syawal","Rajab","Safar"]],
["Perilaku membantu orang lain tanpa mengharap imbalan disebut …",()=>"Ikhlas",()=>["Ikhlas","Sombong","Dengki","Pamer"]]
],
"PJOK":[
["Jumlah pemain inti dalam satu regu sepak bola adalah …",()=>"11 orang",()=>["11 orang","6 orang","5 orang","9 orang"]],
["Gerakan memantulkan bola ke lantai dalam basket disebut …",()=>"Dribbling",()=>["Dribbling","Passing","Shooting","Heading"]],
["Kemampuan tubuh melakukan aktivitas tanpa kelelahan berlebihan disebut …",()=>"Kebugaran jasmani",()=>["Kebugaran jasmani","Kelentukan saja","Kecepatan reaksi","Keseimbangan"]],
["Dalam permainan voli, pukulan untuk memulai permainan disebut …",()=>"Servis",()=>["Servis","Smash","Block","Passing bawah"]],
["Pemanasan sebelum olahraga bertujuan untuk …",()=>"Mempersiapkan tubuh",()=>["Mempersiapkan tubuh","Menghabiskan tenaga","Mengurangi konsentrasi","Mengganti pendinginan"]]
],
"Informatika":[
["Perangkat keras komputer disebut juga …",()=>"Hardware",()=>["Hardware","Software","Brainware","Malware"]],
["Kumpulan langkah logis untuk menyelesaikan masalah disebut …",()=>"Algoritma",()=>["Algoritma","Browser","Database","Jaringan"]],
["Kepanjangan CPU adalah …",()=>"Central Processing Unit",()=>["Central Processing Unit","Computer Program Utility","Central Program User","Control Power Unit"]],
["Aplikasi untuk menjelajahi halaman web disebut …",()=>"Browser",()=>["Browser","Compiler","Spreadsheet","Firewall"]],
["Kata sandi yang kuat sebaiknya …",()=>"Unik dan sulit ditebak",()=>["Unik dan sulit ditebak","Menggunakan tanggal lahir","Sama untuk semua akun","Dibagikan ke teman"]]
],
"Seni Budaya":[
["Unsur seni rupa yang terbentuk dari rangkaian titik adalah …",()=>"Garis",()=>["Garis","Ruang","Tekstur","Gelap terang"]],
["Warna primer dalam teori warna dasar adalah …",()=>"Merah, kuning, biru",()=>["Merah, kuning, biru","Hijau, ungu, jingga","Hitam, putih, abu-abu","Merah muda, cokelat, emas"]],
["Alat musik yang dimainkan dengan cara dipetik adalah …",()=>"Gitar",()=>["Gitar","Seruling","Kendang","Terompet"]],
["Karya seni yang memiliki panjang, lebar, dan tinggi disebut karya …",()=>"Tiga dimensi",()=>["Tiga dimensi","Dua dimensi","Satu dimensi","Datar"]],
["Pola lantai dalam tari berfungsi untuk mengatur …",()=>"Posisi penari",()=>["Posisi penari","Nada musik","Kostum penonton","Durasi lagu"]]
],
"Prakarya":[
["Bahan yang berasal dari alam dan dapat digunakan untuk kerajinan disebut bahan …",()=>"Alami",()=>["Alami","Sintetis","Kimia buatan","Digital"]],
["Kegiatan mengubah bahan mentah menjadi barang bernilai guna disebut …",()=>"Pengolahan",()=>["Pengolahan","Konsumsi","Distribusi","Promosi"]],
["Contoh bahan lunak alami untuk kerajinan adalah …",()=>"Tanah liat",()=>["Tanah liat","Kaca","Baja","Akrilik"]],
["Kemasan produk berfungsi utama untuk …",()=>"Melindungi produk",()=>["Melindungi produk","Menambah berat produk","Mengurangi kualitas","Menghilangkan label"]],
["Sebelum membuat produk, langkah awal yang baik adalah …",()=>"Merancang ide dan kebutuhan",()=>["Merancang ide dan kebutuhan","Langsung menjual","Membuang bahan","Menentukan harga tanpa rencana"]]
]};
const explanations = {
"Matematika":"Gunakan operasi hitung dan periksa kembali langkah perhitungannya.",
"IPA":"Pahami konsep ilmiah dan hubungan sebab-akibat pada fenomena alam.",
"IPS":"Hubungkan konsep dengan kegiatan sosial, ekonomi, sejarah, dan geografi.",
"Bahasa Indonesia":"Perhatikan makna kata, struktur teks, dan unsur kebahasaan.",
"Bahasa Inggris":"Perhatikan kosakata, pola kalimat, dan konteks penggunaan bahasa.",
"Pendidikan Pancasila":"Ingat nilai Pancasila, konstitusi, hak, kewajiban, dan persatuan.",
"Pendidikan Agama":"Pahami nilai ajaran, ibadah, dan akhlak dalam kehidupan.",
"PJOK":"Pahami aturan permainan, teknik dasar, dan kebugaran jasmani.",
"Informatika":"Kenali konsep komputasi, perangkat, data, dan keamanan digital.",
"Seni Budaya":"Perhatikan unsur, prinsip, media, dan fungsi karya seni.",
"Prakarya":"Pahami bahan, proses produksi, desain, dan fungsi produk."
};
function seeded(i,mod){return (i*17+Math.floor(i/3)*7+mod*11)%mod;}
function buildQuestions(){
 const subj=subject.value, g=+grade.value, lev=level, source=bank[subj]||bank.IPS, out=[];
 const diffIndex={easy:0,medium:1,difficult:2,very:3}[lev];
 for(let i=0;i<30;i++){
   const t=source[i%source.length], a=2+seeded(i+g*3,9), b=3+seeded(i+g*5,8), c=4+seeded(i+g*7,7);
   let q=t[0].replaceAll("{a}",a).replaceAll("{b}",b).replaceAll("{c}",c);
   let data={a,b,c}, correct=t[1](data), opts=t[2](data);
   // Vary question framing by grade and challenge while keeping the underlying concept.
   if(diffIndex>=2 && subj==="Matematika" && i%5===0){q=`Kelas ${g}: ${q} Perhatikan operasi yang digunakan.`;}
   if(diffIndex===3 && i%4===0){q=`Tantangan kelas ${g}: ${q}`;}
   opts=[...new Set(opts.map(String))]; while(opts.length<4)opts.push(String(Number(opts[0])+opts.length+3));
   // rotate choices deterministically
   const shift=(i+g+diffIndex)%4; opts=[...opts.slice(shift),...opts.slice(0,shift)];
   const correctIndex=opts.indexOf(String(correct));
   out.push({q,opts,correct:correctIndex<0?0:correctIndex,explain:explanations[subj]});
 }
 return out;
}
function startExam(){lastConfig={stage,grade:grade.value,subject:subject.value,level};questions=buildQuestions();answers=Array(30).fill(null);current=0;seconds=1800;$("#setup").classList.add("hidden");$("#result").classList.add("hidden");$("#quiz").classList.remove("hidden");$("#quizTitle").textContent=subject.value;$("#quizMeta").textContent=`${stage} • Kelas ${grade.value} • ${levels[level]}`;$("#levelChip").textContent=levels[level];renderQuestion();renderNumbers();updateTimer();clearInterval(timerId);timerId=setInterval(()=>{seconds--;updateTimer();if(seconds<=0)finishExam();},1000);window.scrollTo({top:0,behavior:"smooth"});}
function updateTimer(){let m=Math.floor(seconds/60),s=seconds%60;$("#timer").textContent=`${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;}
function renderQuestion(){let q=questions[current];$("#questionCount").textContent=`QUESTION ${String(current+1).padStart(2,"0")} / 30`;$("#questionText").textContent=q.q;$("#options").innerHTML=q.opts.map((o,i)=>`<button class="option ${answers[current]===i?"selected":""}" data-opt="${i}"><b>${"ABCD"[i]}</b><span>${o}</span></button>`).join("");document.querySelectorAll("[data-opt]").forEach(b=>b.addEventListener("click",()=>{answers[current]=+b.dataset.opt;renderQuestion();renderNumbers();}));$("#prevBtn").disabled=current===0;$("#prevBtn").style.opacity=current===0?".4":"1";$("#nextBtn").textContent=current===29?"LIHAT SOAL TERAKHIR →":"SELANJUTNYA →";$("#progressBar").style.width=`${answers.filter(x=>x!==null).length/30*100}%`;}
function renderNumbers(){$("#numberGrid").innerHTML=questions.map((_,i)=>`<button class="num-btn ${i===current?"current":""} ${answers[i]!==null?"done":""}" data-num="${i}">${i+1}</button>`).join("");document.querySelectorAll("[data-num]").forEach(b=>b.addEventListener("click",()=>{current=+b.dataset.num;renderQuestion();renderNumbers();}));$("#answeredCount").textContent=`${answers.filter(x=>x!==null).length}/30 terjawab`;}
$("#startBtn").addEventListener("click",startExam);
$("#prevBtn").addEventListener("click",()=>{if(current>0){current--;renderQuestion();renderNumbers();}});
$("#nextBtn").addEventListener("click",()=>{if(current<29){current++;renderQuestion();renderNumbers();}else{document.querySelector("#numberGrid").scrollIntoView({behavior:"smooth",block:"center"});}});
$("#finishBtn").addEventListener("click",()=>{const blank=answers.filter(x=>x===null).length;if(blank&&!confirm(`Masih ada ${blank} soal kosong. Tetap kumpulkan?`))return;finishExam();});
function finishExam(){clearInterval(timerId);let correct=0;questions.forEach((q,i)=>{if(answers[i]===q.correct)correct++;});let score=Math.round(correct/30*100);$("#quiz").classList.add("hidden");$("#result").classList.remove("hidden");$("#score").textContent=score;$("#correct").textContent=correct;$("#wrong").textContent=30-correct;$("#percent").textContent=Math.round(correct/30*100)+"%";$("#resultTitle").textContent=score>=85?"Kerja bagus! Pertahankan.":score>=70?"Hasil bagus, terus berlatih!":"Jadikan hasil ini bahan belajar.";$("#resultMeta").textContent=`${lastConfig.subject} • ${lastConfig.stage} kelas ${lastConfig.grade} • ${levels[lastConfig.level]}`;$("#reviewList").innerHTML=questions.map((q,i)=>`<div class="review-item"><strong>${i+1}. ${q.q}</strong><p class="${answers[i]===q.correct?"good":"bad"}">${answers[i]===q.correct?"✓ Jawaban benar":"✕ Jawaban kamu: "+(answers[i]===null?"Tidak dijawab":"ABCD"[answers[i]])}</p><p><b>Kunci: ${"ABCD"[q.correct]} — ${q.opts[q.correct]}</b><br>${q.explain}</p></div>`).join("");window.scrollTo({top:0,behavior:"smooth"});}
function backHome(){clearInterval(timerId);$("#quiz").classList.add("hidden");$("#result").classList.add("hidden");$("#setup").classList.remove("hidden");window.scrollTo({top:0,behavior:"smooth"});}
$("#homeBtn").addEventListener("click",backHome);$("#retryBtn").addEventListener("click",startExam);
