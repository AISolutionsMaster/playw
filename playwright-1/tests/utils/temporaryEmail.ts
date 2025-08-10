import path from 'path';
import { exec } from 'child_process';

export async function getUsernameFromEmail(name: string): Promise<string> {
  const scriptPath = path.resolve(__dirname, '../../read_shared_mbox_msgs.ps1');

  const command = (mode: 'check' | 'wait') =>
    `powershell.exe -NoProfile -ExecutionPolicy Bypass -File "${scriptPath}" -Name "${name}" -Mode "${mode}"`;

  const existingUsername = await runPowerShell(command('check'));
  if (existingUsername) {
    console.log(`Email greeting ${name} already exists. Username: ${existingUsername}`);
    return existingUsername;
  }

  console.log(`Waiting for new email greeting ${name}...`);
  const newUsername = await runPowerShell(command('wait')) ?? '';
  console.log(`New email with greeting ${name} received. Username: ${newUsername}`);
  return newUsername;
}

export async function getPasswordSetupLink(name: string): Promise<string> {
  const scriptPath = path.resolve(__dirname, '../../read_shared_mbox_msgs.ps1');
  const command = `powershell.exe -NoProfile -ExecutionPolicy Bypass -File "${scriptPath}" -Name "${name}" -GetPasswordLink`;

  const link = await runPowerShell(command);
  if (!link) {
    throw new Error(`Password setup link not found for ${name}`);
  }
  console.log(`Password setup link: ${link}`);
  return link;
}

async function runPowerShell(command: string): Promise<string | null> {
  return await new Promise((resolve, reject) => {
    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.error(`PowerShell error: ${error.message}`);
        reject(error);
        return;
      }
      if (stderr) {
        console.warn(`PowerShell stderr: ${stderr}`);
      }
      const output = stdout.trim();
      resolve(output || null);
    });
  });
}
