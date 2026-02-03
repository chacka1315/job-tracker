'use client';
import { useEffect, useState } from 'react';
import { IBoard, IColumn } from '../models/models.types';

export function useBoard(initialBoard: IBoard | null = null) {
  const [board, setBoard] = useState<IBoard | null>(initialBoard || null);
  const [columns, setColumns] = useState<IColumn[] | null>(
    initialBoard?.columns || [],
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialBoard) {
      setBoard(initialBoard);
      setColumns(initialBoard.columns || []);
    }
  }, [initialBoard]);

  async function moveJob(
    jobAppId: string,
    newColId: string,
    newOrder: number,
  ) {}
  return { board, columns, error, moveJob };
}
