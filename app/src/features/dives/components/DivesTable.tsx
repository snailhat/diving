import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/firebase";
import { useAuthState } from "@/features/auth/useAuthState";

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
  // Format: "YYYY-MM-DD HH:MM"
  return new Date(`${dateStr}T${timeStr}`);
}

export default function DivesTable() {
  const [dives, setDives] = useState<Dive[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, isLoading } = useAuthState();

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
          // Map actual DB fields to expected fields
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

  if (loading) return <CircularProgress sx={{ m: 2 }} />;
  if (dives.length === 0) return <div>No dives yet — log your first dive.</div>;

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 750 }} aria-label="dives table">
        <TableHead>
          <TableRow>
            <TableCell>Dive #</TableCell>
            <TableCell>Location</TableCell>
            <TableCell>Date</TableCell>
            <TableCell>End</TableCell>
            <TableCell align="right">Duration</TableCell>
            <TableCell align="right">Max Depth</TableCell>
            <TableCell align="right">Gas In</TableCell>
            <TableCell align="right">Gas Out</TableCell>
            <TableCell align="right">Gas Used</TableCell>
            <TableCell align="right">Temp</TableCell>
            <TableCell align="right">Vis</TableCell>
            <TableCell>Buddy</TableCell>
            <TableCell>Comments</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {dives.map((dive) => (
            <TableRow key={dive.id}>
              <TableCell component="th" scope="row">
                {dive.diveNumber ?? "—"}
              </TableCell>
              <TableCell>{dive.location ?? "—"}</TableCell>
              <TableCell>{formatTimestamp(dive.startTime)}</TableCell>
              <TableCell>{formatTimestamp(dive.endTime)}</TableCell>
              <TableCell align="right">{dive.duration ?? "—"}</TableCell>
              <TableCell align="right">{dive.maxDepth ?? "—"} m</TableCell>
              <TableCell align="right">{dive.gasIn ?? "—"}</TableCell>
              <TableCell align="right">{dive.gasOut ?? "—"}</TableCell>
              <TableCell align="right">{dive.gasUsed ?? "—"}</TableCell>
              <TableCell align="right">{dive.temperature ?? "—"} °C</TableCell>
              <TableCell align="right">{dive.visibility ?? "—"} m</TableCell>
              <TableCell>{dive.buddy ?? "—"}</TableCell>
              <TableCell>{dive.comments ?? "—"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
