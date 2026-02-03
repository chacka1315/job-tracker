'use client';

import React, { ChangeEvent, SyntheticEvent } from 'react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogHeader,
  DialogFooter,
  DialogClose,
} from './ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useState } from 'react';
import { updateJobApplication } from '@/lib/actions/job-applications';
import { IJobApplication } from '@/lib/models/models.types';

type PropsType = {
  jobToUpdate: IJobApplication;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isOpen: boolean;
};

export default function UpdateJopAppModal({
  jobToUpdate,
  setIsOpen,
  isOpen,
}: PropsType) {
  const formatedJob = {
    company: jobToUpdate.company,
    position: jobToUpdate.position,
    location: jobToUpdate.location || '',
    notes: jobToUpdate.notes || '',
    salary: jobToUpdate.salary || '',
    jobUrl: jobToUpdate.jobUrl || '',
    columnId: jobToUpdate.columnId || '',
    tags: jobToUpdate.tags?.join(', ') || '',
    description: jobToUpdate.description || '',
  };

  const [formState, setFormState] = useState(formatedJob);
  const [isSubmiting, setIsSubmiting] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const field = e.target.id;
    const value = e.target.value;
    setFormState({ ...formState, [field]: value });
  };

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    setIsSubmiting(true);
    try {
      const formatedTags = formState.tags
        ?.split(',')
        .map((t) => t.trim())
        .filter((t) => !!t);
      const res = await updateJobApplication(jobToUpdate._id, {
        ...formState,
        tags: formatedTags,
      });

      if (!res.error) {
        setIsOpen(false);
      } else {
        console.error('Failed to update job.', res.error);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsSubmiting(false);
    }
  };
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Update a job application</DialogTitle>
          <DialogDescription>
            Track an updated job applicattion
          </DialogDescription>
        </DialogHeader>
        <form
          className=" space-y-4 no-scrollbar -mx-4 max-h-[50vh] overflow-y-auto px-4"
          onSubmit={handleSubmit}
        >
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FieldWrapper>
                <Label htmlFor="company">
                  Company <RequiredSymbol />
                </Label>
                <Input
                  id="company"
                  value={formState.company}
                  onChange={handleChange}
                  required
                />
              </FieldWrapper>
              <FieldWrapper>
                <Label htmlFor="position">
                  Position <RequiredSymbol />
                </Label>
                <Input
                  id="position"
                  value={formState.position}
                  onChange={handleChange}
                  required
                />
              </FieldWrapper>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <FieldWrapper>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={formState.location}
                  onChange={handleChange}
                />
              </FieldWrapper>
              <FieldWrapper>
                <Label htmlFor="salary">Salary</Label>
                <Input
                  id="salary"
                  placeholder="Ex : $100k - $150k"
                  value={formState.salary}
                  onChange={handleChange}
                />
              </FieldWrapper>
            </div>
            <div className="space-y-4">
              <FieldWrapper>
                <Label htmlFor="jobUrl">Job URL</Label>
                <Input
                  id="jobUrl"
                  placeholder="Ex : https://joburl.com"
                  value={formState.jobUrl}
                  onChange={handleChange}
                ></Input>
              </FieldWrapper>
              <FieldWrapper>
                <Label htmlFor="tags">Tags (comma-separated)</Label>
                <Input
                  id="tags"
                  placeholder="Ex: Rust, React, Tailwind, Hign pay"
                  value={formState.tags}
                  onChange={handleChange}
                ></Input>
              </FieldWrapper>
              <FieldWrapper>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Small description of the role..."
                  value={formState.description}
                  onChange={handleChange}
                  rows={3}
                ></Textarea>
              </FieldWrapper>
              <FieldWrapper>
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  value={formState.notes}
                  onChange={handleChange}
                ></Textarea>
              </FieldWrapper>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>

            <Button type="submit" disabled={isSubmiting}>
              {isSubmiting ? 'Updating application...' : 'Update application'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function FieldWrapper({ children }: { children: React.ReactNode }) {
  return <section className="space-y-2">{children}</section>;
}

function RequiredSymbol() {
  return (
    <span className="text-red-500" aria-hidden="true">
      *
    </span>
  );
}
