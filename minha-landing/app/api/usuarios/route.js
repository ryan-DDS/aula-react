import pool from "@/lib/db";
import bcrypt from "bcrypt";

// CREATE
export async function POST(req) {

  try {

    const body = await req.json();

    const {
      nome,
      email,
      telefone,
      senha,
    } = body;

    const senhaHash = await bcrypt.hash(
      senha,
      10
    );

    const result = await pool.query(
      `
      INSERT INTO usuarios
      (nome,email,telefone,senha)
      VALUES ($1,$2,$3,$4)
      RETURNING *
      `,
      [
        nome,
        email,
        telefone,
        senhaHash,
      ]
    );

    return Response.json(
      result.rows[0]
    );

  } catch (error) {

    console.log(error);

    return Response.json(
      {
        error: "Erro ao cadastrar",
      },
      {
        status: 500,
      }
    );

  }

}

// READ
export async function GET() {

  const result = await pool.query(
    "SELECT * FROM usuarios ORDER BY id DESC"
  );

  return Response.json(
    result.rows
  );

}