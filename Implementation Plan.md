# Nutshell — Personal Knowledge & Document Management App

## Context

Building a full-stack personal knowledge management tool on top of the existing Vite + React + Tailwind boilerplate at `nutshell/app/`. The app needs: a git-tracked document library, an LLM-powered refactor pipeline, a visual knowledge graph (long-term memory), and a chat interface with context toggles (short-term memory). The `documents/` and `refactored/` folders already exist.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + Vite 8 + Tailwind CSS 4 |
| Backend | Python FastAPI + Uvicorn |
| LLM | Configurable (Claude primary via Anthropic SDK, OpenAI secondary) |
| Change Tracking | Real git via GitPython — `documents/` is a git repo |
| Graph Storage | `graph.json` at repo root (react-flow native format) |
| Frontend State | Zustand (separate stores per domain) |
| Graph Visualization | react-flow |

---

## Final Folder Structure

### Backend: `nutshell/api/`

```
api/
├── main.py                    # FastAPI entrypoint, CORS, routers, startup git init
├── config.py                  # Pydantic Settings (root_dir, llm_provider, api keys)
├── requirements.txt
├── .env                       # API keys (gitignored)
├── routers/
│   ├── files.py               # File tree, upload, create folder, delete, read content
│   ├── git.py                 # git status, commit
│   ├── refactor.py            # SSE streaming refactor pipeline
│   ├── graph.py               # CRUD nodes/edges, apply-proposal
│   └── chat.py                # SSE streaming chat
├── services/
│   ├── fs_service.py          # Filesystem helpers (walk, read, write, mkdir)
│   ├── git_service.py         # GitPython wrapper (ensure_init, status, commit)
│   ├── refactor_service.py    # Full refactor pipeline orchestrator
│   ├── graph_service.py       # Load/save/merge graph.json
│   └── chat_service.py        # Context assembly, streaming, graph proposal extraction
├── llm/
│   ├── base.py                # Abstract LLMProvider (complete + stream)
│   ├── claude_provider.py     # Anthropic SDK implementation
│   ├── openai_provider.py     # OpenAI SDK implementation
│   └── factory.py             # get_provider() based on config
└── models/
    ├── file_models.py         # FileNode, GitStatusCode, UploadRequest
    ├── graph_models.py        # GraphNode, GraphEdge, GraphData, GraphUpdateProposal
    ├── chat_models.py         # ChatMessage, ChatRequest, ChatStreamChunk
    └── refactor_models.py     # RefactorProgressEvent, RefactorResult
```

### Frontend: `nutshell/app/src/`

```
src/
├── App.jsx                    # Root — three-panel shell
├── components/
│   ├── layout/
│   │   ├── PanelShell.jsx     # Flex layout + resizable panels
│   │   └── ResizeHandle.jsx   # Draggable divider
│   ├── explorer/
│   │   ├── FileExplorer.jsx   # Left panel root + toolbar (Refactor btn)
│   │   ├── FileTree.jsx       # Recursive tree
│   │   ├── FileTreeNode.jsx   # File/folder row with status badge
│   │   ├── StatusBadge.jsx    # A/M/D/U colored pill
│   │   ├── DropZone.jsx       # Drag-and-drop overlay per folder
│   │   ├── CreateFolderModal.jsx
│   │   └── UploadModal.jsx    # Pick subfolder + file chooser
│   ├── editor/
│   │   ├── MainPanel.jsx      # Center panel — tabs + active view
│   │   ├── TabBar.jsx
│   │   ├── MarkdownViewer.jsx # react-markdown renderer
│   │   ├── GraphPanel.jsx     # react-flow canvas
│   │   ├── NodeEditSidebar.jsx # Slide-in when node selected
│   │   └── RefactorProgressPanel.jsx # Streaming refactor status
│   ├── chat/
│   │   ├── ChatPanel.jsx      # Right panel root
│   │   ├── ChatMessages.jsx
│   │   ├── MessageBubble.jsx
│   │   ├── ChatInput.jsx
│   │   ├── ContextToggles.jsx # "Use refactored docs" + "Refer graph" switches
│   │   └── GraphUpdateProposal.jsx # Banner: LLM proposes adding a node
│   └── shared/
│       ├── Button.jsx, Modal.jsx, Spinner.jsx, Toast.jsx
├── store/
│   ├── explorerStore.js       # fileTree, gitStatusMap, selectedFile
│   ├── editorStore.js         # openTabs, activeTab
│   ├── graphStore.js          # nodes, edges, selectedNode
│   ├── chatStore.js           # messages, toggles, pendingProposal
│   └── appStore.js            # llmProvider, refactorRunning, notifications
├── api/
│   ├── client.js              # Axios instance (base: /api)
│   ├── filesApi.js, gitApi.js, refactorApi.js, graphApi.js, chatApi.js
└── hooks/
    ├── useFileTree.js         # Polls /api/git/status every 3s
    ├── useGraph.js
    ├── useChatStream.js       # fetch() + ReadableStream SSE parser
    └── useRefactorStream.js
```

---

## Key API Endpoints

| Method | Path | Notes |
|--------|------|-------|
| GET | `/api/files/tree` | Full FileNode tree for documents/ |
| GET | `/api/files/content?path=...` | Raw file text |
| POST | `/api/files/upload` | Multipart: file + target_folder |
| POST | `/api/files/folder` | Create directory |
| GET | `/api/git/status` | `{path: "A"|"M"|"D"|"U"}` map |
| POST | `/api/git/commit` | Stage all + commit |
| POST | `/api/refactor/run` | SSE stream — full pipeline |
| GET | `/api/graph` | Full GraphData |
| PUT | `/api/graph` | Replace entire graph |
| POST | `/api/graph/nodes` | Add node |
| PUT | `/api/graph/nodes/{id}` | Update node |
| DELETE | `/api/graph/nodes/{id}` | Delete node + edges |
| POST | `/api/graph/apply-proposal` | Accept LLM graph proposal |
| POST | `/api/chat/stream` | SSE stream — chat with context |

---

## Core Data Models

### Graph
```python
GraphNode: { id, type:"custom", position:{x,y}, data: { label, node_type, properties, source_files } }
GraphEdge: { id, source, target, label, animated }
GraphData: { nodes: [], edges: [] }
GraphUpdateProposal: { proposed_nodes, proposed_edges, reason }
```

### Chat stream chunk types
`"token"` | `"graph_proposal"` | `"done"` | `"error"`

### Refactor stream event types
`"file_start"` | `"file_done"` | `"merge_start"` | `"merge_done"` | `"graph_update"` | `"commit_done"` | `"error"`

---

## LLM Abstraction

```python
class LLMProvider(ABC):
    async def complete(self, system, messages, max_tokens) -> str: ...
    async def stream(self, system, messages, max_tokens) -> AsyncIterator[str]: ...
```

`factory.get_provider()` reads `settings.llm_provider` and returns `ClaudeProvider` or `OpenAIProvider`. Both implement the same interface. Config lives in `.env` via Pydantic Settings.

---

## Git Change Tracking Flow

1. On backend startup: `git_service.ensure_initialized()` — runs `git init` + baseline commit if no `.git` in `documents/`
2. Every 3s: frontend polls `GET /api/git/status` → parses `git status --porcelain` → status map (`??`→`U`, `A`→`A`, `M`→`M`, `D`→`D`)
3. On Refactor: backend diffs HEAD, processes changed files, then commits with `"refactor: <timestamp>"` — this resets the diff baseline

---

## Refactor Pipeline (SSE stream)

1. `git diff HEAD --name-only` → list of changed files
2. Per file: LLM summarizes → write to matching path under `refactored/` → emit `file_start`/`file_done`
3. All summaries → LLM produces merged topic files (career.md, relationships.md, etc.) → emit `merge_done`
4. All summaries → LLM extracts graph nodes/edges JSON → merge into `graph.json` → emit `graph_update`
5. `git commit -m "refactor: <ISO timestamp>"` in `documents/` → emit `commit_done`

---

## Chat Context Pipeline

- **"Use refactored docs" toggle**: LLM first selects relevant files from `refactored/`, reads them, prepends as `<documents>` system block
- **"Refer graph" toggle**: LLM selects relevant node IDs from `graph.json`, fetches their data, prepends as `<knowledge_graph>` system block
- **Graph proposals during chat**: After each assistant response, a second non-streaming call checks: "Is there a long-term fact worth remembering?" If yes, returns `GraphUpdateProposal`. Frontend shows `GraphUpdateProposal.jsx` banner with Confirm/Ignore. Short-term facts (generic questions) never trigger this.

---

## Frontend Libraries to Add

```
reactflow, zustand, axios, react-markdown, remark-gfm, uuid
```

## Backend Dependencies (`requirements.txt`)

```
fastapi>=0.115, uvicorn[standard], pydantic>=2.7, pydantic-settings>=2.3,
gitpython>=3.1, anthropic>=0.28, openai>=1.35, python-multipart, aiofiles
```

## Vite Proxy (add to `vite.config.js`)

```js
server: { proxy: { '/api': { target: 'http://localhost:8000', changeOrigin: true } } }
```

---

## Implementation Phases

### Phase 1 — Skeleton + File Explorer
Create `api/` structure, implement `git_service` + `fs_service`, build `files` and `git` routers, replace `App.jsx` with three-panel shell, build FileExplorer with git status badges.

### Phase 2 — File Operations + Editor
Upload endpoint + DropZone/UploadModal, folder creation, `MainPanel` with tabs + `MarkdownViewer`, click-to-open files, ResizeHandle drag logic.

### Phase 3 — LLM Layer + Refactor Pipeline
`api/llm/` abstraction, `.env` setup, `refactor_service` with SSE, `RefactorProgressPanel`, end-to-end refactor test.

### Phase 4 — Knowledge Graph
`graph_service`, graph router, refactor graph-extraction step, `GraphPanel` with react-flow, `NodeEditSidebar`, manual node editing.

### Phase 5 — Chat Interface
`chat_service` with context assembly + streaming + proposal extraction, `ChatPanel` + all sub-components, `GraphUpdateProposal` banner.

### Phase 6 — Polish
Persistent panel widths (localStorage), root dir config UI, LLM provider switcher, error toasts.

---

## Verification

- Phase 1: File tree renders with A/M/D/U badges matching `git status`
- Phase 2: Upload a file → appears in tree as U; click → opens in editor tab
- Phase 3: Hit Refactor → progress panel streams; `refactored/` gets files; git log shows new commit
- Phase 4: After refactor, graph view shows auto-populated nodes; drag nodes and they persist
- Phase 5: Chat with "Refer graph" on answers using graph context; adding info like "I use a Mac" proposes a graph node
