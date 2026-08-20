import nightOfAshesBoard from "@/content/boards/night-of-ashes-board.json";
import room17Board from "@/content/boards/room-17-board.json";
import missingPhotographBoard from "@/content/boards/missing-photograph-board.json";
import { findRecordById, type ArchiveRecord } from "@/lib/archive";

export type EvidenceBoardColumn = {
  id: string;
  title: string;
  records: ArchiveRecord[];
};

export type EvidenceBoardData = {
  id: string;
  title: string;
  subtitle: string;
  status: string;
  columns: EvidenceBoardColumn[];
  questions: string[];
  notes: string[];
};

const boards = [nightOfAshesBoard, room17Board, missingPhotographBoard];

export function getBoard(id: string): EvidenceBoardData | null {
  const board = boards.find((candidate) => candidate.id === id);
  if (!board) return null;

  return {
    ...board,
    columns: board.columns.map((column) => ({
      ...column,
      records: column.records
        .map((recordId) => findRecordById(recordId))
        .filter((record): record is ArchiveRecord => Boolean(record)),
    })),
  };
}
