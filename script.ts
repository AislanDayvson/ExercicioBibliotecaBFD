class Livro {
    constructor(public titulo: string, public autor: string, public disponivel: boolean = true){}
}

class Biblioteca {
    private livros: Livro[] = [
        new Livro("As Crônicas de Nárnia", 'C.S. Lewis'),
        new Livro("Stephen King - A Coisa", 'Stephen King'),
        new Livro("As Aventuras de Pi", 'Yann Martel'),
    ];

    async emprestaLivro(titulo: string): Promise<string>{
        const LIVRO = this.livros.find(livro => livro.titulo === titulo);
        if(!LIVRO){
            throw new Error(`O livro "${titulo}" não está disponível.`);
        }
        if(!LIVRO.disponivel){
            throw new Error(`O livro "${titulo}" já está emprestado.`);
        }
        LIVRO.disponivel = false;
        return `O livro "${titulo}" foi emprestado!`;
    }

    async devolveLivro(titulo: string): Promise<string>{
        const LIVRO = this.livros.find(livro => livro.titulo === titulo);   
        if(!LIVRO){
            throw new Error(`O livro "${titulo}" não está disponível.`);
        }
        if(LIVRO.disponivel){
            throw new Error(`O livro "${titulo}" não foi emprestado.`);
        }
        LIVRO.disponivel = true;
        return `O livro "${titulo}" foi devolvido!`;
    }
}

const BIBLIOTECA = new Biblioteca();

(async () => {
    try{
        console.log(await BIBLIOTECA.emprestaLivro("As Crônicas de Nárnia"));
        console.log(await BIBLIOTECA.emprestaLivro("Stephen King - A Coisa"));
        console.log(await BIBLIOTECA.devolveLivro("As Aventuras de Pi"));
    } catch(error: any){
        console.error("Erro: ", error.message);
    }
    try{
        console.log(await BIBLIOTECA.devolveLivro("As Crônicas de Nárnia"));
        console.log(await BIBLIOTECA.devolveLivro("Stephen King - A Coisa"));
        console.log(await BIBLIOTECA.emprestaLivro("As Aventuras de Pi"));
    } catch(error: any){
        console.error("Erro: ", error.message);
    }
})();
