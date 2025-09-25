import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface Log {
  id: string;
  type: "login" | "logout" | "navigate" | "update" | "delete";
  message: string;
  timestamp: string;
}

interface LogsState {
  items: Log[];
}

const initialState: LogsState = {
  items: [],
};

const logsSlice = createSlice({
  name: "logs",
  initialState,
  reducers: {
    addLog: (state, action: PayloadAction<Omit<Log, "id" | "timestamp">>) => {
      state.items.push({
        id: Date.now().toString(),
        timestamp: new Date().toLocaleString(),
        ...action.payload,
      });
    },
    clearLogs: (state) => {
      state.items = [];
    },
  },
});

export const { addLog, clearLogs } = logsSlice.actions;
export default logsSlice.reducer;
