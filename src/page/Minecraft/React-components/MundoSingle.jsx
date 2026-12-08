export default function MundoSingle({ setSelectMundo, selectMundo, projetosFiltrados, tecnologia }){

    

    return(
        <>
            <article className="mundos">
                {projetosFiltrados.map((projeto, indice) => (
                    <div className={`${selectMundo === projeto.id ? "mund active" : "mund"}`} key={indice} onClick={() => {setSelectMundo((atual) => (atual === projeto.id ? null : projeto.id))}}>
                            <img src={projeto.img} alt={projeto.titulo} />
                            <div className="info-mundo">
                                <h4>{projeto.titulo}</h4>
                                <p>{projeto.paragrafo}</p>
                                {tecnologia ? <span>{projeto.span}</span> : null}
                            </div>
                    </div>
                ))}
            </article>
        </>
    )
}