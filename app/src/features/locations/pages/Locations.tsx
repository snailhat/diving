import { db } from "@/firebase";
import ContentBox from "@/shared/components/ContentBox";
import MapToggle from "@/shared/components/MapToggle";
import { collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Box, Card, Stack, Typography } from "@mui/material";
import CircularProgress from "@mui/material/CircularProgress";
import { useNavigate } from "react-router-dom";
import LocationsMap from "../components/LocationsMap";
import LocationsTable from "../components/LocationsTable";
import type { LocationData, LocationWithId } from "../types";

async function getLocations(): Promise<LocationWithId[]> {
  const querySnapshot = await getDocs(collection(db, "locations"));
  return querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as LocationData),
  }));
}

export default function Locations() {
  const navigate = useNavigate();
  const [showMap, setShowMap] = useState(false);
  const [locations, setLocations] = useState<LocationWithId[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLocations()
      .then(setLocations)
      .finally(() => setLoading(false));
  }, []);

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
              Locations
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Browse dive sites around the world
            </Typography>
          </Stack>
        </Stack>

        <Card sx={{ p: { xs: 1.5, sm: 2 } }}>
          <Stack spacing={2}>
            <MapToggle showMap={showMap} setShowMap={setShowMap} />
            {loading ? (
              <Box sx={{ py: 4, textAlign: "center", flex: 1 }}>
                <CircularProgress sx={{ mx: "auto", mb: 1 }} />
                <Typography variant="body2" color="text.secondary">
                  Loading locations...
                </Typography>
              </Box>
            ) : locations.length === 0 ? (
              <Box sx={{ py: 4, textAlign: "center", flex: 1 }}>
                <Typography variant="body1" color="text.secondary">
                  No locations yet — add your first dive site.
                </Typography>
              </Box>
            ) : showMap ? (
              <LocationsMap locations={locations} />
            ) : (
              <LocationsTable locations={locations} />
            )}
          </Stack>
        </Card>
      </Stack>
    </ContentBox>
  );
}
