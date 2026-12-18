import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/firebase";

interface Dive {
  id: string;
  diveNumber?: number | null;
  location?: string | null;
  startTime?: unknown;
  duration?: number | null;
  maxDepth?: number | null;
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

export default function DivesTable() {
  const [dives, setDives] = useState<Dive[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      try {
        const snapshot = await getDocs(collection(db, "dives"));
        const rows: Dive[] = snapshot.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            diveNumber: data.diveNumber ?? null,
            location: data.location ?? null,
            startTime: data.startTime ?? null,
            duration: data.duration ?? null,
            maxDepth: data.maxDepth ?? null,
            temperature: data.temperature ?? null,
            visibility: data.visibility ?? null,
            buddy: data.buddy ?? null,
            comments: data.comments ?? null,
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
  }, []);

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
            <TableCell align="right">Duration</TableCell>
            <TableCell align="right">Max Depth</TableCell>
            <TableCell align="right">Temp</TableCell>
            <TableCell align="right">Visibility</TableCell>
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
              <TableCell align="right">{dive.duration ?? "—"}</TableCell>
              <TableCell align="right">{dive.maxDepth ?? "—"} m</TableCell>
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
