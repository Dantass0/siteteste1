/* layout das duas colunas lado a lado */
.library-columns {
  display: flex;
  gap: 40px;
  align-items: flex-start;
}

/* cada coluna */
.column {
  flex: 1;
}

/* livros em lista vertical */
.books-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

/* responsivo: colunas viram uma abaixo da outra no celular */
@media (max-width: 900px) {
  .library-columns {
    flex-direction: column;
  }
}
