import { reactive } from 'vue'

export const toast = reactive({ text: '', type: 'ok', show: false })
let timer = null

export function showToast(text, type = 'ok') {
  toast.text = text
  toast.type = type
  toast.show = true
  clearTimeout(timer)
  timer = setTimeout(() => (toast.show = false), 2400)
}
