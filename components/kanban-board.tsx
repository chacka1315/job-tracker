'use client';
import React from 'react';
import type {
  IBoard,
  IColumn,
  IJobApplication,
} from '@/lib/models/models.types';
import {
  ArchiveXIcon,
  AwardIcon,
  Calendar1Icon,
  CheckCircle2Icon,
  MicIcon,
  MoreVerticalIcon,
  XCircleIcon,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { DropdownMenuContent, DropdownMenuTrigger } from './ui/dropdown-menu';
import { DropdownMenu, DropdownMenuItem } from '@radix-ui/react-dropdown-menu';
import { Button } from './ui/button';
import CreateJopAppModal from './create-job-app-form';
import JobApplicationCard from './job-application-card';
import { useBoard } from '@/lib/hooks/useBoard';

type KanbanProps = {
  board: IBoard;
  userId: string;
};

type ColConfig = {
  color: string;
  icon: React.ReactNode;
};

function getColsConfig(iconSize: string): Array<ColConfig> {
  return [
    {
      color: 'bg-cyan-500',
      icon: <Calendar1Icon className={iconSize} />,
    },
    {
      color: 'bg-purple-500',
      icon: <CheckCircle2Icon className={iconSize} />,
    },
    {
      color: 'bg-green-500',
      icon: <MicIcon className={iconSize} />,
    },
    {
      color: 'bg-amber-500',
      icon: <AwardIcon className={iconSize} />,
    },
    {
      color: 'bg-red-500',
      icon: <XCircleIcon className={iconSize} />,
    },
  ];
}

export default function KanbanBoard({ board, userId }: KanbanProps) {
  const colsConfig = getColsConfig('h-4 w-4');
  const { columns, moveJob } = useBoard(board);
  const sortedCols = columns?.sort((j1, j2) => j1.order - j2.order) || [];
  return (
    <div className="w-full">
      <div className="flex gap-10 max-w-[100vw] overflow-auto">
        {columns?.map((col, key) => {
          const config = colsConfig[key] || {
            color: 'bg-gray-500',
            icon: <Calendar1Icon className="h-4 w-4" />,
          };

          return (
            <DropableColumn
              key={key}
              column={col}
              boardId={board._id}
              config={config}
              sortedCols={sortedCols}
            />
          );
        })}
      </div>
    </div>
  );
}

type DropableColProps = {
  column: IColumn;
  sortedCols: IColumn[];
  config: ColConfig;
  boardId: string;
};

function DropableColumn({
  column,
  config,
  boardId,
  sortedCols,
}: DropableColProps) {
  const sortedJobs =
    column.jobApplications?.sort((j1, j2) => j1.order - j2.order) || [];

  return (
    <Card className="h-fit shrink-0 shadow-md p-0 w-[85vw] md:w-130">
      <CardHeader className={`${config.color} text-white rounded-t-lg py-3`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {config.icon}
            <CardTitle className="text-white text-base font-semibold">
              {column.name}
            </CardTitle>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger className="hover:bg-white/10">
              <MoreVerticalIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem className="">
                <Button
                  className="hover:bg-red-200 hover:text-red-500 text-red-500"
                  variant="ghost"
                >
                  <ArchiveXIcon className=" h-4 w-4 mr-2"></ArchiveXIcon>
                  Delete
                </Button>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="space-y-2 pb-4 pt-4 bg-gray-50/50 min-h-100 rounded-b-lg">
        <CreateJopAppModal columnId={column._id} boardId={boardId} />
        {sortedJobs.map((job) => (
          <SortableJobsCard
            key={JSON.stringify(job._id)}
            job={job}
            columns={sortedCols}
          />
        ))}
      </CardContent>
    </Card>
  );
}

function SortableJobsCard({
  job,
  columns,
}: {
  job: IJobApplication;
  columns: IColumn[];
}) {
  return (
    <div>
      <JobApplicationCard job={job} columns={columns}></JobApplicationCard>
    </div>
  );
}
