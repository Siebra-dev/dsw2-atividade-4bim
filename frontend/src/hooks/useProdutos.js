import { useQuery } from '@tanstack/react-query'
import { listarProdutos } from '../services/produtoService.js'

export function useProdutos() {
  return useQuery({
    queryKey: ['produtos'],
    queryFn: listarProdutos,
  })
}
