# VS Code Terminal Mode

A VS Code extension that provides a focused terminal-only experience by hiding all UI elements except the integrated terminal.

## Features

- **Automatic Terminal Mode**: Launch VS Code with `--terminal` flag to automatically activate terminal-only mode
- **Manual Activation**: Use the command palette to activate terminal mode anytime
- **Clean UI**: Hides sidebar, activity bar, status bar, and other editors
- **Terminal in Editor**: Moves terminal to the editor area for maximum space

## Usage

### Automatic Activation

**Option 1: Using command-line flag**

Launch VS Code with the `--terminal` flag:

```bash
code --terminal
```

**Option 2: Using environment variable**

Set the `VSCODE_TERMINAL_MODE` environment variable:

**Windows (PowerShell):**
```powershell
$env:VSCODE_TERMINAL_MODE=1
code
```

**Windows (CMD):**
```cmd
set VSCODE_TERMINAL_MODE=1
code
```

**Linux/Mac:**
```bash
export VSCODE_TERMINAL_MODE=1
code
```

Or launch directly:
```bash
VSCODE_TERMINAL_MODE=1 code
```

**Create convenient shell functions for temporary activation:**

**Bash (~/.bashrc):**
```bash
# Function to launch VS Code in terminal mode
terminal() {
  VSCODE_TERMINAL_MODE=1 code "$@"
}
```

**Zsh (~/.zshrc):**
```bash
# Function to launch VS Code in terminal mode
terminal() {
  VSCODE_TERMINAL_MODE=1 code "$@"
}
```

**Fish (~/.config/fish/functions/terminal.fish):**
```fish
# Function to launch VS Code in terminal mode
function terminal
  env VSCODE_TERMINAL_MODE=1 code $argv
end
```

After adding the function, reload your shell configuration:
```bash
# Bash
source ~/.bashrc

# Zsh
source ~/.zshrc

# Fish
source ~/.config/fish/config.fish
```

Then simply run:
```bash
terminal
terminal /path/to/project
```

### For Maximum Performance (Disable All Extensions)

To boost performance by disabling other extensions while keeping only terminal mode:

```bash
code --terminal --disable-extensions --enable-proposed-api vscode-terminal-mode
```

Or create a shell alias for convenience:

**Windows (PowerShell):**
```powershell
function terminal { code --terminal --disable-extensions }
```

**Linux/Mac (Bash/Zsh):**
```bash
alias terminal='code --terminal --disable-extensions'
```

Then simply run:
```bash
terminal
```

### Manual Activation

1. Open Command Palette (`Ctrl+Shift+P` or `Cmd+Shift+P`)
2. Type "Terminal Mode: Activate Terminal-Only Mode"
3. Press Enter

## Installation

### From Command Line

1. **Package the extension:**
   ```bash
   pnpm install
   pnpm run package
   pnpm install -g @vscode/vsce
   vsce package
   ```

2. **Install the .vsix file:**
   ```bash
   code --install-extension vscode-terminal-mode-0.0.1.vsix
   ```

### From VS Code

1. Press `Ctrl+Shift+X` (or `Cmd+Shift+X` on Mac) to open Extensions view
2. Click the `...` menu at the top
3. Select "Install from VSIX..."
4. Choose the `vscode-terminal-mode-0.0.1.vsix` file

## Requirements

- VS Code version 1.105.0 or higher
- Node.js and pnpm (for building from source)

## Extension Settings

This extension does not add any VS Code settings.

## Known Issues

- Activity bar and status bar visibility settings are changed globally
- Some UI elements may take a moment to hide/show

## Release Notes

### 0.0.1

Initial release:
- Automatic terminal mode activation with `--terminal` flag
- Manual command to activate terminal mode
- Hides all UI elements except terminal
- Moves terminal to editor area

---

## Following extension guidelines

Ensure that you've read through the extensions guidelines and follow the best practices for creating your extension.

* [Extension Guidelines](https://code.visualstudio.com/api/references/extension-guidelines)

## Working with Markdown

You can author your README using Visual Studio Code. Here are some useful editor keyboard shortcuts:

* Split the editor (`Cmd+\` on macOS or `Ctrl+\` on Windows and Linux).
* Toggle preview (`Shift+Cmd+V` on macOS or `Shift+Ctrl+V` on Windows and Linux).
* Press `Ctrl+Space` (Windows, Linux, macOS) to see a list of Markdown snippets.

## For more information

* [Visual Studio Code's Markdown Support](http://code.visualstudio.com/docs/languages/markdown)
* [Markdown Syntax Reference](https://help.github.com/articles/markdown-basics/)

**Enjoy!**
