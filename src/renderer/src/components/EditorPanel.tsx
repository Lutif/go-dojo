import React, { useRef, useEffect, useState } from 'react'
import Editor, { OnMount } from '@monaco-editor/react'

interface Props {
  code: string
  onChange: (code: string) => void
  editorRef: React.MutableRefObject<any>
}

function currentTheme(): 'go-dojo' | 'go-dojo-paper' {
  return document.body.classList.contains('theme-paper') ? 'go-dojo-paper' : 'go-dojo'
}
function currentFont(): string {
  return document.body.classList.contains('font-dyslexic')
    ? "'Lexend', 'Atkinson Hyperlegible', 'JetBrains Mono', monospace"
    : "'JetBrains Mono', 'Fira Code', monospace"
}

export default function EditorPanel({ code, onChange, editorRef }: Props) {
  const monacoRef = useRef<any>(null)
  const [themeName, setThemeName] = useState(currentTheme())
  const [fontFamily, setFontFamily] = useState(currentFont())
  const [editorFocused, setEditorFocused] = useState(false)
  const lineCount = code.split('\n').length

  useEffect(() => {
    if (typeof window !== 'undefined') {
      (window as any).MonacoEnvironment = {
        getWorkerUrl: function(moduleId: string, label: string) {
          return 'data:text/javascript;charset=utf-8,' + encodeURIComponent('self.MonacoEnvironment={};')
        }
      }
    }
  }, [])

  useEffect(() => {
    const obs = new MutationObserver(() => {
      setThemeName(currentTheme())
      setFontFamily(currentFont())
    })
    obs.observe(document.body, { attributes: true, attributeFilter: ['class'] })
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const m = monacoRef.current
    if (m) m.editor.setTheme(themeName)
  }, [themeName])

  const handleMount: OnMount = (editor, monaco) => {
    editorRef.current = editor
    monacoRef.current = monaco

    editor.onDidFocusEditorText(() => setEditorFocused(true))
    editor.onDidBlurEditorText(() => setEditorFocused(false))

    monaco.editor.defineTheme('go-dojo', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '4a6070', fontStyle: 'italic' },
        { token: 'keyword', foreground: '00ADD8', fontStyle: 'bold' },
        { token: 'string', foreground: 'CE9178' },
        { token: 'number', foreground: 'B5CEA8' },
        { token: 'type', foreground: '5DC9E2' },
        { token: 'function', foreground: 'DCDCAA' },
        { token: 'variable', foreground: '9CDCFE' },
        { token: 'operator', foreground: 'D4D4D4' },
      ],
      colors: {
        'editor.background': '#080c14',
        'editor.foreground': '#e8e4dc',
        'editor.lineHighlightBackground': '#0e1524',
        'editor.selectionBackground': '#1a3050',
        'editorLineNumber.foreground': '#2a3a50',
        'editorLineNumber.activeForeground': '#5DC9E2',
        'editor.inactiveSelectionBackground': '#0e1524',
        'editorIndentGuide.background': '#141e30',
        'editorCursor.foreground': '#00ADD8',
        'editorWhitespace.foreground': '#141e30',
      }
    })

    monaco.editor.defineTheme('go-dojo-paper', {
      base: 'vs',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '7a6f52', fontStyle: 'italic' },
        { token: 'keyword', foreground: '0c5a7a', fontStyle: 'bold' },
        { token: 'string',  foreground: 'a0502d' },
        { token: 'number',  foreground: '5a6f2d' },
        { token: 'type',    foreground: '175a7a' },
        { token: 'function',foreground: '7a5a1a' },
        { token: 'variable',foreground: '2e3a50' },
        { token: 'operator',foreground: '3a2e1a' },
      ],
      colors: {
        'editor.background': '#f9f4e7',
        'editor.foreground': '#2e281c',
        'editor.lineHighlightBackground': '#ede3c6',
        'editor.selectionBackground': '#d8c89a',
        'editorLineNumber.foreground': '#b4a47a',
        'editorLineNumber.activeForeground': '#0c5a7a',
        'editor.inactiveSelectionBackground': '#ede3c6',
        'editorIndentGuide.background': '#d8c89a',
        'editorCursor.foreground': '#0c5a7a',
        'editorWhitespace.foreground': '#d8c89a',
      }
    })
    monaco.editor.setTheme(themeName)

    setTimeout(() => {
      editor.focus()
      editor.layout()
    }, 100)
  }

  return (
    <div className="h-full w-full flex flex-col bg-go-darker">
      <div className="h-9 flex items-center px-4 bg-go-surface/30 border-b border-go-border/60 text-xs shrink-0">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-go-blue/80 animate-breathe" />
          <span className="font-mono text-go-text/80 tracking-wide">exercise.go</span>
        </div>
        <div className="ml-auto flex items-center gap-3 text-go-muted/40">
          <span className="tabular-nums">{lineCount} lines</span>
          <span className="topbar-divider" />
          <span>
            <kbd>Cmd+Enter</kbd> run
          </span>
          <span>
            <kbd>Cmd+R</kbd> reset
          </span>
        </div>
      </div>
      <div className={`flex-1 min-h-0 transition-all duration-300 ${editorFocused ? 'editor-focused' : ''}`}
        style={editorFocused ? { boxShadow: 'inset 0 0 24px rgba(0, 173, 216, 0.04)' } : {}}
      >
        <Editor
          height="100%"
          width="100%"
          language="go"
          value={code}
          onChange={(val) => onChange(val || '')}
          onMount={handleMount}
          options={{
            fontSize: 14,
            fontFamily: fontFamily,
            fontLigatures: true,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            lineNumbers: 'on',
            renderLineHighlight: 'line',
            cursorBlinking: 'smooth',
            cursorSmoothCaretAnimation: 'on',
            smoothScrolling: true,
            padding: { top: 16, bottom: 16 },
            wordWrap: 'on',
            tabSize: 4,
            insertSpaces: false,
            bracketPairColorization: { enabled: true },
            guides: { bracketPairs: true, indentation: true },
            automaticLayout: true,
            suggest: { showKeywords: true },
            glyphMargin: false,
            domReadOnly: false,
            readOnly: false,
          }}
          theme={themeName}
          loading={
            <div className="h-full flex items-center justify-center">
              <div className="flex items-center gap-2 text-go-muted/50 text-xs">
                <div className="w-3 h-3 border-[1.5px] border-go-blue/50 border-t-transparent rounded-full animate-spin" />
                Loading editor...
              </div>
            </div>
          }
        />
      </div>
    </div>
  )
}
