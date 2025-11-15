//Snack 1 ARRAY DI OGGETTI

const bicycles = [                  //Creare un array di oggetti:              
    {   nome: "Specialized SL8",    //Ogni oggetto descriverà una bici da corsa con le seguenti proprietà: nome e peso.
        peso: 7.62
    },
    {   nome: "BMC",
        peso: 6.97
    },
    {   nome: "Colnago",
        peso: 7.15
    },
    {   nome: "Giant TRC",
        peso: 7.04
    },
    {   nome: "Bianchi RC",
        peso: 6.85
    },
    {   nome: "Trek SLR",
        peso: 6.62
    },
    {   nome: "Pinarello Dogma",
        peso: 6.62
    }
]

console.log(bicycles);

let weight = 9999;             //creo variabili di appoggio fuori dal ciclo per salvare le informazioni ad ogni passaggio e confrontarle coi nuovi valori
let name = "";

for (let i=0;i<bicycles.length;i++){        //per ogni oggetto bicicletta salvato nell'Array
    const new_name = bicycles[i].nome;          //recupero la proprietà nome
    const new_weight = bicycles[i].peso;        //recupero la proprietò peso
   
    if(new_weight<weight){         //se il nuovo valore peso è inferiore al peso salvato => allora salva i nuovi valori
        name = new_name;
        weight = new_weight;
        console.log("Cambio bici "+name);
    }
    else{ console.log("Lascio bici "+name);}
   
}

//controllo se ho più biciclette con lo stesso peso
let sameWeight = [];

for (let i=0;i<bicycles.length;i++){  
    if(bicycles[i].peso == weight){
        sameWeight.push(bicycles[i]);
    }
}
console.log(sameWeight);

if(sameWeight.length>1){
    let stringa = "Le bici con peso minore sono:"; 
    let lista = [];
    for(i=0;i<sameWeight.length;i++){
        lista[i] = " "+sameWeight[i].nome+"("+sameWeight[i].peso+")";
    }
    lista.join(",");
    stringa += lista;
    console.log( stringa);  //Stampare a schermo le bici con peso minore.
}
else{
    console.log(name + " " + weight);  //Stampare a schermo la bici con peso minore.
}

