import { useState, useEffect } from "react";

const API_URL = "https://lanciweb.github.io/demo/api/actors/";

function Esercizio() {

    //Creo uno stato per memorizzare i dati degli attori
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

            
        }
        // quando il componente viene montato, scarichiamo i dati degli attori
        useEffect(() => {
            fetchActors();
        }, []); // array vuoto per dire di eseguire una volta sola
    return (
        <div>
            {/* HTML: Intestazione superiore scura */}
            <header className="header-principale">
                Wonderful Cast
            </header>

            {/* HTML: Contenitore principale della pagina */}
            <main className="contenitore-principale">
                <h1 className="titolo-pagina">Actors</h1>
                <p className="sottotitolo-pagina">List of actors fetched from an API</p>

                {/* HTML: Contenitore che diventera una griglia CSS */}
                <div className="griglia-attori">
                    {/* Javascript: Utilizziamo il metodo .map() sull'array actors.
                        Per ogni attore presente nell'array, restituiamo un blocco HTML (una "carta").
                    */}
                    {actors.map((actor) => (
                        // React: La prop "key" e obbligatoria quando si creano liste tramite map().
                        // Serve a React per riconoscere ogni elemento in modo univoco.
                        <div className="carta-attore" key={actor.id}>
                            <h2 className="nome-attore">{actor.name}</h2>
                            
                            {/* HTML: Tag per l'immagine. L'attributo src prende l'URL dai dati */}
                            <img className="immagine-attore" src={actor.image} alt={actor.name} />
                            
                            <div className="dettagli-anagrafici">
                                <span className="anno-nascita">{actor.year} </span>
                                <span className="nazionalita">{actor.nationality}</span>
                            </div>
                            
                            <p className="biografia-attore">{actor.biography}</p>
                            
                            <h3 className="titolo-sezione testo-conosciuto-per">Known For:</h3>
                            <p className="contenuto-sezione testo-conosciuto-per">{actor.knownFor}</p>
                            
                            <h3 className="titolo-sezione testo-premi">Awards:</h3>
                            <p className="contenuto-sezione testo-premi">{actor.awards}</p>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}

export default Esercizio; 