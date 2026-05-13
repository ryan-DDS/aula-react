import pool from "@/lib/db";

export async function PUT(req, context){
    //OBTER O ID DA UTTL (ex:/api/usuarios/5)
    const { id } = await context.params;
    // Lê os dados enviados no corpo da requisição (json)
    const { nome, email, telefone } = await req.json();
    // Executar a query SQL de UPDATE
    await pool.query(
        "UPDATE usuario SET nome=$1, email=$2, telefone=$3 WHERE id=$4",
        [nome, email, telefone,Number(id)]
    );
    //Retorna resposta de sucesso
    return Response.json({ok: true});
}

//DELETE
export async function DELETE(req, context){
    const { id } = await context.params;
    await pool.query(
        "DELETE FROM usuario WHERE id=$1", [Number(id)]);
    return Response.json({ok: true});
}
