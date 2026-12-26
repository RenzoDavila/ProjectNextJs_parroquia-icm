import path from 'node:path';

export function getUploadDirectory(folder: string, workingDirectory = process.cwd()): string {
  const configuredRoot = process.env.UPLOAD_DIR?.trim();
  const currentDirectory = path.resolve(workingDirectory);
  const isStandaloneDirectory =
    path.basename(currentDirectory) === 'standalone' &&
    path.basename(path.dirname(currentDirectory)) === '.next';
  const localRoot = isStandaloneDirectory
    ? path.resolve(currentDirectory, '..', '..', 'public', 'uploads')
    : path.resolve(currentDirectory, 'public', 'uploads');
  const uploadRoot = configuredRoot
    ? path.resolve(configuredRoot)
    : process.env.NODE_ENV === 'production' && process.platform !== 'win32'
      ? '/home/corazon2/public_html/uploads'
      : localRoot;

  return path.join(uploadRoot, folder);
}
