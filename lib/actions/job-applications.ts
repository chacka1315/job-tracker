'use server';

import { IAddJobState } from '@/types';
import { getSession } from '../auth/auth';
import connectDB from '../db';
import { Board, Column, JobApplication } from '../models';
import { revalidatePath } from 'next/cache';
import jobApplication from '../models/job-application';

interface ICreateJobData extends IAddJobState {
  columnId: string;
  boardId: string;
}

export async function createJobApplication(data: ICreateJobData) {
  const session = await getSession();

  if (!session?.user) {
    return { error: 'Unauthorized' };
  }

  const { company, position, columnId, boardId, tags } = data;
  await connectDB();

  if (!company || !position || !columnId || !boardId) {
    return { error: 'Missing required fields.' };
  }

  const board = await Board.findOne({
    _id: boardId,
    userId: session.user.id,
  });

  if (!board) {
    return { error: 'Board not found' };
  }

  const boardColumns: string[] = JSON.parse(JSON.stringify(board.columns));

  if (!boardColumns.includes(columnId)) {
    return { error: 'Column not found.' };
  }

  const maxOrder = (await JobApplication.findOne({ columnId })
    .sort({ order: -1 })
    .select('order')
    .lean()) as { order: number } | null;

  const formatedTags = tags
    .split(',')
    .map((t) => t.trim())
    .filter((t) => !!t);

  const createdJob = await JobApplication.create({
    ...data,
    tags: formatedTags,
    appliedDate: new Date(),
    userId: session.user.id,
    order: maxOrder ? maxOrder.order + 1 : 0,
    jobUrl: data.job_url,
  });

  await Column.findByIdAndUpdate(columnId, {
    $push: { jobApplications: createdJob._id },
  });

  revalidatePath('/dashboard');
  return { data: JSON.parse(JSON.stringify(createdJob)) };
}

export async function updateJobApplication(
  id: string,
  updates: {
    company?: string;
    position?: string;
    location?: string;
    notes?: string;
    salary?: string;
    jobUrl?: string;
    tags?: string[];
    description?: string;
    columnId?: string;
    order?: number;
  },
) {
  const session = await getSession();

  if (!session?.user) {
    return { error: 'Unauthorized' };
  }

  const jobApp = await JobApplication.findById(id);

  if (!jobApp) {
    return { error: 'Job application not found.' };
  }

  if (jobApp.userId !== session.user.id) {
    return { error: 'Unauthorized' };
  }

  const { columnId, order, ...otherUpdates } = updates;

  const updatesToApply: Partial<{
    company: string;
    position: string;
    location: string;
    notes: string;
    salary: string;
    jobUrl: string;
    tags: string[];
    description: string;
    columnId: string;
    order: number;
  }> = otherUpdates;

  const currentColumnId = jobApp.columnId.toString();
  const newColumnId = columnId?.toString();

  const isMovingToDifferentColumn =
    newColumnId && newColumnId !== currentColumnId;

  if (isMovingToDifferentColumn) {
    await Column.findByIdAndUpdate(currentColumnId, {
      $pull: { jobApplications: id },
    });

    const jobsInTargetedColumn = await JobApplication.find({
      columnId: newColumnId,
      _id: { $ne: id },
    })
      .sort({ order: -1 })
      .lean();

    let newOrderValue: number;

    if (order) {
      newOrderValue = order * 100;

      const jobsThatNeedToShift = jobsInTargetedColumn.slice(order);
      for (const job of jobsThatNeedToShift) {
        await JobApplication.findByIdAndUpdate(job._id, {
          $set: { order: job.order + 100 },
        });
      }
    } else {
      if (jobsInTargetedColumn.length > 0) {
        const lastJobOrder =
          jobsInTargetedColumn[jobsInTargetedColumn.length - 1].order || 0;
        newOrderValue = lastJobOrder + 100;
      } else {
        newOrderValue = 0;
      }
    }
    updatesToApply.columnId = newColumnId;
    updatesToApply.order = newOrderValue;

    await Column.findByIdAndUpdate(newColumnId, {
      $push: { jobApplications: id },
    });
  } else if (order) {
    const otherJobsInColumn = await JobApplication.find({
      columnId: currentColumnId,
      _id: { $ne: id },
    })
      .sort({ order: 1 })
      .lean();

    const currrentJobOrder = jobApp.order || 0;
    const currentPositionIndex = otherJobsInColumn.findIndex(
      (job) => job.order > currrentJobOrder,
    );

    const oldPositionIndex =
      currentPositionIndex === otherJobsInColumn.length - 1
        ? otherJobsInColumn.length
        : currentPositionIndex;

    const newOrderValue = order * 100;

    if (order < oldPositionIndex) {
      const jobsToShiftDown = otherJobsInColumn.slice(order, oldPositionIndex);

      for (const job of jobsToShiftDown) {
        await JobApplication.findByIdAndUpdate(job._id, {
          $set: { order: job.order + 100 },
        });
      }
    } else if (order > oldPositionIndex) {
      const jobsToShiftUp = otherJobsInColumn.slice(oldPositionIndex, order);
      for (const job of jobsToShiftUp) {
        const newOrder = Math.max(0, job.order - 100);

        await JobApplication.findByIdAndUpdate(job._id, {
          $set: { order: newOrder },
        });
      }
    }

    updatesToApply.order = newOrderValue;
  }

  const updated = await JobApplication.findByIdAndUpdate(id, updatesToApply, {
    new: true,
  });

  revalidatePath('/dashboard');
  return { data: JSON.parse(JSON.stringify(updated)) };
}

export async function deleteJobApplication(jobId: string) {
  const session = await getSession();

  if (!session?.user) {
    return { error: 'Unauthorized' };
  }
  const existingJob = await JobApplication.findById(jobId);

  if (!existingJob) {
    return { error: 'Job application not found.' };
  }

  if (existingJob.userId !== session.user.id) {
    return { error: 'Unauthorized' };
  }

  await Column.findByIdAndUpdate(existingJob.columnId, {
    $pull: { jobApplications: jobId },
  });

  await JobApplication.deleteOne({ _id: jobId });

  revalidatePath('/dashboard');
  return { success: true };
}
