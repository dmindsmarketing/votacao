var API="https://script.google.com/macros/s/AKfycbzuI3MD65J0OslI4UchaMKsJp_sbuetKmYSVVfACQldSU75WBhTO8Ky-NW-UPqAohnmuA/exec";
function __post(b){return fetch(API,{method:"POST",credentials:"omit",body:JSON.stringify(b)}).then(function(r){return r.json()})}
window.google={script:{}};
Object.defineProperty(window.google.script,"run",{get:function(){
  var ok=function(){},fail=function(){};
  function go(p){p.then(function(x){ok(x)},function(e){fail(e)})}
  var o={withSuccessHandler:function(f){ok=f;return o},withFailureHandler:function(f){fail=f;return o},
    verificar:function(n,d){go(__post({acao:"verificar",nome:n,nascimento:d}))},
    votar:function(n,d,a){go(__post({acao:"votar",nome:n,nascimento:d,escolhas:a}))},
    apuracao:function(){go(fetch(API+"?api=apuracao",{credentials:"omit"}).then(function(r){return r.json()}))}};
  return o}});
window.IMG={};
