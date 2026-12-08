export default function ModalMundo({ demo, modalRef }) {
  return (
    <>
      <dialog ref={modalRef} className="modal-mundo">
        {demo && (
          <article className="demo-projeto">
            <img src={demo.imagem} alt={demo.titulo} />

            <h2>{demo.titulo}</h2>
            <h3>{demo.subtitulo}</h3>
            <p>{demo.descricao}</p>

            <a href={demo.link} target="_blank" rel="noopener noreferrer">
              {demo.botao}
            </a>
            <button type="button" onClick={() => modalRef.current.close()}>
              Voltar
            </button>
          </article>
        )}
      </dialog>
    </>
  );
}
