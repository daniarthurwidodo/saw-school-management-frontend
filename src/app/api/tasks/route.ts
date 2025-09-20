import { NextResponse } from 'next/server';
import { readFile } from 'fs/promises';
import { join } from 'path';

export async function GET() {
  try {
    const filePath = join(process.cwd(), 'public', 'data', 'task-data.json');
    const fileContents = await readFile(filePath, 'utf8');
    const taskData = JSON.parse(fileContents);
    return NextResponse.json(taskData);
  } catch (error) {
    console.error('Error reading task data:', error);
    return NextResponse.json({ error: 'Failed to load task data' }, { status: 500 });
  }
}