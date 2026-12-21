import fs from 'node:fs/promises'

interface FileSystemArguemnts {
    path: string;
    content?: string;
}

async function readFile(args: FileSystemArguemnts) {
    const data = await fs.readFile(args.path, 'utf-8')
    return data
}

async function listFile(args: FileSystemArguemnts) {
    const list = await fs.readdir(args.path, { withFileTypes: true })
    return list
}

async function writeFile(args: FileSystemArguemnts) {
    await fs.writeFile(args.path, args.content ?? '')
    return
}

export const functions: Record<string, Function> = {
    read_file: readFile,
    list_file: listFile,
    write_file: writeFile
}