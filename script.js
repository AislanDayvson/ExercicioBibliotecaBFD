"use strict";
class Livro {
    titulo;
    autor;
    disponivel;
    constructor(titulo, autor, disponivel = true) {
        this.titulo = titulo;
        this.autor = autor;
        this.disponivel = disponivel;
    }
}
class Biblioteca {
    livros = [
        new Livro("As Crônicas de Nárnia", 'C.S. Lewis'),
        new Livro("Stephen King - A Coisa", 'Stephen King'),
        new Livro("As Aventuras de Pi", 'Yann Martel'),
    ];
    async emprestaLivro(titulo) {
        const LIVRO = this.livros.find(livro => livro.titulo === titulo);
        if (!LIVRO) {
            throw new Error(`O livro "${titulo}" não está disponível.`);
        }
        if (!LIVRO.disponivel) {
            throw new Error(`O livro "${titulo}" já está emprestado.`);
        }
        LIVRO.disponivel = false;
        return `O livro "${titulo}" foi emprestado!`;
    }
    async devolveLivro(titulo) {
        const LIVRO = this.livros.find(livro => livro.titulo === titulo);
        if (!LIVRO) {
            throw new Error(`O livro "${titulo}" não está disponível.`);
        }
        if (LIVRO.disponivel) {
            throw new Error(`O livro "${titulo}" não foi emprestado.`);
        }
        LIVRO.disponivel = true;
        return `O livro "${titulo}" foi devolvido!`;
    }
}
const BIBLIOTECA = new Biblioteca();
(async () => {
    try {
        console.log(await BIBLIOTECA.emprestaLivro("As Crônicas de Nárnia"));
        console.log(await BIBLIOTECA.emprestaLivro("Stephen King - A Coisa"));
        console.log(await BIBLIOTECA.devolveLivro("As Aventuras de Pi"));
    }
    catch (error) {
        console.error("Erro: ", error.message);
    }
    try {
        console.log(await BIBLIOTECA.emprestaLivro("As Crônicas de Nárnia"));
        console.log(await BIBLIOTECA.devolveLivro("As Crônicas de Nárnia"));
        console.log(await BIBLIOTECA.devolveLivro("Stephen King - A Coisa"));
        console.log(await BIBLIOTECA.emprestaLivro("As Aventuras de Pi"));
    }
    catch (error) {
        console.error("Erro: ", error.message);
    }
})();
