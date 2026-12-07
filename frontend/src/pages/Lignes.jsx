import { useEffect, useState } from "react";
import LineGrid from "../components/lignes/LineGrid";

export default function Lignes() {
    const [lignes, setLignes] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5984/mobilites/_all_docs?include_docs=true")
            .then((reponse) => reponse.json())
            .then((data) => {
                setLignes(
                    data.rows
                        .map((x) => x.doc)
                        .filter((x) => x.type === "ligne")
                        .sort((a, b) => Number(a._id) - Number(b._id))
                );
            });
    }, []);

    return (
        <>
            <h1>Horaires</h1>
            <LineGrid lignes={lignes} />
        </>
    );
}