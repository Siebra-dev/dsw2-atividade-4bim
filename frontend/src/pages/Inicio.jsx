import { Link } from 'react-router'

export default function Inicio() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Loja Virtual</h1>
      <p className="mt-2 text-slate-600">Escolha uma das opções abaixo para continuar.</p>

      <div className="mt-6 flex flex-col gap-3">
        <Link
          to="/produtos"
          className="w-full rounded-md bg-indigo-600 px-4 py-2 text-center font-medium text-white hover:bg-indigo-700"
        >
          Ver Produtos
        </Link>

        <Link
          to="/cadastrar-produto"
          className="w-full rounded-md border border-slate-300 px-4 py-2 text-center font-medium text-slate-700 hover:bg-slate-50"
        >
          Cadastrar Produto
        </Link>

        <Link
          to="/assinar-newsletter"
          className="w-full rounded-md border border-slate-300 px-4 py-2 text-center font-medium text-slate-700 hover:bg-slate-50"
        >
          Assinar Newsletter
        </Link>
      </div>
    </div>
  )
}
