// CONTAINER PARA CENTRALIZAR E LIMITAR A LARGURA DO CONTEÚDO
export default function Container({ children }){
    return (
        <div className="max-w-6xl mx-auto px-6">
            {children}
        </div>
    );
}