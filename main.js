//hi

// aviable engines
const engines = [ 
    "https://wiby.me/?q=",
    "https://www.startpage.com/do/search?query=",
    "https://www.mojeek.com/search?q=",
    "https://4get.ca/web?s=",
    "https://searx.tiekoetter.com/search?q=",
    "https://duckduckgo.com/?q="
];

function getQuery() {
    const urlParams = new URLSearchParams(window.location.search);
    var query;

    if(window.location.host.includes("yahoo")){
        query = urlParams.get('p');
    }
    else if(window.location.host.includes("4get")){
        query = urlParams.get('s');
    }
    else if( window.location.host.includes("startpage")){
        query = urlParams.get("query");
    }
    else{
        query = urlParams.get('q');
    }
    
    if (query && !urlParams.get("rd")) {
        redirect(query);
    }
}

function redirect(query){
    const host = window.location.host;
    var filteredEngines = engines.filter(e => !e.includes(host));
    window.location.href = filteredEngines[getRandomInt(filteredEngines.length)] + query + "&rd=1";
}

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

getQuery();