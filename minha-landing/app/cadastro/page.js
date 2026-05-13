"use client";

import { useState }
from "react";

export default function Cadastro() {

  const [form, setForm] =
    useState({

      nome: "",
      email: "",
      telefone: "",
      senha: "",

    });

  function handleChange(e) {

    setForm({

      ...form,

      [e.target.name]:
        e.target.value,

    });

  }

  async function handleSubmit(e) {

    e.preventDefault();

    await fetch(
      "/api/usuarios",
      {

        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body:
          JSON.stringify(form),

      }
    );

    alert("Cadastrado!");

    setForm({
      nome: "",
      email: "",
      telefone: "",
      senha: "",
    });

  }

  return (

    <div
      className="
        min-h-screen
        flex
        items-center
        justify-center
      "
    >

      <div
        className="
          bg-white
          p-8
          rounded-xl
          shadow-lg
          w-full
          max-w-md
        "
      >

        <h1
          className="
            text-2xl
            font-bold
            mb-6
            text-center
          "
        >

          Cadastro

        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            type="text"
            name="nome"
            placeholder="Nome"
            value={form.nome}
            onChange={handleChange}
            className="
              w-full
              border
              p-3
              rounded
            "
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="
              w-full
              border
              p-3
              rounded
            "
          />

          <input
            type="text"
            name="telefone"
            placeholder="Telefone"
            value={form.telefone}
            onChange={handleChange}
            className="
              w-full
              border
              p-3
              rounded
            "
          />

          <input
            type="password"
            name="senha"
            placeholder="Senha"
            value={form.senha}
            onChange={handleChange}
            className="
              w-full
              border
              p-3
              rounded
            "
          />

          <button
            className="
              bg-green-700
              text-white
              w-full
              py-3
              rounded
            "
          >

            Cadastrar

          </button>

        </form>

      </div>

    </div>
  );
}