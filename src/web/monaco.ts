/// <reference types="vite/client" />
// Bundles the editor with the site. The desktop app still loads it from a CDN.
import { loader } from '@monaco-editor/react'
import * as monaco from 'monaco-editor/esm/vs/editor/editor.api'
import 'monaco-editor/esm/vs/editor/edcore.main'
import 'monaco-editor/esm/vs/basic-languages/go/go.contribution'
import EditorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker'

window.MonacoEnvironment = { getWorker: () => new EditorWorker() }
loader.config({ monaco })

// The editor measures characters once; measure again when the web font arrives.
document.fonts.addEventListener('loadingdone', () => monaco.editor.remeasureFonts())
