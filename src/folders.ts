export const folderColors = ['Default', 'Blue', 'Green', 'Amber', 'Purple', 'Red'] as const
export type FolderColor = (typeof folderColors)[number]
export type DeskFolder = { id: string; name: string; color: FolderColor }

export function normalizeFolders(folders: (string | DeskFolder)[]): DeskFolder[] {
  return folders.map((folder) =>
    typeof folder === 'string' ? { id: folder, name: folder, color: 'Default' } : folder,
  )
}
