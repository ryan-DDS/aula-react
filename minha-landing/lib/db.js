// Responsavel pela conexao com o POSTGRESQL
import  pkg from "pg";
const { Pool } = pkg;
// Dados da conexao com PostgreSQL
const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "meu-sistema", // seu banco de dados
    password: "postgres", // sua senha
    port: 5432,
});
export default pool;