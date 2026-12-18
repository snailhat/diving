import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { CircularProgress } from "@mui/material";
import { useUserDives } from "@/features/dives/hooks/useUserDives";

export default function DivesTable() {
  const { dives, loading, formatTimestamp } = useUserDives();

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
