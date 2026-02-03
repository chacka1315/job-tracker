'use client';

import { IColumn } from '@/lib/models/models.types';
import { IJobApplication } from '@/lib/models/models.types';
import React from 'react';
import { Card, CardContent } from './ui/card';
import {
  ExternalLinkIcon,
  MoreVerticalIcon,
  EditIcon,
  ArchiveXIcon,
  Building2Icon,
  HandCoinsIcon,
  LocateIcon,
  MapPinIcon,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Button } from './ui/button';
import UpdateJopAppModal from './update-job-app-form';
import { useState } from 'react';
import {
  deleteJobApplication,
  updateJobApplication,
} from '@/lib/actions/job-applications';

export default function JobApplicationCard({
  job,
  columns,
}: {
  job: IJobApplication;
  columns: IColumn[];
}) {
  const handleMove = async (newColumnId: string) => {
    try {
      const res = await updateJobApplication(job._id, {
        columnId: newColumnId,
      });
    } catch (error) {
      console.error('Failed to move job application', error);
    }
  };

  const [isEditing, setIsEditing] = useState(false);

  const handleDelete = async () => {
    try {
      const res = await deleteJobApplication(job._id);

      if (res.error) {
        console.error('Failed de delete job.');
      }
    } catch (error) {
      console.error('Failed to delete the job:', error);
    }
  };
  return (
    <>
      <Card className="cursor-pointer transition-shadow hover:shadow-none relative">
        <CardContent className="px-4 py-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-md mb-1">{job.position}</h3>
              <p className="text-sm text-black mb-2 flex items-center gap-2">
                <Building2Icon className="h-4 w-4" /> {job.company}
              </p>
              {job.salary && (
                <p className=" mb-2 text-sm flex items-center gap-2">
                  <HandCoinsIcon className="h-4 w-4" />
                  {job.salary}
                </p>
              )}

              {job.location && (
                <p className=" mb-2 text-sm flex items-center gap-2">
                  <MapPinIcon className="h-4 w-4" />
                  {job.location}
                </p>
              )}
              {job.description && (
                <p className="text-sm text-muted-foreground mb-2">
                  {job.description}
                </p>
              )}

              {job.tags && job.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {job.tags?.map((tag, index) => (
                    <span
                      key={index}
                      className="py-1 px-2 text-sm rounded-4xl bg-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              {job.notes && (
                <p className="mb-4 text-xs text-muted-foreground">
                  {job.notes}
                </p>
              )}

              {job.jobUrl && (
                <a
                  href={job.jobUrl}
                  target="_blank"
                  rel="noopener noreferrer "
                  className="hover:text-primary"
                >
                  <ExternalLinkIcon className="h-4 w-4" />
                </a>
              )}
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant={'ghost'} size={'icon'}>
                  <MoreVerticalIcon />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setIsEditing(true)}>
                  <Button variant={'ghost'}>
                    <EditIcon /> Edit
                  </Button>
                </DropdownMenuItem>
                {columns.length > 1 &&
                  columns
                    .filter((col) => col._id !== job.columnId)
                    .map((col) => (
                      <DropdownMenuItem
                        key={col._id.toString()}
                        onClick={() => handleMove(col._id)}
                      >
                        Move to {col.name}
                      </DropdownMenuItem>
                    ))}
                <DropdownMenuItem className="p-0" onClick={handleDelete}>
                  <div className=" w-full hover:bg-red-200 rounded-sm">
                    <Button
                      variant={'ghost'}
                      className=" text-red-500 hover:text-red-500 hover:bg-transparent"
                    >
                      <ArchiveXIcon className="text-red-500"></ArchiveXIcon>
                      Delete
                    </Button>
                  </div>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardContent>
      </Card>
      <UpdateJopAppModal
        jobToUpdate={job}
        setIsOpen={setIsEditing}
        isOpen={isEditing}
      />
    </>
  );
}
