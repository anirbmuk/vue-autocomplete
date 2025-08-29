import {
  ref,
  watch,
} from 'vue'
import { debounce } from 'radash'

const searchTerm = ref<string>('')
const BASE_URL = 'https://jsonplaceholder.typicode.com/todos'

export const useSearch = () => {

  let controller: AbortController | null = null

  const data = ref(null)
  const status = ref<'idle' | 'loading' | 'error' | 'success'>('idle')

  const fetchTodo = async (todoId: string) => {
    status.value = 'loading'
    controller = new AbortController()
    const { signal } = controller
    try {
      const response = await fetch(`${BASE_URL}/${todoId}`, { signal })
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      const todo = await response.json()
      data.value = todo
      status.value = 'success'
    } catch {
      data.value = null
      status.value = 'error'
    }
  }

  watch(searchTerm, debounce({ delay: 300 }, (newTerm, oldTerm, onCleanup) => {
    if (newTerm === '' || newTerm === undefined || newTerm === null) {
      data.value = null
      status.value = 'idle'
    } else if (newTerm !== oldTerm) {
      fetchTodo(newTerm)
    }

    onCleanup(() => controller?.abort())
  }))

  return {
    searchTerm,
    data,
    status,
  }
}
