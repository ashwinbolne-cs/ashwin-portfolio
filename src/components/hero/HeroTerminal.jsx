import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import {
  INITIAL_CWD,
  INTRO_SEQUENCE,
  TERMINAL_HOST,
  TERMINAL_USER,
  autocompleteInput,
  executeCommand,
  formatPromptPath,
} from '../../data/terminalFs'

const TYPING_DELAY_MS = 90
const NAV_COMMAND_DELAY_MS = 350
const SHORT_OUTPUT_DELAY_MS = 500
const LONG_OUTPUT_DELAY_MS = 1500

function getPostCommandDelay(command, lines) {
  if (command.startsWith('cd')) {
    return NAV_COMMAND_DELAY_MS
  }
  const textLength = lines.reduce((sum, line) => {
    if (line.type === 'entries') {
      return sum + line.entries.map((entry) => entry.name).join(' ').length
    }
    return sum + (line.text ?? `${line.key ?? ''}${line.value ?? ''}`).length
  }, 0)
  return lines.length > 2 || textLength > 100
    ? LONG_OUTPUT_DELAY_MS
    : SHORT_OUTPUT_DELAY_MS
}

function buildCompletedIntro() {
  let cwd = INITIAL_CWD
  const blocks = []

  INTRO_SEQUENCE.forEach((cmd, index) => {
    const result = executeCommand(cmd, cwd)
    blocks.push({
      id: `intro-${index}`,
      cwd,
      command: cmd,
      lines: result.lines,
    })
    cwd = result.nextCwd
  })

  return { blocks, cwd }
}

function PromptLabel({ cwd }) {
  const path = formatPromptPath(cwd)
  return (
    <span className="shrink-0 font-mono text-[12.5px] leading-[1.6] select-none sm:text-[13px]">
      <span className="font-semibold text-[#34d399]">
        {TERMINAL_USER}@{TERMINAL_HOST}
      </span>
      <span className="text-[#8b949e]">:</span>
      <span className="font-medium text-[#5eead4]">{path}</span>
      <span className="text-[#8b949e]">$</span>
    </span>
  )
}

function OutputLine({ line }) {
  if (line.type === 'entries') {
    return (
      <div className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-[12.5px] leading-[1.6] sm:text-[13px]">
        {line.entries.map((entry) => (
          <span key={entry.name} className="inline-flex items-baseline gap-1.5">
            <span
              className={
                entry.kind === 'dir'
                  ? 'font-medium text-[#5eead4]'
                  : 'text-[#d1d9d6]'
              }
            >
              {entry.name}
            </span>
            {entry.note && (
              <span className="text-[11.5px] text-[#7f8e88]">{entry.note}</span>
            )}
          </span>
        ))}
      </div>
    )
  }

  if (line.type === 'keyvalue') {
    return (
      <p className="font-mono text-[12.5px] leading-[1.6] break-words sm:text-[13px]">
        <span className="font-medium text-[#34d399]">
          {line.key}:
        </span>{' '}
        <span className="text-[#c9d3cf]">{line.value}</span>
      </p>
    )
  }

  const classMap = {
    heading: 'font-semibold text-[#eef3f1]',
    accent: 'font-medium text-[#34d399]',
    dir: 'font-medium text-[#5eead4]',
    file: 'text-[#e2e8e6]',
    error: 'text-[#f87171]',
    muted: 'text-[#7f8e88]',
    plain: 'text-[#c9d3cf]',
  }

  return (
    <p
      className={`font-mono text-[12.5px] leading-[1.6] break-words sm:text-[13px] ${
        classMap[line.type] ?? 'text-[#c9d3cf]'
      }`}
    >
      {line.text}
    </p>
  )
}

/**
 * Safe, simulated Linux terminal inside the Hero section featuring a
 * character-by-character automated introduction and full interactive mode.
 */
export default function HeroTerminal() {
  const prefersReducedMotion = useReducedMotion()
  const [blocks, setBlocks] = useState(() =>
    prefersReducedMotion ? buildCompletedIntro().blocks : [],
  )
  const [cwd, setCwd] = useState(() =>
    prefersReducedMotion ? buildCompletedIntro().cwd : INITIAL_CWD,
  )
  const [typingText, setTypingText] = useState('')
  const [isIntroRunning, setIsIntroRunning] = useState(!prefersReducedMotion)
  const [inputValue, setInputValue] = useState('')
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [suggestions, setSuggestions] = useState([])
  const [isInputFocused, setIsInputFocused] = useState(false)

  const scrollRef = useRef(null)
  const inputRef = useRef(null)
  const introActiveRef = useRef(!prefersReducedMotion)
  const introCompletedRef = useRef(Boolean(prefersReducedMotion))
  const timerRef = useRef(null)
  const nextIdRef = useRef(1)

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const finishIntroImmediately = useCallback(() => {
    clearTimer()
    introActiveRef.current = false
    introCompletedRef.current = true
    const completed = buildCompletedIntro()
    setBlocks(completed.blocks)
    setCwd(completed.cwd)
    setTypingText('')
    setIsIntroRunning(false)
    window.requestAnimationFrame(() => {
      inputRef.current?.focus({ preventScroll: true })
    })
  }, [clearTimer])

  // Run autonomous sequential autoplay once (StrictMode-safe via `cancelled` + `introCompletedRef`)
  useEffect(() => {
    if (prefersReducedMotion || introCompletedRef.current || !introActiveRef.current) {
      return undefined
    }

    let cancelled = false
    let loopCount = 0
    let stepIndex = 0
    let charIndex = 0
    let activeCwd = INITIAL_CWD

    const runStep = () => {
      if (cancelled || !introActiveRef.current) return

      if (stepIndex >= INTRO_SEQUENCE.length) {
        // Clear screen, reset to home directory, and immediately restart sequence
        loopCount += 1
        stepIndex = 0
        charIndex = 0
        activeCwd = INITIAL_CWD
        setBlocks([])
        setCwd(INITIAL_CWD)
        setTypingText('')
        timerRef.current = window.setTimeout(runStep, 0)
        return
      }

      const cmd = INTRO_SEQUENCE[stepIndex]

      if (charIndex < cmd.length) {
        charIndex += 1
        setTypingText(cmd.slice(0, charIndex))
        timerRef.current = window.setTimeout(runStep, TYPING_DELAY_MS)
        return
      }

      // Execute immediately via the virtual command interpreter and show output
      const result = executeCommand(cmd, activeCwd)
      const blockId = `intro-${loopCount}-${stepIndex}`
      const commandCwd = activeCwd

      setBlocks((prev) => [
        ...prev,
        { id: blockId, cwd: commandCwd, command: cmd, lines: result.lines },
      ])
      activeCwd = result.nextCwd
      setCwd(activeCwd)
      setTypingText('')

      stepIndex += 1
      charIndex = 0
      const nextDelay = getPostCommandDelay(cmd, result.lines)
      timerRef.current = window.setTimeout(runStep, nextDelay)
    }

    timerRef.current = window.setTimeout(runStep, 0)

    return () => {
      cancelled = true
      clearTimer()
    }
  }, [clearTimer, prefersReducedMotion])

  // Auto-scroll to latest command/output inside the terminal viewport only
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    el.scrollTop = el.scrollHeight
  }, [blocks, typingText, inputValue, suggestions])

  const interruptIntro = useCallback(() => {
    if (!introActiveRef.current) return
    clearTimer()
    introActiveRef.current = false
    introCompletedRef.current = true
    setTypingText('')
    setIsIntroRunning(false)
  }, [clearTimer])

  const runUserCommand = useCallback(
    (rawCommand) => {
      const trimmed = rawCommand.trim()
      const result = executeCommand(trimmed, cwd)

      if (result.clear) {
        setBlocks([])
        setSuggestions([])
      } else {
        const id = `user-${nextIdRef.current}`
        nextIdRef.current += 1
        setBlocks((prev) => [
          ...prev,
          { id, cwd, command: trimmed, lines: result.lines },
        ])
        setSuggestions([])
      }

      setCwd(result.nextCwd)
      if (trimmed) {
        setHistory((prev) => [...prev, trimmed])
      }
      setHistoryIndex(-1)
      setInputValue('')
    },
    [cwd],
  )

  const handleKeyDown = (event) => {
    if (introActiveRef.current) {
      if (event.key === 'Escape') {
        event.preventDefault()
        finishIntroImmediately()
        return
      }
      // Allow typing to interrupt the intro immediately while keeping the key
      interruptIntro()
    }

    if (event.key === 'Enter') {
      event.preventDefault()
      runUserCommand(inputValue)
      return
    }

    if (event.key === 'l' && event.ctrlKey) {
      event.preventDefault()
      setBlocks([])
      setSuggestions([])
      return
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (history.length === 0) return
      const nextIndex =
        historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1)
      setHistoryIndex(nextIndex)
      setInputValue(history[nextIndex])
      setSuggestions([])
      return
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (historyIndex === -1) return
      if (historyIndex >= history.length - 1) {
        setHistoryIndex(-1)
        setInputValue('')
      } else {
        const nextIndex = historyIndex + 1
        setHistoryIndex(nextIndex)
        setInputValue(history[nextIndex])
      }
      setSuggestions([])
      return
    }

    if (event.key === 'Tab') {
      event.preventDefault()
      const { value, matches } = autocompleteInput(inputValue, cwd)
      if (matches.length === 1) {
        setInputValue(value)
        setSuggestions([])
      } else if (matches.length > 1) {
        setSuggestions(matches)
      }
    }
  }

  const handleBodyClick = () => {
    const selection = window.getSelection?.()
    if (selection && selection.toString().length > 0) return
    if (introActiveRef.current) {
      interruptIntro()
      window.requestAnimationFrame(() => {
        inputRef.current?.focus({ preventScroll: true })
      })
      return
    }
    inputRef.current?.focus({ preventScroll: true })
  }

  return (
    <div
      className="relative mx-auto w-full max-w-[700px]"
      aria-label="Interactive portfolio terminal"
    >
      {/* Realistic Linux terminal window with subtle holographic border */}
      <div className="relative overflow-hidden rounded-lg border border-emerald-400/25 bg-[#0a0f0e] shadow-[0_24px_64px_-16px_rgba(0,0,0,0.85),0_0_28px_-14px_rgba(16,185,129,0.28)] ring-1 ring-inset ring-white/[0.04] transition-[border-color,box-shadow] duration-200 focus-within:border-emerald-400/45 focus-within:shadow-[0_24px_64px_-16px_rgba(0,0,0,0.88),0_0_32px_-12px_rgba(52,211,153,0.32)]">
        {/* Standard Linux terminal title bar */}
        <div className="relative flex h-9 items-center justify-between gap-3 border-b border-white/[0.07] bg-[#141a18] px-3.5 select-none">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[#ff5f56]/90 ring-1 ring-inset ring-black/20" />
            <span className="h-3 w-3 rounded-full bg-[#ffbd2e]/90 ring-1 ring-inset ring-black/20" />
            <span className="h-3 w-3 rounded-full bg-[#27c93f]/90 ring-1 ring-inset ring-black/20" />
          </div>

          <p className="truncate font-mono text-[12px] font-medium text-[#b5c2bd]">
            {TERMINAL_USER}@{TERMINAL_HOST}: {formatPromptPath(cwd)}
          </p>

          <div className="flex w-12 justify-end">
            {isIntroRunning ? (
              <button
                type="button"
                onClick={finishIntroImmediately}
                className="rounded border border-white/[0.12] bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10.5px] font-medium text-[#9fb0aa] transition-colors duration-150 hover:border-emerald-400/45 hover:text-[#34d399]"
              >
                Skip
              </button>
            ) : (
              <span className="font-mono text-[11px] text-[#6d7e77]">
                bash
              </span>
            )}
          </div>
        </div>

        {/* Terminal viewport */}
        <div
          ref={scrollRef}
          onClick={handleBodyClick}
          role="region"
          aria-label="Terminal output"
          className="terminal-scroll relative h-[340px] cursor-text space-y-2.5 overflow-y-auto px-4 py-3.5 text-left sm:h-[385px] sm:px-5 sm:py-4 lg:h-[420px]"
        >
          <div role="log" aria-live="polite" className="space-y-2.5">
            {blocks.map((block) => (
              <div key={block.id} className="space-y-1">
                <div className="flex items-baseline gap-2">
                  <PromptLabel cwd={block.cwd} />
                  <span className="font-mono text-[12.5px] leading-[1.6] font-normal break-all text-[#eef3f1] sm:text-[13px]">
                    {block.command}
                  </span>
                </div>
                {block.lines.length > 0 && (
                  <div className="space-y-0.5">
                    {block.lines.map((line, idx) => (
                      <OutputLine key={idx} line={line} />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Active typing or interactive prompt line */}
          {isIntroRunning ? (
            <div className="flex items-baseline gap-2">
              <PromptLabel cwd={cwd} />
              <span className="font-mono text-[12.5px] leading-[1.6] font-normal text-[#eef3f1] sm:text-[13px]">
                {typingText}
                <span
                  aria-hidden="true"
                  className="terminal-cursor ml-[1px] inline-block h-[1.1em] w-[0.55em] align-[-0.18em] bg-[#34d399]"
                />
              </span>
            </div>
          ) : (
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <PromptLabel cwd={cwd} />
                <div className="relative flex min-w-0 flex-1 items-center">
                  {!isInputFocused && !inputValue && (
                    <span
                      aria-hidden="true"
                      className="terminal-cursor pointer-events-none mr-1.5 inline-block h-[1.1em] w-[0.55em] shrink-0 bg-[#34d399]"
                    />
                  )}
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onFocus={() => setIsInputFocused(true)}
                    onBlur={() => setIsInputFocused(false)}
                    onChange={(event) => {
                      if (introActiveRef.current) interruptIntro()
                      setInputValue(event.target.value)
                      setSuggestions([])
                    }}
                    onKeyDown={handleKeyDown}
                    autoCapitalize="none"
                    autoComplete="off"
                    autoCorrect="off"
                    spellCheck={false}
                    aria-label="Terminal command input"
                    placeholder="type 'help' to explore"
                    className="w-full min-w-0 bg-transparent font-mono text-[12.5px] leading-[1.6] text-[#eef3f1] caret-[#34d399] placeholder:text-[#6d7e77]/80 focus:outline-none sm:text-[13px]"
                  />
                </div>
              </div>

              {suggestions.length > 1 && (
                <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[12px] text-[#5eead4]">
                  {suggestions.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
