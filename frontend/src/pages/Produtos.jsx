import { Link } from 'react-router'
import { useProdutos } from '../hooks/useProdutos.js'

export default function Produtos() {
  const { data: produtos, isPending, isError } = useProdutos()

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Produtos</h1>
          <p className="mt-1 text-slate-600">Catálogo cadastrado na loja.</p>
        </div>

        <Link
          to="/cadastrar-produto"
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          + Novo produto
        </Link>
      </div>

      {isPending && (
        <p className="mt-6 text-slate-600">Carregando produtos...</p>
      )}

      {isError && (
        <p className="mt-6 rounded-md bg-red-50 p-3 text-sm text-red-700">
          Não foi possível carregar os produtos. Verifique se a API está rodando.
        </p>
      )}

      {produtos && produtos.length === 0 && (
        <p className="mt-6 text-slate-600">Nenhum produto cadastrado ainda.</p>
      )}

      {produtos && produtos.length > 0 && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {produtos.map((produto) => (
            <div
              key={produto.id}
              className="overflow-hidden rounded-lg border border-slate-200 bg-white"
            >
              {produto.capa && (
                <img
                  src={produto.capa}
                  alt={produto.nome}
                  className="h-40 w-full object-cover"
                />
              )}

              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-semibold text-slate-900">{produto.nome}</h2>
                  <span className="shrink-0 font-bold text-indigo-600">
                    R$ {produto.preco.toFixed(2).replace('.', ',')}
                  </span>
                </div>

                {(produto.marca || produto.modelo) && (
                  <p className="mt-1 text-xs text-slate-500">
                    {[produto.marca, produto.modelo].filter(Boolean).join(' • ')}
                  </p>
                )}

                {produto.descricao && (
                  <p className="mt-2 text-sm text-slate-600">{produto.descricao}</p>
                )}

                <p className="mt-3 text-xs font-medium text-slate-500">
                  Estoque: {produto.estoque} {produto.estoque === 1 ? 'unidade' : 'unidades'}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 border-t border-slate-100 pt-4">
        <Link to="/" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
          ← Voltar ao início
        </Link>
      </div>
    </div>
  )
}
