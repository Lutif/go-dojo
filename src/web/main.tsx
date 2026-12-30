import './monaco'
import { createWebApi } from './api'

// The app reads window.api as soon as it renders, so install it first.
window.api = createWebApi()
void import('../renderer/src/main')
