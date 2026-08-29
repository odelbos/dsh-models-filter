/**
 * dsh-models-filter — client half, FACTORY BODY (TypeScript source).
 *
 * This file is the single arrow-function expression that scripts/build.mjs
 * transpiles (types erased, formatting preserved) and wraps into the shippable
 * lazy-CJS bundle:
 *
 *     window.__ModuleLoader__.load({ id: "dsh-models-filter", factory: <this file's expression> })
 *
 * The bundle only REGISTERS its factory; every side effect below runs at
 * materialization (first import by the vendored client Loader), which is why
 * CSS injection and all DOM access live inside `apply` or behind guards.
 * `require("react")` resolves through the shell's seeded static module table,
 * so no `dsh.client.external` edges are needed.
 *
 * Adds a filter input at the top of the SECOND pane of the composer model menu
 * (the model list). The root Model/Effort pane stays exactly as shipped, and
 * the menu is NOT redesigned: it renders the shipped DOM structure and reuses
 * the shipped stylesheet's own content-hash class names (`_7KE1Ra_*`, extracted
 * from this deployment's dsh-client-ui-model-selection build and kept alongside
 * this file as shipped.css). The only new stylesheet rules are the `dshmf-*`
 * classes for the added row and its highlight state, written from the same
 * design tokens and idioms (radii, paddings, focus ring, caption tones, hover
 * fill).
 *
 * TypeScript notes: the type declarations below this block are erased by the
 * build, so the emitted lib/client.js is exactly this file's runtime code.
 * They are deliberately MINIMAL and structural — the real React/Cordis types
 * are not importable here (the factory resolves React at runtime through the
 * Loader's `require`, and the context arrives as an untyped Cordis service
 * bag). Run `pnpm typecheck` to validate them; never import runtime values
 * from this block.
 *
 * Features:
 * - Case-insensitive filter over model name, id, description, provider name/id;
 *   emptied groups drop out; clearing restores the full list in place.
 * - Combobox keyboard navigation: ArrowUp/ArrowDown move a highlight while
 *   focus stays in the filter input (the highlight rides aria-activedescendant);
 *   Enter selects the highlighted row; Escape cascades clear → back → close.
 * - Two-tier emphasis: the pre-selected row carries a stronger layered fill
 *   (neutral overlay under the theme hover tint), while mouse hover keeps the
 *   plain, lighter shipped hover fill and never moves the pre-selection.
 * - Deterministic scrolling: the list moves by computed pixel deltas so the
 *   pre-selected row always shows fully below its sticky group title —
 *   snapping to top when wrapping to the first row, revealing minimally
 *   otherwise, and leaving already-visible rows untouched.
 *
 * Row clicks submit each row's ready-made selection object straight to the
 * injected `select` verb, exactly like the shipped component. Data rides the
 * shipped shared per-session ModelDirectory (`ctx.modelDirectories`), so
 * `/model`, the composer seat, selection state, and the composer's
 * model-unavailable block behave exactly as before.
 *
 * The seat is taken over by SHADOWING, not replacement: `conversation.input.model`
 * is a single slot admitting one registration per priority, and the shipped
 * ui-model-selection seat holds priority 0 — so this bundle registers at
 * priority -1 (lower renders; see the mount comment at the bottom). Disposal
 * hands the seat back to the shipped registration automatically.
 */

/* ------------------------------------------------------------------ *
 * Type-only declarations — erased wholesale by scripts/build.mjs.    *
 * ------------------------------------------------------------------ */

/** What the vendored client Loader hands the factory. */
type ClientRequire = (id: string) => unknown

/** Minimal React surface — the subset this file uses, nothing more. */
interface ReactElement {
  type: unknown
  props: unknown
  key: unknown
}
type ReactNode = ReactElement | string | number | boolean | null | undefined | readonly ReactNode[]
type ElementType = string | symbol | ComponentFunction
interface ComponentFunction {
  (props: any): ReactNode
}
interface PropsObject {
  [key: string]: unknown
}
interface ReactModule {
  readonly Fragment: symbol
  createElement(type: ElementType, props: PropsObject | null, ...children: ReactNode[]): ReactElement
  useCallback<T extends (...args: any[]) => any>(fn: T, deps: readonly unknown[]): T
  useSyncExternalStore<S>(subscribe: (onStoreChange: () => void) => () => void, getSnapshot: () => S): S
  useState<S>(initial: S | (() => S)): [S, (value: S | ((prev: S) => S)) => void]
  useRef<T>(initial: T): { current: T }
  useId(): string
  useMemo<T>(factory: () => T, deps: readonly unknown[]): T
  useEffect(fn: () => void | (() => void), deps?: readonly unknown[]): void
}

/** Locale `t()` functions (`ctx.locale.bind(ns)`). */
type Translate = (key: string, params?: Record<string, unknown>) => string

/** Snapshot shape of the shipped per-session ModelDirectory store. */
interface EffortInfo {
  id: string
  name: string
  description?: string
}
interface ReasoningInfo {
  defaultEffort?: string
  efforts: EffortInfo[]
}
interface ModelInfo {
  id: string
  name: string
  description?: string
  reasoning?: ReasoningInfo
}
interface ModelGroup {
  id: string
  name?: string
  models: ModelInfo[]
}
interface ModelSelection {
  provider: string
  model: string
  reasoningEffort?: string
}
interface GroupFailure {
  id: string
  name: string
  message: string
}
type MenuStatus = 'idle' | 'loading' | 'ready' | 'selecting' | (string & {})
interface MenuState {
  current: ModelSelection | null
  routable: unknown
  groups: ModelGroup[]
  failures: GroupFailure[]
  status: MenuStatus
  error: string | null
}
interface ModelDirectory {
  subscribe(fn: () => void): () => void
  getSnapshot(): MenuState
}
interface DirectoryHandle {
  store: ModelDirectory | undefined
  load(): Promise<unknown>
  select(selection: ModelSelection): Promise<unknown>
}

/** Cordis services the client half consumes (structural subset). */
interface ModelDirectoriesService {
  directoryFor(sessionId: string): DirectoryHandle
}
interface SessionsService {
  subagentAddress(sessionId: string): string | undefined
}
interface LocaleService {
  register(namespace: string, dictionaries: Record<string, Record<string, string>>): () => void
  bind(namespace: string): Translate
}
interface SeatInjectProps {
  available: boolean
  directory: ModelDirectory | undefined
  load: () => void
  select: (selection: ModelSelection) => Promise<boolean>
}
interface SeatProps extends SeatInjectProps {
  locked: boolean
  t: Translate
}
type SeatComponent = (props: SeatProps) => ReactElement | null
interface SlotRegistration {
  name: string
  priority: number
  locale?: string
  inject: (sessionId: string) => SeatInjectProps
}
interface SlotsService {
  inject(name: string, setup: () => unknown): unknown
  register(options: SlotRegistration, component: SeatComponent): unknown
}
interface PluginContext {
  effect(setup: () => void | (() => void), label?: string): void
  slots: SlotsService
  modelDirectories: ModelDirectoriesService
  sessions: SessionsService
  locale: LocaleService
}

/** Derived view shapes. */
interface Choice {
  group: ModelGroup
  model: ModelInfo
  selection: ModelSelection
}
interface VisibleRow {
  model: ModelInfo
  selection: ModelSelection
}
interface VisibleGroup {
  group: ModelGroup
  rows: VisibleRow[]
  startIndex: number
}
interface EffortChoice {
  key: string
  effort: string | undefined
  label: string
  description?: string
}
type Pane = 'root' | 'model' | 'effort'
type LastAction = 'load' | 'select'

/* ------------------------------------------------------------------ */

export default (require: ClientRequire) => {
  const React = require('react') as ReactModule

  var module = { exports: {} as Record<string, unknown> }
  var exports = module.exports
  Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })

  const inject = ['slots', 'modelDirectories', 'sessions', 'locale']

  function apply(ctx: PluginContext) {
    const h = React.createElement

    const NS_MODEL = 'model' // shipped dictionary (all menu strings)
    const NS_FILTER = 'models-filter' // this Package's strings (the added row only)

    const FILTER_DICTS = {
      zh: {
        'filter.placeholder': '筛选模型…',
        'filter.aria': '按名称或提供方筛选模型',
        'filter.clear': '清除筛选',
        'filter.noMatches': '没有匹配“{query}”的模型'
      },
      en: {
        'filter.placeholder': 'Filter models…',
        'filter.aria': 'Filter models by name or provider',
        'filter.clear': 'Clear filter',
        'filter.noMatches': 'No models match “{query}”'
      }
    }

    /**
     * Styles for the ADDED ROW ONLY. Every other class comes from the shipped
     * stylesheet (see shipped.css). Tokens and idioms mirror the product CSS:
     * 10px control radii, caption-tone placeholder, subtle borders, hover fill,
     * and the trigger's 2px focus ring.
     */
    const FILTER_CSS = [
      '.dshmf-filter{position:relative;display:flex;align-items:center;margin:0 0 4px;flex:none}',
      '.dshmf-filterInput{box-sizing:border-box;width:100%;height:32px;padding:0 28px 0 30px;color:inherit;font:inherit;font-size:13px;line-height:20px;background:0 0;border:1px solid var(--dsw-alias-border-l1,#8888);border-radius:10px;outline:none}',
      '.dshmf-filterInput::placeholder{color:var(--dsw-alias-label-tertiary)}',
      '.dshmf-filterInput:hover{border-color:var(--dsw-alias-border-l2,#888f)}',
      '.dshmf-filterInput:focus-visible{border-color:var(--dsw-alias-border-l2,#888f);box-shadow:0 0 0 2px var(--dsw-alias-border-l3,#8884)}',
      '.dshmf-filterIcon{position:absolute;left:9px;top:50%;transform:translateY(-50%);display:flex;color:var(--dsw-alias-label-tertiary);pointer-events:none}',
      '.dshmf-filterClear{position:absolute;right:5px;top:50%;transform:translateY(-50%);width:22px;height:22px;display:flex;align-items:center;justify-content:center;padding:0;border:none;border-radius:6px;background:0 0;color:var(--dsw-alias-label-tertiary);cursor:pointer}',
      '.dshmf-filterClear:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}',
      '._7KE1Ra_option.dshmf-active{background-color:rgba(127,127,127,.18);background-image:linear-gradient(var(--dsw-alias-interactive-bg-hover,transparent),var(--dsw-alias-interactive-bg-hover,transparent))}',
      'button._7KE1Ra_option.dshmf-active:hover{background-color:rgba(127,127,127,.18);background-image:linear-gradient(var(--dsw-alias-interactive-bg-hover,transparent),var(--dsw-alias-interactive-bg-hover,transparent))}'
    ].join('\n')

    /* Product idiom: one deduped `<style data-plugin-css>` tag per bundle, owned
     * by this fiber (removed on stop/update/undefine). */
    const STYLE_TAG_ID = 'dsh-models-filter/filter-row.css'
    ctx.effect(() => {
      if (typeof document === 'undefined' || typeof document.querySelector !== 'function') return () => {}
      if (document.querySelector('style[data-plugin-css=' + JSON.stringify(STYLE_TAG_ID) + ']') !== null) return () => {}
      const tag = document.createElement('style')
      tag.dataset.plugin = 'dsh-models-filter'
      tag.dataset.pluginCss = STYLE_TAG_ID
      tag.textContent = FILTER_CSS
      document.head.appendChild(tag)
      return () => {
        tag.remove()
      }
    }, 'models-filter: filter-row styles')

    /** Shipped content-hash classes (from shipped.css) — the menu renders with them verbatim. */
    const C = {
      root: '_7KE1Ra_root',
      trigger: '_7KE1Ra_trigger',
      triggerLabel: '_7KE1Ra_triggerLabel',
      triggerEffort: '_7KE1Ra_triggerEffort',
      chevron: '_7KE1Ra_chevron',
      chevronOpen: '_7KE1Ra_chevronOpen',
      menu: '_7KE1Ra_menu',
      cell: '_7KE1Ra_cell',
      cellLabel: '_7KE1Ra_cellLabel',
      cellValue: '_7KE1Ra_cellValue',
      cellChevron: '_7KE1Ra_cellChevron',
      status: '_7KE1Ra_status',
      empty: '_7KE1Ra_empty',
      error: '_7KE1Ra_error',
      warning: '_7KE1Ra_warning',
      retry: '_7KE1Ra_retry',
      groups: '_7KE1Ra_groups',
      group: '_7KE1Ra_group',
      groupTitle: '_7KE1Ra_groupTitle',
      option: '_7KE1Ra_option',
      selected: '_7KE1Ra_selected',
      optionCopy: '_7KE1Ra_optionCopy',
      modelName: '_7KE1Ra_modelName',
      description: '_7KE1Ra_description',
      check: '_7KE1Ra_check'
    }

    /* Inline stroke icons matching the primitives' visual weight (currentColor). */
    function svgIcon(size: number, className: string | undefined, children: ReactNode[]): ReactElement {
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 2,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          className,
          'aria-hidden': true
        },
        children
      )
    }
    const IconChevronDown = ({ className }: { className?: string }) =>
      svgIcon(14, className, [h('polyline', { points: '6 9 12 15 18 9' })])
    const IconChevronRight = ({ className }: { className?: string }) =>
      svgIcon(14, className, [h('polyline', { points: '9 6 15 12 9 18' })])
    const IconCheck = () => svgIcon(16, undefined, [h('polyline', { points: '20 6 9 17 4 12' })])
    const IconSearch = ({ className }: { className?: string }) =>
      svgIcon(13, className, [
        h('circle', { cx: 11, cy: 11, r: 7 }),
        h('line', { x1: 21, y1: 21, x2: 16.2, y2: 16.2 })
      ])
    const IconX = () => svgIcon(12, undefined, [
      h('line', { x1: 18, y1: 6, x2: 6, y2: 18 }),
      h('line', { x1: 6, y1: 6, x2: 18, y2: 18 })
    ])

    const EMPTY_STATE: MenuState = { current: null, routable: null, groups: [], failures: [], status: 'idle', error: null }

    const defer = (fn: () => void) => {
      if (typeof queueMicrotask === 'function') queueMicrotask(fn)
      else Promise.resolve().then(fn)
    }

    function makeSeatComponent(tf: Translate): SeatComponent {
      return function FilterableModelSelect(props: SeatProps) {
        const { locked, available, directory, load, select, t } = props

        const subscribe = React.useCallback(
          (fn: () => void) => (directory ? directory.subscribe(fn) : () => {}),
          [directory]
        )
        const getSnapshot = React.useCallback(
          () => (directory ? directory.getSnapshot() : EMPTY_STATE),
          [directory]
        )
        const state = React.useSyncExternalStore(subscribe, getSnapshot)

        const [open, setOpen] = React.useState(false)
        const [pane, setPane] = React.useState<Pane>('root')
        const [query, setQuery] = React.useState('')
        const [activeIndex, setActiveIndex] = React.useState(0)
        const lastActionRef = React.useRef<LastAction>('load')
        const rootRef = React.useRef<HTMLDivElement | null>(null)
        const triggerRef = React.useRef<HTMLButtonElement | null>(null)
        const inputRef = React.useRef<HTMLInputElement | null>(null)
        const itemRefs = React.useRef<(HTMLButtonElement | null)[]>([])
        const id = React.useId()

        /* Identical choice flattening to the shipped component. */
        const choices = React.useMemo(
          () =>
            state.groups.flatMap((group) =>
              group.models.map((model) => ({
                group,
                model,
                selection: {
                  provider: group.id,
                  model: model.id,
                  ...(model.reasoning && model.reasoning.defaultEffort !== undefined
                    ? { reasoningEffort: model.reasoning.defaultEffort }
                    : {})
                }
              }))
            ),
          [state.groups]
        )
        const currentIndex =
          state.current === null
            ? -1
            : choices.findIndex(
                (c) => c.selection.provider === state.current!.provider && c.selection.model === state.current!.model
              )
        const currentChoice = currentIndex >= 0 ? choices[currentIndex] : undefined
        const reasoning = currentChoice ? currentChoice.model.reasoning : undefined
        const effectiveEffort =
          state.current && state.current.reasoningEffort !== undefined
            ? state.current.reasoningEffort
            : reasoning
            ? reasoning.defaultEffort
            : undefined
        const effortLabel =
          reasoning === undefined
            ? undefined
            : effectiveEffort === undefined
            ? t('effort.providerDefault')
            : (() => {
                const level = reasoning.efforts.find((e) => e.id === effectiveEffort)
                return level ? level.name : effectiveEffort
              })()
        const effortChoices = React.useMemo<EffortChoice[]>(() => {
          if (reasoning === undefined) return []
          const head: EffortChoice[] =
            reasoning.defaultEffort === undefined
              ? [{ key: 'provider-default', effort: undefined, label: t('effort.providerDefault') }]
              : []
          return head.concat(
            reasoning.efforts.map((effort) => ({
              key: 'effort:' + effort.id,
              effort: effort.id,
              label: effort.name,
              ...(effort.description !== undefined ? { description: effort.description } : {})
            }))
          )
        }, [reasoning, t])

        /**
         * The one addition: case-insensitive substring filter over name/id/
         * description/provider. Rows carry their ready-made selection object so
         * a click submits exactly what the shipped component would submit.
         */
        const needle = query.trim().toLowerCase()
        const visibleChoices = React.useMemo(() => {
          if (needle === '') {
            return choices.map((c) => ({ group: c.group, model: c.model, selection: c.selection }))
          }
          const out: Choice[] = []
          for (const c of choices) {
            const group = c.group
            const groupHit =
              String(group.name || '').toLowerCase().includes(needle) ||
              String(group.id || '').toLowerCase().includes(needle)
            if (
              groupHit ||
              String(c.model.name || '').toLowerCase().includes(needle) ||
              String(c.model.id || '').toLowerCase().includes(needle) ||
              String(c.model.description || '').toLowerCase().includes(needle)
            ) {
              out.push({ group, model: c.model, selection: c.selection })
            }
          }
          return out
        }, [choices, needle])
        const visibleGroups = React.useMemo(() => {
          const byGroup = new Map<string, VisibleGroup>()
          for (const c of visibleChoices) {
            let entry = byGroup.get(c.group.id)
            if (entry === undefined) {
              entry = { group: c.group, rows: [], startIndex: 0 }
              byGroup.set(c.group.id, entry)
            }
            entry.rows.push({ model: c.model, selection: c.selection })
          }
          let running = 0
          for (const entry of byGroup.values()) {
            entry.startIndex = running
            running += entry.rows.length
          }
          return [...byGroup.values()]
        }, [visibleChoices])
        /* Keyboard highlight (combobox pattern): the input keeps focus and the
         * active row rides aria-activedescendant. Wrapped, bounds-safe. */
        const activeCount = visibleChoices.length
        const safeActive = activeCount === 0 ? 0 : ((activeIndex % activeCount) + activeCount) % activeCount

        const busy = state.status === 'selecting'
        const reload = () => {
          lastActionRef.current = 'load'
          load()
        }

        React.useEffect(() => {
          if (available) {
            lastActionRef.current = 'load'
            load()
          }
        }, [available, load])

        /* The filter takes focus whenever the model-list pane is showing; the
         * highlight restarts at the first row. */
        React.useEffect(() => {
          if (open && pane === 'model') {
            setActiveIndex(0)
            const node = inputRef.current
            if (node && typeof node.focus === 'function') node.focus()
          }
        }, [open, pane])

        /* Keep the highlighted row visible while navigating — deterministically,
         * without scrollIntoView (its "nearest" mode treats a row peeking out
         * from UNDER the sticky group title as already visible, because the
         * overlay does not shrink the container's clip box, so it refuses to
         * scroll; and it may also tug unrelated ancestor scrollers).
         *
         * Manual algorithm, run after layout:
         * - Position 0: snap to top (ArrowDown wrap from last).
         * - Otherwise measure the row against the container rect:
         *     · if the row's top sits closer than the sticky title height
         *       (hidden, clipped, or half-covered) → scroll up so the row
         *       rests exactly one title-height below the container top;
         *     · else if the row's bottom overflows the container → minimal
         *       downward scroll to reveal it;
         *     · else leave the scroll untouched (no jitter). */
        React.useEffect(() => {
          if (!open || pane !== 'model' || activeCount === 0) return
          const list =
            typeof document !== 'undefined' && document.getElementById
              ? document.getElementById(id + '-listbox')
              : null
          const node =
            typeof document !== 'undefined' && document.getElementById
              ? document.getElementById(id + '-opt-' + safeActive)
              : null
          if (!node) return
          if (safeActive === 0) {
            if (list) list.scrollTop = 0
            return
          }
          if (
            !list ||
            typeof list.getBoundingClientRect !== 'function' ||
            typeof node.getBoundingClientRect !== 'function'
          )
            return
          let entry: VisibleGroup | null = null
          for (const g of visibleGroups) {
            if (safeActive >= g.startIndex && safeActive < g.startIndex + g.rows.length) {
              entry = g
              break
            }
          }
          const titleEl =
            entry && typeof document.getElementById === 'function'
              ? document.getElementById(id + '-' + String(entry.group.id))
              : null
          const titleH = titleEl ? titleEl.offsetHeight : 0
          const lr = list.getBoundingClientRect()
          const nr = node.getBoundingClientRect()
          const topGap = nr.top - lr.top
          if (topGap < titleH) {
            list.scrollTop -= titleH - topGap
          } else if (nr.bottom > lr.bottom) {
            list.scrollTop += nr.bottom - lr.bottom
          }
        }, [safeActive, activeCount, open, pane, id, visibleGroups])

        React.useEffect(() => {
          if (!open || typeof document === 'undefined') return
          const closeOutside = (event: { target: EventTarget | null }) => {
            const root = rootRef.current
            if (root && typeof root.contains === 'function' && !root.contains(event.target as Node)) setOpen(false)
          }
          document.addEventListener('mousedown', closeOutside)
          return () => {
            document.removeEventListener('mousedown', closeOutside)
          }
        }, [open])

        if (!available) return null

        const show = () => {
          setPane('root')
          setQuery('')
          setActiveIndex(0)
          setOpen(true)
          reload()
        }
        const close = (restoreFocus?: boolean) => {
          setOpen(false)
          setPane('root')
          setQuery('')
          if (restoreFocus) {
            defer(() => {
              const node = triggerRef.current
              if (node && typeof node.focus === 'function') node.focus()
            })
          }
        }

        const moveFocus = (offset: number) => {
          const items = itemRefs.current.filter((item) => item !== null)
          if (items.length === 0) return
          let active = -1
          if (typeof document !== 'undefined') active = items.findIndex((item) => item === document.activeElement)
          const next = items[(Math.max(active, 0) + offset + items.length) % items.length]
          if (next && typeof next.focus === 'function') next.focus()
        }

        const onRootKeyDown = (event: { key: string; preventDefault(): void; target: EventTarget | null }) => {
          if (event.key === 'Escape' && open) {
            event.preventDefault()
            if (pane === 'model' && query !== '') {
              setQuery('')
              return
            }
            if (pane !== 'root') {
              setPane('root')
              return
            }
            close(true)
            return
          }
          if (!open) return
          if (event.target === inputRef.current) return /* the filter owns its keys */
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            moveFocus(event.key === 'ArrowDown' ? 1 : -1)
          }
        }
        const onFilterKeyDown = (event: { key: string; preventDefault(): void }) => {
          if (event.key === 'ArrowDown') {
            event.preventDefault() /* focus stays in the filter */
            if (activeCount > 0) setActiveIndex((safeActive + 1) % activeCount)
            return
          }
          if (event.key === 'ArrowUp') {
            event.preventDefault()
            if (activeCount > 0) setActiveIndex((safeActive - 1 + activeCount) % activeCount)
            return
          }
          if (event.key === 'Enter') {
            event.preventDefault()
            const pick = visibleChoices[safeActive]
            if (pick) choose(pick.selection)
          }
        }

        const settleSelection = (accepted: boolean) => {
          if (accepted) close(true)
          /* Rejections leave the menu open; the shipped toast surface is not reused. */
        }

        /* Selection submission — identical to the shipped component: the row's
         * ready-made selection object goes straight to the shared verb. */
        const choose = (selection: ModelSelection) => {
          if (
            state.current &&
            state.current.provider === selection.provider &&
            state.current.model === selection.model
          ) {
            close(true)
            return
          }
          lastActionRef.current = 'select'
          select(selection).then(settleSelection)
        }
        const chooseEffort = (effort: string | undefined) => {
          if (!state.current) return
          if (effectiveEffort === effort) {
            close(true)
            return
          }
          const selection = {
            provider: state.current.provider,
            model: state.current.model,
            ...(effort === undefined ? {} : { reasoningEffort: effort })
          }
          lastActionRef.current = 'select'
          select(selection).then(settleSelection)
        }

        const modelLabel = currentChoice ? currentChoice.model.name : t('trigger.fallback')
        const triggerLabel = effortLabel === undefined ? modelLabel : modelLabel + ' · ' + effortLabel
        const triggerAria =
          currentChoice === undefined
            ? t('trigger.selectAria')
            : effortLabel === undefined
            ? t('trigger.aria', { model: modelLabel })
            : t('trigger.ariaEffort', { model: modelLabel, effort: effortLabel })

        itemRefs.current = []
        let itemIndex = 0
        const itemRef = (): ((node: HTMLButtonElement | null) => void) => {
          const at = itemIndex++
          return (node) => {
            itemRefs.current[at] = node
          }
        }

        /* Root pane — shipped Model/Effort cells, unchanged markup, no filter here. */
        const rootPane = h(
          React.Fragment,
          null,
          h(
            'button',
            {
              ref: itemRef(),
              type: 'button',
              role: 'menuitem',
              className: C.cell,
              onClick: () => setPane('model')
            },
            h('span', { className: C.cellLabel }, t('menu.model')),
            h('span', { className: C.cellValue }, modelLabel),
            h(IconChevronRight, { className: C.cellChevron })
          ),
          reasoning !== undefined &&
            h(
              'button',
              {
                ref: itemRef(),
                type: 'button',
                role: 'menuitem',
                className: C.cell,
                onClick: () => setPane('effort')
              },
              h('span', { className: C.cellLabel }, t('menu.effort')),
              h('span', { className: C.cellValue }, effortLabel),
              h(IconChevronRight, { className: C.cellChevron })
            )
        )

        /* Model pane — shipped structure/order, with the filter row on top. */
        const modelPane = h(
          React.Fragment,
          null,
          filterRow(),
          state.status === 'loading' && h('div', { className: C.status }, t('status.loading')),
          state.error !== null &&
            lastActionRef.current === 'load' &&
            h(
              'div',
              { className: C.error },
              h('span', null, t('error.action', { message: state.error })),
              h('button', { type: 'button', className: C.retry, onClick: reload }, t('retry'))
            ),
          state.failures.map((failure) =>
            h(
              'div',
              { className: C.warning, key: failure.id },
              h('span', null, t('warning.groupLoad', { name: failure.name, message: failure.message })),
              h('button', { type: 'button', className: C.retry, onClick: reload }, t('retry'))
            )
          ),
          h(
            'div',
            { className: C.groups + ' scrollable', id: id + '-listbox' },
            visibleGroups.map(({ group, rows, startIndex }) => {
              const headingId = id + '-' + String(group.id)
              return h(
                'section',
                {
                  role: 'group',
                  'aria-labelledby': headingId,
                  className: C.group,
                  key: String(group.id)
                },
                h('div', { className: C.groupTitle, id: headingId }, group.name),
                rows.map(({ model, selection }, i) => {
                  const rowIndex = startIndex + i
                  const active = rowIndex === safeActive
                  const selected =
                    state.current !== null &&
                    state.current.provider === group.id &&
                    state.current.model === model.id
                  return h(
                    'button',
                    {
                      ref: itemRef(),
                      type: 'button',
                      role: 'menuitemradio',
                      id: id + '-opt-' + rowIndex,
                      'aria-checked': selected,
                      className: C.option + (active ? ' dshmf-active' : '') + (selected ? ' ' + C.selected : ''),
                      title: model.name,
                      disabled: busy,
                      key: String(model.id),
                      onClick: () => choose(selection)
                    },
                    h(
                      'span',
                      { className: C.optionCopy },
                      h('span', { className: C.modelName }, model.name),
                      model.description !== undefined &&
                        h('span', { className: C.description }, model.description)
                    ),
                    h('span', { className: C.check }, selected ? h(IconCheck, null) : null)
                  )
                })
              )
            })
          ),
          choices.length === 0
            ? state.status === 'ready' && h('div', { className: C.empty }, t('empty.models'))
            : visibleChoices.length === 0 &&
              h('div', { className: C.empty }, tf('filter.noMatches', { query: query.trim() }))
        )

        /* Effort pane — shipped structure, unchanged. */
        const effortPane = h(
          React.Fragment,
          null,
          state.error !== null &&
            lastActionRef.current === 'load' &&
            h(
              'div',
              { className: C.error },
              h('span', null, t('error.action', { message: state.error })),
              h('button', { type: 'button', className: C.retry, onClick: reload }, t('action.reload'))
            ),
          effortChoices.length === 0
            ? h('div', { className: C.empty }, t('empty.efforts'))
            : effortChoices.map((level) =>
                h(
                  'button',
                  {
                    ref: itemRef(),
                    type: 'button',
                    role: 'menuitemradio',
                    'aria-checked': effectiveEffort === level.effort,
                    className: C.option + (effectiveEffort === level.effort ? ' ' + C.selected : ''),
                    disabled: busy,
                    key: level.key,
                    onClick: () => chooseEffort(level.effort)
                  },
                  h(
                    'span',
                    { className: C.optionCopy },
                    h('span', { className: C.modelName }, level.label),
                    level.description !== undefined &&
                      h('span', { className: C.description }, level.description)
                  ),
                  h(
                    'span',
                    { className: C.check },
                    effectiveEffort === level.effort ? h(IconCheck, null) : null
                  )
                )
              )
        )

        /* The added row — lives only in the model-list pane. */
        function filterRow() {
          return h(
            'div',
            { className: 'dshmf-filter' },
            h(IconSearch, { className: 'dshmf-filterIcon' }),
            h('input', {
              ref: inputRef,
              type: 'text',
              className: 'dshmf-filterInput',
              value: query,
              placeholder: tf('filter.placeholder'),
              'aria-label': tf('filter.aria'),
              role: 'combobox',
              'aria-expanded': true,
              'aria-controls': id + '-listbox',
              'aria-activedescendant':
                activeCount > 0 ? id + '-opt-' + safeActive : undefined,
              spellCheck: false,
              autoComplete: 'off',
              onChange: (event: { target: { value: string } }) => {
                setQuery(event.target.value)
                setActiveIndex(0)
              },
              onKeyDown: onFilterKeyDown
            }),
            query !== '' &&
              h(
                'button',
                {
                  type: 'button',
                  className: 'dshmf-filterClear',
                  title: tf('filter.clear'),
                  'aria-label': tf('filter.clear'),
                  onClick: () => {
                    setQuery('')
                    setActiveIndex(0)
                    const node = inputRef.current
                    if (node && typeof node.focus === 'function') node.focus()
                  }
                },
                h(IconX, null)
              )
          )
        }

        return h(
          'div',
          {
            ref: rootRef,
            className: C.root,
            onKeyDown: onRootKeyDown,
            onBlur: (event: { relatedTarget: EventTarget | null }) => {
              const root = rootRef.current
              const rel = event.relatedTarget
              if (
                root &&
                rel !== null &&
                typeof rel === 'object' &&
                rel instanceof Node &&
                typeof root.contains === 'function' &&
                root.contains(rel)
              )
                return
              close()
            }
          },
          h(
            'button',
            {
              ref: triggerRef,
              type: 'button',
              className: C.trigger,
              'aria-label': triggerAria,
              'aria-haspopup': 'menu',
              'aria-expanded': open,
              'aria-controls': open ? id + '-menu' : undefined,
              title: triggerLabel,
              disabled: locked,
              onClick: () => {
                if (open) close()
                else show()
              }
            },
            h('span', { className: C.triggerLabel }, modelLabel),
            effortLabel !== undefined && h('span', { className: C.triggerEffort }, effortLabel),
            h(IconChevronDown, { className: C.chevron + (open ? ' ' + C.chevronOpen : '') })
          ),
          open &&
            h(
              'div',
              {
                id: id + '-menu',
                className: C.menu,
                role: 'menu',
                'aria-label': t('menu.aria'),
                'aria-busy': state.status === 'loading' || busy
              },
              pane === 'root' && rootPane,
              pane === 'model' && modelPane,
              pane === 'effort' && effortPane
            )
        )
      }
    }

    /* Mount: own dictionary, then shadow the seat with the shipped-design variant.
     *
     * `priority: -1` is required, not stylistic: `conversation.input.model` is a
     * SINGLE slot, and single slots admit one registration per priority value.
     * The shipped ui-model-selection seat already registers at the default
     * priority 0, so registering at 0 again throws
     * `single slot "conversation.input.model" already has a registration at
     * priority 0 …` and the whole loader entry fails to apply (the web boot
     * panel shows it under "Failed to load plugins"). Lower renders: -1 wins,
     * the shipped seat at 0 stays registered but dormant, and if this fiber
     * ever stops, disposal of the -1 entry hands the seat straight back. */
    const locale = ctx.locale
    ctx.effect(() => locale.register(NS_FILTER, FILTER_DICTS), 'models-filter: dictionaries')
    const tf = locale.bind(NS_FILTER)
    const directories = ctx.modelDirectories
    const sessions = ctx.sessions
    const Seat = makeSeatComponent(tf)

    ctx.slots.inject('conversation.input.model', () =>
      ctx.slots.register(
        {
          name: 'conversation.input.model',
          priority: -1,
          locale: NS_MODEL,
          inject: (sessionId: string) => {
            let available = false
            try {
              available = sessions.subagentAddress(sessionId) === undefined
            } catch (error) {
              available = false
            }
            let store: ModelDirectory | undefined
            try {
              store = directories.directoryFor(sessionId).store
            } catch (error) {
              store = undefined
            }
            return {
              available,
              directory: store,
              load: () => {
                if (!available) return
                try {
                  directories.directoryFor(sessionId).load().catch(() => {})
                } catch (error) {}
              },
              select: (selection: ModelSelection) => {
                if (!available) return Promise.resolve(false)
                try {
                  return directories
                    .directoryFor(sessionId)
                    .select(selection)
                    .then(
                      () => true,
                      () => false
                    )
                } catch (error) {
                  return Promise.resolve(false)
                }
              }
            }
          }
        },
        Seat
      )
    )

    console.log('dsh-models-filter: filterable model select mounted (combobox navigation, sticky-title-aware scrolling)')
  }

  exports.apply = apply
  exports.inject = inject
  return module.exports
}
