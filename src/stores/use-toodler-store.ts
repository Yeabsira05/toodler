import { create } from 'zustand';
import initialData from '@/data/data.json';
import type { Board } from '@/types/board';
import type { List } from '@/types/list';
import type { Task } from '@/types/task';

// Define the shape of the store's data
type ToodlerState = {
  boards: Board[];
  lists: List[];
  tasks: Task[];

  // Accepts a Board object and returns nothing.
  addBoard: (board: Omit<Board, 'id'>) => void;
  updateBoard: (updatedBoard: Board) => void;
  deleteBoard: (id: number) => void;

  addList: (list: Omit<List, 'id'>) => void;
  updateList: (updatedList: List) => void;
  deleteList: (id: number) => void;

  addTask: (task: Omit<Task, 'id'>) => void;
  updateTask: (updatedTask: Task) => void;
  deleteTask: (id: number) => void;
};

// Creates the shared store with our datajson
export const useToodlerStore = create<ToodlerState>()((set) => ({
  boards: initialData.boards,
  lists: initialData.lists,
  tasks: initialData.tasks,

  addBoard: (board) =>
    set((state) => {
      // Choose one more than the current Highest Id
      const nextId = Math.max(0, ...state.boards.map((board) => board.id)) + 1;
      return {
        boards: [...state.boards, { ...board, id: nextId }],
      };
    }),

  updateBoard: (updatedBoard) =>
    set((state) => ({
      boards: state.boards.map((oldBoard) =>
        oldBoard.id === updatedBoard.id ? updatedBoard : oldBoard,
      ),
    })),

  deleteBoard: (id) =>
    set((state) => {
      // Collect the IDs of lists belonging to this board.
      const listIds = state.lists
        .filter((list) => list.boardId === id)
        // for each list, we use only its id into our new array
        .map((list) => list.id);

      return {
        boards: state.boards.filter((board) => board.id !== id),
        lists: state.lists.filter((list) => list.boardId !== id),

        // Keep tasks whose list is not being filtered
        tasks: state.tasks.filter((task) => !listIds.includes(task.listId)),
      };
    }),

  addList: (list) =>
    set((state) => {
      // Check wheter the list's board parent exists
      const boardExists = state.boards.some(
        (board) => board.id === list.boardId,
      );

      // If it doesn't exist, keep the current state unchanged
      if (!boardExists) {
        return state;
      }

      const nextId = Math.max(0, ...state.lists.map((list) => list.id)) + 1;

      return {
        lists: [...state.lists, { ...list, id: nextId }],
      };
    }),

  updateList: (updatedList) =>
    set((state) => {
      const boardExists = state.boards.some(
        (board) => board.id === updatedList.boardId,
      );

      if (!boardExists) {
        return state;
      }

      return {
        lists: state.lists.map((oldList) =>
          oldList.id === updatedList.id ? updatedList : oldList,
        ),
      };
    }),

  deleteList: (id) =>
    set((state) => ({
      // Remove the list.
      lists: state.lists.filter((list) => list.id !== id),

      // Remove every task belonging to that list.
      tasks: state.tasks.filter((task) => task.listId !== id),
    })),

  addTask: (task) =>
    set((state) => {
      const listExists = state.lists.some((list) => list.id === task.listId);

      if (!listExists) {
        return state;
      }

      const nextId = Math.max(0, ...state.tasks.map((task) => task.id)) + 1;

      return {
        tasks: [...state.tasks, { ...task, id: nextId }],
      };
    }),

  updateTask: (updatedTask) =>
    set((state) => {
      const listExists = state.lists.some(
        (list) => list.id === updatedTask.listId,
      );

      if (!listExists) {
        return state;
      }

      return {
        tasks: state.tasks.map((oldTask) =>
          updatedTask.id === oldTask.id ? updatedTask : oldTask,
        ),
      };
    }),

  deleteTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    })),
}));
