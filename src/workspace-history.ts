type History = { back: string[]; current: string; forward: string[] }
type Action = { visit: string } | { remove: string } | 'back' | 'forward'
export function workspaceHistory(view: string): History {
  return { back: [], current: view, forward: [] }
}
export function navigateHistory(state: History, action: Action): History {
  if (action === 'back')
    return state.back.length
      ? {
          back: state.back.slice(0, -1),
          current: state.back.at(-1)!,
          forward: [state.current, ...state.forward],
        }
      : state
  if (action === 'forward')
    return state.forward.length
      ? { back: [...state.back, state.current], current: state.forward[0], forward: state.forward.slice(1) }
      : state
  if ('remove' in action)
    return {
      back: state.back.filter((view) => view !== action.remove),
      current: state.current === action.remove ? 'All signals' : state.current,
      forward: state.forward.filter((view) => view !== action.remove),
    }
  if (action.visit === state.current) return state
  return { back: [...state.back, state.current].slice(-50), current: action.visit, forward: [] }
}
