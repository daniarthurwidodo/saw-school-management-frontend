export interface TaskData {
  tasks: Task[];
  users: User[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  assignee: User;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
  subtasks: SubTask[];
}

export interface SubTask {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  assignee: User;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
  images: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role?: string;
  avatar: string;
}

export interface KanbanCard {
  id: string;
  title: string;
  description?: string;
  label?: string;
  priority?: string;
  assignee?: User;
  dueDate?: string;
  type: 'task' | 'subtask';
  parentTaskId?: string;
  subtasks?: SubTask[];
}

export interface KanbanLane {
  id: string;
  title: string;
  cards: KanbanCard[];
}

export interface KanbanData {
  lanes: KanbanLane[];
}

export async function fetchTaskData(): Promise<TaskData> {
  try {
    const response = await fetch('/data/task-data.json');
    if (!response.ok) {
      throw new Error('Failed to fetch task data');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching task data:', error);
    throw error;
  }
}

export function transformToKanbanData(taskData: TaskData): KanbanData {
  const lanes: KanbanLane[] = [
    { id: 'todo', title: 'To Do', cards: [] },
    { id: 'in-progress', title: 'In Progress', cards: [] },
    { id: 'review', title: 'Review', cards: [] },
    { id: 'completed', title: 'Done', cards: [] },
  ];

  taskData.tasks.forEach((task) => {
    // Add main task with subtasks included
    const taskCard: KanbanCard = {
      id: task.id,
      title: task.title,
      description: task.description,
      label: task.priority,
      priority: task.priority,
      assignee: task.assignee,
      dueDate: task.dueDate,
      type: 'task',
      subtasks: task.subtasks,
    };

    // Map status to lane
    const laneId = mapStatusToLane(task.status);
    const lane = lanes.find(l => l.id === laneId);
    if (lane) {
      lane.cards.push(taskCard);
    }
  });

  return { lanes };
}

function mapStatusToLane(status: string): string {
  switch (status.toLowerCase()) {
    case 'todo':
    case 'pending':
      return 'todo';
    case 'in-progress':
    case 'in progress':
      return 'in-progress';
    case 'review':
    case 'under review':
      return 'review';
    case 'completed':
    case 'done':
    case 'finished':
      return 'completed';
    default:
      return 'todo';
  }
}