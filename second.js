/* Snack2
Creare un array di oggetti di squadre di calcio.
Ogni squadra avrà diverse proprietà: nome, punti fatti, falli subiti.
Il nome sarà l’unica proprietà da compilare, le altre saranno tutte settate a 0.
Per ogni elemento dell'array, generate numeri random al posto degli 0 nelle proprietà “punti fatti” e “falli subiti”.
Infine, creiamo un nuovo array di stringhe in cui pushiamo solo i nomi delle squadre.

**BONUS**
Nello snack 2, invece di pushare le stringhe, pushate un NUOVO oggetto che conterrà: il nome della squadra e i falli subiti.

 */ 

//CREO ARRAY DI OGGETTI INIZIALE
    let Teams = ["Inter","Milan","Juve","Roma","Bologna","Bayern Munchen","Real Madrid"]; //Array di nomi squadre

    for(i=0;i<Teams.length;i++){
        Teams[i] = {nome:Teams[i], punti_fatti: 0, falli_subiti: 0} //Array di oggetti squadre
    }

//CAMBIO VALORI 0 CON NUMERO RANDOM

let TeamNames = [];
let TeamFaults = [];

    for(i=0;i<Teams.length;i++)
    {
        let points = Math.floor(Math.random()*31);
        let faults = Math.floor(Math.random()*51);
        Teams[i].punti_fatti = points;
        TeamNames.push(Teams[i].nome);
        let record = {nome:Teams[i].nome, falli_subiti:Teams[i].falli_subiti};
        TeamFaults.push(record);
    }

    console.log(TeamNames);
    console.log(Teams);
    console.log(TeamFaults);