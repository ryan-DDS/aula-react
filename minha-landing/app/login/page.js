"use client";

import { useState } from "react";

export default function Login() {

  // 🧠 estado do formulário
  const [form, setForm] = useState({
    email: "",
    senha: "",
  });

  // ✏️ atualizar inputs
  function handleChange(e) {

    setForm({

      ...form,

      [e.target.name]:
        e.target.value,

    });

  }

  // 🚀 enviar login
  async function handleSubmit(e) {

    e.preventDefault();

    try {

      const res = await fetch(
        "/api/login",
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

      const data =
        await res.json();

      // ❌ erro
      if (!res.ok) {

        alert(data.error);

        return;

      }

      // ✅ salvar token
      localStorage.setItem(
        "token",
        data.token
      );

      alert("Login realizado!");

      // 🚀 redirecionar
      window.location.href =
        "/dashboard";

    } catch (error) {

      console.log(error);

      alert("Erro no login");

    }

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

        {/* TÍTULO */}
        <h1
          className="
            text-3xl
            font-bold
            text-center
            mb-6
          "
        >

          Login

        </h1>

        {/* FORMULÁRIO */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          {/* EMAIL */}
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
              rounded-lg
            "
          />

          {/* SENHA */}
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
              rounded-lg
            "
          />

          {/* BOTÃO */}
          <button
            className="
              w-full
              bg-green-700
              hover:bg-green-800
              text-white
              py-3
              rounded-lg
            "
          >

            Entrar

          </button>

        </form>

      </div>

    </div>
  );
}