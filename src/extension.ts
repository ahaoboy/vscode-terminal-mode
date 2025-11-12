// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';

/**
 * Detects if VS Code was launched with the --terminal argument
 * @returns true if --terminal argument is present, false otherwise
 */
export function detectTerminalArgument(): boolean {
  try {
    // Check process.argv for --terminal flag
    const hasTerminalArg = process.argv.includes('--terminal');

    // Log detection result for debugging
    if (hasTerminalArg) {
      console.log('Terminal mode: --terminal argument detected');
    } else {
      console.log('Terminal mode: --terminal argument not found');
    }

    return hasTerminalArg;
  } catch (error) {
    console.warn('Terminal mode: Unable to detect launch arguments', error);
    return false;
  }
}

/**
 * Detects if VSCODE_TERMINAL_MODE environment variable is set
 * @returns true if VSCODE_TERMINAL_MODE environment variable exists, false otherwise
 */
export function detectTerminalModeEnv(): boolean {
  try {
    // Check for VSCODE_TERMINAL_MODE environment variable
    const hasEnvVar = !!process.env.VSCODE_TERMINAL_MODE;

    // Log detection result for debugging
    if (hasEnvVar) {
      console.log('Terminal mode: VSCODE_TERMINAL_MODE environment variable detected');
    } else {
      console.log('Terminal mode: VSCODE_TERMINAL_MODE environment variable not found');
    }

    return hasEnvVar;
  } catch (error) {
    console.warn('Terminal mode: Unable to detect environment variable', error);
    return false;
  }
}

/**
 * Activates terminal mode by hiding all UI elements except the terminal
 * Executes a sequence of VS Code commands to manipulate UI visibility
 */
export async function activateTerminalMode(_context: vscode.ExtensionContext): Promise<void> {
  try {
    console.log('Terminal mode: Activating terminal-only mode...');

    // Ensure terminal is visible - create one if none exists
    if (vscode.window.terminals.length === 0) {
      vscode.window.createTerminal();


    }

    vscode.commands.executeCommand('workbench.action.closeSidebar');

    // FIXME: only hide new window
    // vscode.commands.executeCommand('workbench.action.toggleActivityBarVisibility');

    // vscode.commands.executeCommand('workbench.action.toggleZenMode');

    vscode.commands.executeCommand('workbench.action.toggleSidebarVisibility');
    // vscode.window.showInformationMessage('Sidebar visibility toggled!');

    // vscode.workspace.getConfiguration('workbench').update('activityBar.visible', false, vscode.ConfigurationTarget.Global);

    // let disposable = vscode.commands.registerCommand('extension.toggleSidebar', () => {
    // const isExplorerOpen = vscode.commands.executeCommand('workbench.view.explorer');
    // vscode.commands.executeCommand('workbench.action.closeSidebar');
    // });

    // context.subscriptions.push(disposable);

    // Wait a bit for terminal to be created
    // await new Promise(resolve => setTimeout(resolve, 100));

    // Move terminal to new window (equivalent to Ctrl+Shift+Alt+`)
    await vscode.commands.executeCommand('workbench.action.terminal.moveToEditor');

    // Wait for the move operation to complete
    // await new Promise(resolve => setTimeout(resolve, 100));

    // Hide sidebar (left side panel)
    // await vscode.commands.executeCommand('workbench.action.closeSidebar');

    // Also hide the activity bar (icon bar on the left)
    // const config = vscode.workspace.getConfiguration();
    // await config.update('workbench.activityBar.visible', false, vscode.ConfigurationTarget.Global);
    // await config.update('workbench.sideBar.location', 'left', vscode.ConfigurationTarget.Global);

    // Close all other editors except the terminal editor
    // await vscode.commands.executeCommand('workbench.action.closeOtherEditors');

    // Focus the terminal
    // await vscode.commands.executeCommand('terminal.focus');
    // await vscode.commands.executeCommand('workbench.focus');

    // Hide activity bar and status bar using workspace configuration
    // const config = vscode.workspace.getConfiguration();
    // await config.update('workbench.activityBar.visible', false, vscode.ConfigurationTarget.Global);
    // await config.update('workbench.statusBar.visible', false, vscode.ConfigurationTarget.Global);

    // for (let i = 0; i < 10; i++) {
    // Wait a bit for UI updates to complete
    await new Promise(resolve => setTimeout(resolve, 500));

    // Focus back to the active editor (terminal editor)
    await vscode.commands.executeCommand('workbench.action.focusActiveEditorGroup');

    // vscode.window.showInformationMessage('focusActiveEditorGroup ' + i);
    // }


    console.log('Terminal mode activated successfully');
  } catch (error) {
    console.error('Failed to activate terminal mode:', error);
    // Continue execution even if some commands fail
  }
}

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {
  console.log('Terminal mode extension is now active!');
  // vscode.window.showInformationMessage(process.argv.join(" "));

  // Check if VS Code was launched with --terminal argument or VSCODE_TERMINAL_MODE env var
  const shouldActivate = detectTerminalArgument() || detectTerminalModeEnv();

  if (shouldActivate) {
    console.log('Terminal mode: Auto-activating terminal mode');
    console.log('Performance tip: Launch with "code --terminal --disable-extensions" to boost performance');
    // Activate terminal mode automatically
    activateTerminalMode(context);
  }

  // Register the terminal-mode command
  const terminalModeCommand = vscode.commands.registerCommand(
    'vscode-terminal-mode.terminalMode',
    async () => {
      await activateTerminalMode(context);
      // vscode.window.showInformationMessage('Terminal mode activated');
    }
  );

  context.subscriptions.push(terminalModeCommand);
}

// This method is called when your extension is deactivated
export function deactivate() { }
