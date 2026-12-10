# Every command you need

All of these run in VS Code's terminal: **Terminal → New Terminal**. The line that starts with `PS C:\...>` is the **prompt**; it shows which folder you're in. Type one command, press **Enter**, and wait for the prompt to come back before typing the next.

Two keys that save time:

- **Tab** finishes a folder or file name for you. Type `cd pyp` then Tab.
- **↑ (up arrow)** brings back the last command, so you don't retype it.

And one that rescues you:

- **Ctrl + C** stops whatever is running (like `npm run dev`) or cancels a half-typed command. If the prompt shows `>>` and seems stuck, it's waiting for a closing quote: press Ctrl + C.

---

## 1. Moving around folders

| Command | What it does | Example |
|---|---|---|
| `cd folder` | **c**hange **d**irectory: go into a folder | `cd pypath` |
| `cd ..` | go up one folder (to the parent) | from `projects\pypath` to `projects` |
| `cd ~` | go to your home folder, `C:\Users\Ricah Preston` | |
| `ls` | **l**i**s**t what's in this folder | |
| `mkdir name` | **m**a**k**e a new **dir**ectory (folder) | `mkdir projects` |
| `pwd` | **p**rint **w**orking **d**irectory: where am I? | |
| `cls` | clear the screen (nothing is deleted) | |
| `code .` | open the current folder in VS Code | |

Names with spaces need quotes: `cd "My Folder"`. That's why `~` is handy for your home folder: no quotes needed.

**Where PyPath lives:** `C:\Users\Ricah Preston\projects\pypath`. To get there from anywhere:

```
cd ~\projects\pypath
```

---

## 2. Running PyPath (npm)

**npm** comes with Node.js. It installs the code libraries PyPath uses and runs its scripts. The scripts are listed in `package.json` under `"scripts"`.

| Command | What it does | When |
|---|---|---|
| `npm install` | downloads every library PyPath needs into `node_modules` | once after cloning, and again if `package.json` changes (after a pull) |
| `npm run dev` | starts PyPath on your laptop at http://localhost:5173, and updates the page whenever you save a file | every time you want to use or work on the site; stop it with Ctrl + C |
| `npm test` | runs the site tests (about 130) | after you change code or content |
| `npm run test:py` | runs the Python tests, including every lesson's answer key | after you change a lesson or problem |
| `npm run e2e` | opens PyPath in Chrome and clicks through it like a person would | before a big change goes live (takes about a minute) |
| `npm run build` | packs the site into the `dist` folder, exactly as Vercel does | to check the live build would work |

Reading test results: green ✓ or `passed` is good. A red ✗ or `failed` comes with a message saying which test, what it expected, and what it got. Read it from the top of the failure.

**For the Python tests**, install the testing tool once:

```
pip install pytest pyyaml
```

`pip` is Python's version of `npm install`: it installs Python libraries.

---

## 3. Git: saving versions and syncing with GitHub

Think of Git as a **save history** for the whole project. Each **commit** is a saved snapshot with a short note. **GitHub** is the online copy, and Vercel publishes whatever is on `main` there.

### Everyday commands

| Command | What it does |
|---|---|
| `git status` | shows what you changed since the last commit. Safe to run any time; your best friend when unsure |
| `git pull` | downloads new commits from GitHub (for example, ones I pushed) into your folder |
| `git add .` | marks all your changed files to be included in the next commit (the `.` means "everything here") |
| `git commit -m "message"` | saves a snapshot with a note, like `git commit -m "Fix typo in loops lesson"` |
| `git push` | uploads your commits to GitHub. If it's on `main`, Vercel publishes it in about a minute |
| `git log --oneline` | lists recent commits, one line each. Press `q` to exit |
| `git diff` | shows exactly which lines changed. Press `q` to exit |

### The usual routine after editing something

```
git status
```
```
git add .
```
```
git commit -m "Describe what you changed"
```
```
git push
```

**Pull before you start** each session (`git pull`), so you're working on the latest version.

### Branches

| Command | What it does |
|---|---|
| `git branch` | lists branches; the one with `*` is where you are |
| `git checkout main` | switches to the `main` branch |
| `git checkout -b my-idea` | makes a new branch called `my-idea` and switches to it, so you can experiment without touching `main` |

### Undo, carefully

| Command | What it does |
|---|---|
| `git restore file.md` | throws away your unsaved-to-Git changes in that file (it goes back to the last commit). Can't be undone, so check `git status` first |
| `git restore .` | the same for every file. Use with care |

### One-time setup (already done)

| Command | What it did |
|---|---|
| `git clone https://github.com/ricahwpreston/pypath.git` | downloaded the whole project from GitHub into a new `pypath` folder |
| `git --version`, `node --version`, `python --version` | checked that Git, Node.js and Python were installed |

**VS Code shortcut:** the **Source Control** panel (the branch icon on the left) does the same as `add`, `commit`, `push` and `pull` with buttons. **Sync** = pull then push.

---

## 4. Python on its own

| Command | What it does |
|---|---|
| `python` | opens the Python **prompt** (`>>>`), where you can type Python and see the answer right away. Type `exit()` to leave |
| `python file.py` | runs a Python file |
| `python --version` | shows your Python version |

---

## 5. When something goes wrong

| You see | It usually means | Try |
|---|---|---|
| `'npm' is not recognized` | Node.js isn't installed, or VS Code was open while installing | restart VS Code |
| `Cannot find module ...` | libraries are missing | `npm install` |
| `Port 5173 is in use` | `npm run dev` is already running in another terminal | use that one, or close it with Ctrl + C |
| `fatal: not a git repository` | you're in the wrong folder | `cd ~\projects\pypath` |
| `Your branch is behind` | GitHub has newer commits | `git pull` |
| `rejected ... fetch first` on push | GitHub has commits you don't have yet | `git pull`, then `git push` again |
| A long list ending in `error` | read the **last** lines first; that's where the reason is | send me a screenshot |
