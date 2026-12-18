import { collection, getDocs, query, where } from "firebase/firestore";
import { useAuthState } from "@/features/auth/useAuthState";
import { db } from "@/firebase";
import { useEffect, useState } from "react";

interface Dive {
  id: string;
  diveNumber?: number | null;
  location?: string | null;
  startTime?: unknown;
  endTime?: unknown;
  duration?: number | null;
  maxDepth?: number | null;
  gasIn?: number | null;
  gasOut?: number | null;
  gasUsed?: number | null;
  temperature?: number | null;
  visibility?: number | null;
  buddy?: string | null;
  comments?: string | null;
}

function formatTimestamp(v: unknown): string {
  if (v == null) return "—";
  if (typeof (v as { toDate?: () => Date }).toDate === "function") {
    return (v as { toDate: () => Date }).toDate().toLocaleString(undefined, {
      dateStyle: "short",
      timeStyle: "short",
    });
  }
  return String(v);
}

function timeValue(v: unknown): number | null {
  if (v == null) return null;
  if (typeof (v as { toDate?: () => Date }).toDate === "function") {
    return (v as { toDate: () => Date }).toDate().getTime();
  }
  const d = new Date(v as string | number);
  return isNaN(d.getTime()) ? null : d.getTime();
}

function combineDateTime(dateVal: unknown, timeVal: unknown): unknown {
  if (!dateVal) return null;
  const dateStr = String(dateVal);
  const timeStr = timeVal ? String(timeVal) : "00:00";
  return new Date(`${dateStr}T${timeStr}`);
}

export function useUserDives() {
  const [dives, setDives] = useState<Dive[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuthState();

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      if (!user) {
        if (!cancelled) setDives([]);
        if (!cancelled) setLoading(false);
        return;
      }

      try {
        const q = query(collection(db, "dives"), where("user", "==", user.uid));
        const snapshot = await getDocs(q);
        const rows: Dive[] = snapshot.docs.map((doc) => {
          const data = doc.data();
          const startTime = combineDateTime(data.date, data.time_in);
          const endTime = combineDateTime(data.date, data.time_out);
          return {
            id: doc.id,
            diveNumber: data.diveNumber ?? null,
            location: data.location ?? null,
            startTime,
            endTime,
            duration: data.duration ?? null,
            maxDepth: data.depth ?? data.maxDepth ?? null,
            gasIn: data.gas_in ?? data.gasIn ?? null,
            gasOut: data.gas_out ?? data.gasOut ?? null,
            gasUsed: data.gas_used ?? data.gasUsed ?? null,
            temperature: data.temperature ?? null,
            visibility: data.visibility ?? null,
            buddy: data.buddy ?? null,
            comments: data.comment ?? data.comments ?? null,
          };
        });

        rows.sort(
          (a, b) =>
            (timeValue(b.startTime) ?? 0) - (timeValue(a.startTime) ?? 0),
        );

        if (!cancelled) setDives(rows);
      } catch (err) {
        console.error("Failed to load dives", err);
        if (!cancelled) setDives([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [user?.uid]);

  return { dives, loading, formatTimestamp };
}
