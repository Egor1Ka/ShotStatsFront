import type { SavedSession, SessionSource, Zones } from "./types";
import {
  createSession as apiCreateSession,
  getSessions as apiGetSessions,
  getSessionById as apiGetSessionById,
  deleteSession as apiDeleteSession,
  type SessionsPage,
} from "./backend";

export type { SessionsPage };

export const saveSession = async (payload: {
  source: SessionSource;
  shots_made: number;
  shots_total: number;
  accuracy: number;
  zones: Zones;
}): Promise<SavedSession> => apiCreateSession(payload);

export const getSessions = (offset: number): Promise<SessionsPage> =>
  apiGetSessions(offset);

export const getSessionById = (id: string): Promise<SavedSession | null> =>
  apiGetSessionById(id);

export const deleteSession = (id: string): Promise<void> => apiDeleteSession(id);
