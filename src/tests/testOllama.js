import { callOllama } from './ai.js'

const res = await callOllama('Say hello')
console.log(res)