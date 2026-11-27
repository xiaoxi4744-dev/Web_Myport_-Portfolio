const sound1 = document.getElementById("clickSound_1");
const sound2 = document.getElementById("clickSound_2");

const toggle = document.getElementById("toggle");
const menu = document.getElementById("menu");

// เสียงทุกปุ่ม
document.querySelectorAll("#toggle").forEach(btn=>{
    btn.addEventListener("click",()=>{
        sound1.currentTime=0;
        sound1.play();
    });
});
document.querySelectorAll("button").forEach(btn=>{
    btn.addEventListener("click",()=>{
        sound2.currentTime=0;
        sound2.play();
    });
});

// เปิดปิดเมนู
toggle.addEventListener("click",()=>{
    menu.classList.toggle("show");
});

//calender
//Time

    function updateTime(){

        const now = new Date();

        document.getElementById("clock").textContent = 
        now.toLocaleTimeString("en-US")
    }
setInterval(updateTime,1000);
updateTime();

//Date

function createCalendar(){
    const cal = document.getElementById("calendar");
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const firstDay = new Date(year,month,1).getDay();
    const lastDate = new Date(year,month+1,0).getDate();
    const monthName = now.toLocaleString("en-US",{
        month:"long"
    });

    let html = `<h3>${monthName} ${year}</h3>`;

    html += `
    <table>
        <tr>
            <th>Su</th>
            <th>Mo</th>
            <th>Tu</th>
            <th>We</th>
            <th>Th</th>
            <th>Fr</th>
            <th>Sa</th>
        </tr>
        <tr>
    `;

    for(let i =0; i<firstDay;i++){
        html+="<td></td>";   
    }
    for(let d=1; d<=lastDate; d++){
        if((firstDay+d-1)%7===0 && d!==1){
            html+="</tr><tr>";
        }
        if(d===now.getDate()){
            html+=`<td style="
                color:#fff;
                background:#00cfff;
                text-align:center;
            ">${d}</td>`;
        }else{
            html+=`<td>${d}</td>`;
        }
    }
    html+="</tr></table>";
    cal.innerHTML=html;
}
createCalendar();

//Hp
// HP System

function updateHP(){
    const now = new Date();

    // ชั่วโมงจริง 0-23
    let hour = now.getHours();

    // ลดเลือดตามเวลา
    let hp = 100 - (hour * 3);
    if(hp < 0){
        hp = 0;
    }
    
    const hpBar = document.getElementById("Hp-bar");

    // เปลี่ยนสีเลือด
    if(hp > 50){
        hpBar.style.background = "green";
    }else if(hp > 15){
        hpBar.style.background = "yellow";
    }else{
        hpBar.style.background = "red";
    }
    hpBar.style.width = hp + "%";
    document.getElementById("Hp-text").textContent =
    "Admin : " + hp + "%";
}


setInterval(updateHP,1000);
updateHP();


//popup
const popup = document.getElementById("popup_mysatus");
const popup1 = document.getElementById("popup_data");
const popup2 = document.getElementById("popup_contact");
const popup3 = document.getElementById("popup_awards");

//btn
const btndata = document.getElementById("btnData");
const btncontart = document.getElementById("btnContact");
const btnaward = document.getElementById("award");

toggle.addEventListener("click", () => {
        closePopup1();
        closePopup2();
        closePopup3();
    if (popup.style.display === "block") {
        closePopup();
    } else {
        openPopup();
    }
});
//popup1
btndata.addEventListener("click", () => {
    if (popup1.style.display === "block") {
        closePopup1();
    } else {
        openPopup1();
    }
});

//popup2
btncontart.addEventListener("click", () => {
    if (popup2.style.display === "block") {
        closePopup2();
    } else {
        openPopup2();
    }
});

//popup3
btnaward.addEventListener("click", () => {
    if (popup3.style.display === "block") {
        closePopup3();
    } else {
        openPopup3();
    }
});



//text
const text_data = document.getElementById("text_data");

//GithubLink
function GithubLink(){
    window.open("https://github.com/xiaoxi4744-dev", "_blank")
}
function IGlink(){
    window.open("https://www.instagram.com/xiao_8xi/", "_blank")
}
function Facebooklink(){
    window.open("https://web.facebook.com/phm.rak.k.haw.chi.thea.kha.b.b", "_blank")
}


function award1(){
    alert("  Nong Hin Wittayakom School, under the Secondary Educational Service Area Office Loei–Nong Bua Lamphu, is a partner school of Yamagata Prefectural Tohgakkan Junior & Senior High School in Japan.From July 17–26, 2024, I participated in START2024 (Study Assembly of Research at Tohgakkan), an International English Presentation Competition held in the Tohoku region of Japan.The competition consisted of 30 teams, divided into five subject-based rooms, with six teams in each room. The participating teams included 26 teams from Japan, one team from Malaysia, one team from Taiwan, and two teams from Thailand: Naresuan University Demonstration School (Secondary Division) and Nong Hin Wittayakom School.")
}
function award2(){
    alert(" Development of Titration Equivalence Point Warning  Software by Measuring the Colors of the Acid-base  Indicator Solutions")
}









//about me
function aboutme() {
    document.getElementById("aboutModal").style.display = "flex";
}
function closeAbout() {
    document.getElementById("aboutModal").style.display = "none";
}




//function
//open
//btn1
function openPopup() {
    popup.style.display = "block";
    requestAnimationFrame(() => {
        popup.classList.add("show");
    });
}

function closePopup() {
    popup.classList.remove("show");

    setTimeout(() => {
        popup.style.display = "none";
    }, 250);
}

//btn2
function openPopup1(){
    popup1.style.display = "block";
    requestAnimationFrame(()=>{
        popup1.classList.add("show");
        text_data.textContent = "\tCONTACT ME";
    });
}
function closePopup1(){
    popup1.classList.remove("show");

    setTimeout(()=>{
        popup1.style.display = "none"
    },250);
}

//btn3
function openPopup2(){
    popup2.style.display = "block";
    requestAnimationFrame(()=>{
        popup2.classList.add("show");
    });
}
function closePopup2(){
    popup2.classList.remove("show");

    setTimeout(()=>{
        popup2.style.display = "none"
    },250);
}

//btn4
function openPopup3(){
    popup3.style.display = "block";
    requestAnimationFrame(()=>{
        popup3.classList.add("show");
    });
}
function closePopup3(){
    popup3.classList.remove("show");

    setTimeout(()=>{
        popup3.style.display = "none"
    },250);
}


// =========================
// GAME LEVEL SYSTEM
// =========================

const levelPopup =
    document.getElementById("levelPopup");

const levelPopupContent =
    document.getElementById("levelPopupContent");

function openLevel(level) {
    levelPopup.classList.add("show");
    if(level === 1){
    levelPopupContent.innerHTML = `
        <div class="pdf-container">
            <iframe
                src="pdf/mypdf.pdf"
                class="pdf-viewer"
                title="Profile PDF">
            </iframe>
        </div>
    `;
}

    else if(level === 2){

    levelPopupContent.innerHTML = `

        <div class="level2-content">
            <div class="document-item">
                <img
                    src="png/Computer Education Student Resume.png"
                    class="resume-image"
                    alt="Computer Education Student Resume">
            </div>

    `;

}

    else if(level === 3){
        levelPopupContent.innerHTML = `

    <div class="level2-content pdf-container">
            <div class="document-item">
            </div>

            <div class="proj">
            <h1 class="h12">1. Hari AI</h1>

            
                <video width="640" height="360" controls poster="thumbnail.jpg">
                    <source src="mp4/Hari_v0.2.mp4" type="video/mp4">
                </video>
            

            <p class="proj-end"></p>
            
                <ol>
                    <li>
                        <strong>Hari AI is not limited to using APIs.</strong>
                        It can also run local AI models. Hari can now read and process files as well.
                    </li>

                    <li>
                        <strong>Why did we choose to use the OpenRouter API?</strong>
                        Because when we use up the free credits or limits of one model,
                        we can continue using other available models until their free limits are reached.
                        This gives us more flexibility when using AI models.
                    </li>

                    <li>
                        <strong>Hari stores its memory in files.</strong>
                        When we have conversations with Hari, the conversation history is stored
                        in an SQLite database. This allows the AI to remember what we have discussed
                        and maintain context from previous conversations.
                    </li>
                </ol>

                <p class="proj-end">
                    This is just a small project, but it is a project that I am continuing
                    to develop and improve.
                </p>
            </div>

            <div>
                <img width="640" height="360" src="png/hati12.png" >
            </div>

            <div class="proj">
                <ol>
                    <h1 class="h12">
                        2. START2024 - TJ-SSF2024
                    </h1>
                </ol>
            </div>

        
            <img width="640" height="460" src="png/TJ2.jpg" >
        

            <video width="640" height="360" controls poster="thumbnail.jpg">
                    <source src="mp4/TJ1.mp4" type="video/mp4">
            </video>

            <video width="640" height="360" controls poster="thumbnail.jpg">
                    <source src="mp4/TJ.mp4" type="video/mp4">
            </video>


            <img width="640" height="360" src="img/awards/img3.png">

            

            <br>
            <h1 class="h12">3. API Spring boot Query</h1>

            <img width="640" height="360" src="png/APItest.png">


            <h1 class="h12">Database Mariadb</h1>
            <img width="640" height="360" src="png/DatabaseMRDB.png">

            <h1 class="h12">Spring Database Connection</h1>
            <img width="640" height="360" src="png/connecdatabase.png">

            <h1 class="h12">Ex Repository</h1>
            <img width="640" height="360" src="png/Repository.png">

            <h1 class="h12">Postman</h1>
            <img width="640" height="360" src="png/Postman.png">

            <video width="640" height="360" controls poster="thumbnail.jpg">
                <source src="mp4/api1.mp4" type="video/mp4">
            </video>


            <h1 class="h12">About Project</h1>

            <div class="proj">
            <ol>
                <li>
                    <strong>Frontend</strong>

                    <a href="https://github.com/xiaoxi4744-dev/Frontend_Spring_testAPI/tree/main" target="_blank">
                        <button width="100" height="300">Click Frontend Spring Test API CODE ON MY Github</button>
                    </a>
                    
                </li>

                <li>
                    <strong>Backend</strong>
                    <a href="https://github.com/xiaoxi4744-dev/Project_API_Spring" target="_blank">
                        <button width="100" height="300">Click Backend Spring Test API CODE ON MY Github</button>
                    </a>
                </li>

                <li>
                    <strong>Database From my server ubuntu</strong>
                    
                </li>
            </ol>
            </div>


            <h1 class="h12">Project Centuries</h1>
            <img width="640" height="360" src="png/Centurie.png">

            <h1 class="h12">Diagram Centuries</h1>
            <img width="640" height="360" src="png/D1">

            <p>English Centuries is a school management system designed to make school activities easier for administrators, teachers, and students. It includes classroom management, an online quiz system, online tests, and a point reward system. The system helps reduce workloads and improve teaching and learning efficiency.</p>

            

            

        
            
    </div>

    

            
            

            

        `;

    }

    
    else if(level === 4){
        

    }

}


function closeLevel(){

    levelPopup.classList.remove("show");

}