const ADMIN={u:"admin",p:"1234"};
let members=JSON.parse(localStorage.getItem("members")||"[]");
function login(){if(user.value===ADMIN.u&&pass.value===ADMIN.p){localStorage.setItem("login",1);location.href="dashboard.html";}
else msg.innerText="Invalid Login";}
function auth(){if(!localStorage.getItem("login"))location.href="index.html";}
function logout(){localStorage.clear();location.href="index.html";}
function addMember(){let s=new Date(),e=new Date();
e.setMonth(s.getMonth()+Number(months.value));
let m={name:name.value,phone:phone.value,amount:amount.value,end:e.toISOString().split("T")[0]};
members.push(m);localStorage.setItem("members",JSON.stringify(members));location.reload();}
function loadMembers(){members.forEach(m=>tbl.innerHTML+=`<tr><td>${m.name}</td><td>${m.phone}</td><td>${m.end}</td></tr>`);}
function downloadCSV(){let csv="Name,Phone,Amount,EndDate\n";
members.forEach(m=>csv+=`${m.name},${m.phone},${m.amount},${m.end}\n`);
let a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv]));a.download="gym_data.csv";a.click();}