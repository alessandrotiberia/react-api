import { use } from "react";
import { useState, useEffect } from "react";

const API_URL = "lanciweb.github.io/demo/api/actors/";
const PAGE_SIZE = 20;

function Esercizio() {

    // Creo uno stato per memorizzare i dati degli attori
    const [actors, setActors] = useState([]);


    // Funzione per scaricare i dati degli attori
    const fetchActors = () => {
        fetch(API_URL)
        // promessa per convertire la risposta in formato JSON  
            .then((response) => response.json()) 
            // promessa per gestire i dati JSON e aggiornarli nello stato
            .then((data) => {
                console.log(data);
                setActors(data);
            })
            .catch((error) => { //in caso di errore mandiamo mess
                console.error("errore recupero dati attori");
                 
            });

            // quando il componente viene montato, scarichiamo i dati degli attori
            useEffect(() => {
                fetchActors(); 
            }, []); // array vuoto per dire di eseguire una volta sola

    }
    return <>
    <div>
        <h1>Attori</h1>
    </div>
    </>
}

export default Esercizio; 