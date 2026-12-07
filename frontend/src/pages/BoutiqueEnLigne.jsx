import { useEffect, useState } from "react";
import TicketGrid from "../components/boutique/TicketGrid";

export default function BoutiqueEnLigne() {
    const [titres, setTitres] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5984/mobilites/_all_docs?include_docs=true")
            .then((reponse) => reponse.json())
            .then((data) => {
                setTitres(
                    data.rows.map((x) => x.doc).filter((x) => x.type === "titre")
                );
            });
    }, []);

    function handleAcheter(titre) {
        alert(`« ${titre.nom} » ajouté à votre commande.`);
    }

    return (
        <>
            <h1>Boutique</h1>
            <TicketGrid titres={titres} onAcheter={handleAcheter} />
        </>
    );
}
