import ContentBox from "@/shared/components/ContentBox";
import MapToggle from "@/shared/components/MapToggle";
import { useState } from "react";
import DivesMap from "../components/DivesMap";
import DivesTable from "../components/DivesTable";
import { Card, Stack, Typography, Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useNavigate } from "react-router-dom";

export default function Dives() {
  const [showMap, setShowMap] = useState(false);
  const navigate = useNavigate();

  return (
    <ContentBox>
      <Stack spacing={3} sx={{ pt: 2 }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <Stack spacing={0.5}>
            <Typography variant="h4" component="h1" gutterBottom>
              My Dives
            </Typography>
            <Typography variant="body1" color="text.secondary">
              View and manage your dive log
            </Typography>
          </Stack>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => navigate("/new-dive")}
            sx={{ textTransform: "none", whiteSpace: "nowrap" }}
          >
            Log a Dive
          </Button>
        </Stack>

        <Card sx={{ p: { xs: 1.5, sm: 2 } }}>
          <Stack spacing={2}>
            <MapToggle showMap={showMap} setShowMap={setShowMap} />
            {!showMap && <DivesTable />}
            {showMap && <DivesMap />}
          </Stack>
        </Card>
      </Stack>
    </ContentBox>
  );
}
