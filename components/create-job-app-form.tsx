'use client';

import React, { ChangeEvent, SyntheticEvent } from 'react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogHeader,
  DialogFooter,
  DialogClose,
} from './ui/dialog';
import { PlusIcon } from 'lucide-react';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useState } from 'react';
import { IAddJobState } from '@/types';
import { createJobApplication } from '@/lib/actions/job-applications';

type PropsType = {
  columnId: string;
  boardId: string;
};

const INITIAL_FORMSTATE: IAddJobState = {
  company: '',
  position: '',
  location: '',
  notes: '',
  salary: '',
  job_url: '',
  tags: '',
  description: '',
};
export default function CreateJopAppModal({ columnId, boardId }: PropsType) {
  const [formState, setFormState] = useState(INITIAL_FORMSTATE);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [isSubmiting, setIsSubiting] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const field = e.target.id;
    const value = e.target.value;
    setFormState({ ...formState, [field]: value });
  };

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    setIsSubiting(true);
    try {
      const res = await createJobApplication({
        ...formState,
        columnId,
        boardId,
      });

      if (!res.error) {
        setFormState(INITIAL_FORMSTATE);
        setModalIsOpen(false);
      } else {
        console.error('Failed to create job.', res.error);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsSubiting(false);
    }
  };
  return (
    <Dialog open={modalIsOpen} onOpenChange={setModalIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <PlusIcon />
          Create Job
        </Button>
      </DialogTrigger>
      <DialogContent className="min-h-[90vh]">
        <DialogHeader>
          <DialogTitle>Create a job application</DialogTitle>
          <DialogDescription>Track a new job applicattion</DialogDescription>
        </DialogHeader>
        <form
          className=" space-y-4 no-scrollbar -mx-4 max-h-[70vh] overflow-y-auto px-4"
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
                <Label htmlFor="job_url">Job URL</Label>
                <Input
                  id="job_url"
                  placeholder="Ex : https://joburl.com"
                  value={formState.job_url}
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
              <Button
                type="button"
                variant="outline"
                onClick={() => setFormState(INITIAL_FORMSTATE)}
              >
                Cancel
              </Button>
            </DialogClose>

            <Button type="submit" disabled={isSubmiting}>
              {isSubmiting ? 'Adding application...' : 'Add application'}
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
