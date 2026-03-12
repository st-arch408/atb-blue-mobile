"use client";

import {
  createContext,
  useContext,
  useReducer,
  type ReactNode,
} from "react";
import type {
  Address,
  BidPerfectReport,
  Build,
  MarkupConfig,
  Proposal,
  TierKey,
} from "@/types";

interface ProposalState {
  address: Address | null;
  report: BidPerfectReport | null;
  builds: { good: Build; better: Build; best: Build } | null;
  markup: MarkupConfig;
  proposal: Proposal | null;
  selectedTier: TierKey | null; // homeowner selection
}

type ProposalAction =
  | { type: "SET_ADDRESS"; payload: Address }
  | { type: "SET_REPORT"; payload: BidPerfectReport }
  | { type: "SET_BUILDS"; payload: { good: Build; better: Build; best: Build } }
  | { type: "UPDATE_BUILD"; payload: { tier: TierKey; build: Partial<Build> } }
  | { type: "SET_MARKUP"; payload: Partial<MarkupConfig> }
  | { type: "SET_PROPOSAL"; payload: Proposal }
  | { type: "SELECT_TIER"; payload: TierKey }
  | { type: "RESET" };

const defaultMarkup: MarkupConfig = {
  laborPerSquare: 75,
  overheadPercent: 10,
  profitMarginPercent: 15,
  itemMarkups: {},
};

const initialState: ProposalState = {
  address: null,
  report: null,
  builds: null,
  markup: defaultMarkup,
  proposal: null,
  selectedTier: null,
};

function proposalReducer(
  state: ProposalState,
  action: ProposalAction
): ProposalState {
  switch (action.type) {
    case "SET_ADDRESS":
      return { ...state, address: action.payload };
    case "SET_REPORT":
      return { ...state, report: action.payload };
    case "SET_BUILDS":
      return { ...state, builds: action.payload };
    case "UPDATE_BUILD":
      if (!state.builds) return state;
      return {
        ...state,
        builds: {
          ...state.builds,
          [action.payload.tier]: {
            ...state.builds[action.payload.tier],
            ...action.payload.build,
          },
        },
      };
    case "SET_MARKUP":
      return { ...state, markup: { ...state.markup, ...action.payload } };
    case "SET_PROPOSAL":
      return { ...state, proposal: action.payload };
    case "SELECT_TIER":
      return { ...state, selectedTier: action.payload };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

interface ProposalContextType {
  state: ProposalState;
  dispatch: React.Dispatch<ProposalAction>;
}

const ProposalContext = createContext<ProposalContextType | null>(null);

export function ProposalProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(proposalReducer, initialState);

  return (
    <ProposalContext.Provider value={{ state, dispatch }}>
      {children}
    </ProposalContext.Provider>
  );
}

export function useProposal() {
  const context = useContext(ProposalContext);
  if (!context)
    throw new Error("useProposal must be used within ProposalProvider");
  return context;
}
