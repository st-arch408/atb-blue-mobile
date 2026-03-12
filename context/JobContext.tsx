"use client";

import { createContext, useContext, useReducer, type ReactNode } from "react";
import type { Job, JobStatus } from "@/types";

interface JobState {
  jobs: Job[];
  currentJobId: string | null;
}

type JobAction =
  | { type: "SET_JOBS"; payload: Job[] }
  | { type: "ADD_JOB"; payload: Job }
  | { type: "SELECT_JOB"; payload: string }
  | { type: "UPDATE_JOB"; payload: Partial<Job> & { id: string } }
  | { type: "UPDATE_STATUS"; payload: { id: string; status: JobStatus } };

const initialState: JobState = {
  jobs: [],
  currentJobId: null,
};

function jobReducer(state: JobState, action: JobAction): JobState {
  switch (action.type) {
    case "SET_JOBS":
      return { ...state, jobs: action.payload };
    case "ADD_JOB":
      return { ...state, jobs: [action.payload, ...state.jobs] };
    case "SELECT_JOB":
      return { ...state, currentJobId: action.payload };
    case "UPDATE_JOB":
      return {
        ...state,
        jobs: state.jobs.map((job) =>
          job.id === action.payload.id ? { ...job, ...action.payload } : job
        ),
      };
    case "UPDATE_STATUS":
      return {
        ...state,
        jobs: state.jobs.map((job) =>
          job.id === action.payload.id
            ? { ...job, status: action.payload.status, updatedAt: new Date().toISOString() }
            : job
        ),
      };
    default:
      return state;
  }
}

interface JobContextType {
  state: JobState;
  dispatch: React.Dispatch<JobAction>;
  currentJob: Job | null;
}

const JobContext = createContext<JobContextType | null>(null);

export function JobProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(jobReducer, initialState);
  const currentJob = state.jobs.find((j) => j.id === state.currentJobId) || null;

  return (
    <JobContext.Provider value={{ state, dispatch, currentJob }}>
      {children}
    </JobContext.Provider>
  );
}

export function useJobs() {
  const context = useContext(JobContext);
  if (!context) throw new Error("useJobs must be used within JobProvider");
  return context;
}
