try{document.getElementById("yr").textContent=new Date().getFullYear()}catch(e){}
document.getElementById("quote").addEventListener("submit",function(e){
  e.preventDefault();
  var v=function(id){return document.getElementById(id).value.trim()};
  var body="Name: "+v("n")+"\nPhone: "+v("p")+"\nInterested in: "+v("i")+"\nDetails: "+v("d");
  window.location.href="mailto:team1_one@hotmail.com?subject="+encodeURIComponent("Quote request: "+v("i"))+"&body="+encodeURIComponent(body);
});
