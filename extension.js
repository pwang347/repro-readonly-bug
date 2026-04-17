const vscode = require('vscode');
const path = require('path');
const fs = require('fs');

function activate(context) {
	context.subscriptions.push(
		vscode.commands.registerCommand('repro-readonly-bug.openAllInstructions', async () => {
			const instrDir = path.join(context.extensionPath, 'instructions');
			const files = fs.readdirSync(instrDir)
				.filter(f => f.endsWith('.md'))
				.sort();

			for (const file of files) {
				const uri = vscode.Uri.file(path.join(instrDir, file));
				await vscode.window.showTextDocument(uri, { preview: false, preserveFocus: true });
			}

			vscode.window.showInformationMessage(`Opened ${files.length} instruction files.`);
		})
	);
}

module.exports = { activate };
