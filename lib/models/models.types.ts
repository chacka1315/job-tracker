export interface IJobApplication {
  _id: string;
  company: string;
  position: string;
  location?: string;
  status: string;
  notes?: string;
  salary?: string;
  jobUrl?: string;
  order: number;
  columnId?: string;
  tags?: string[];
  description?: string;
}

export interface IColumn {
  _id: string;
  name: string;
  order: number;
  jobApplications: IJobApplication[];
}

export interface IBoard {
  _id: string;
  name: string;
  columns: IColumn[];
}
