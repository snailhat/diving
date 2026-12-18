import {
  ColorScheme,
  InfoWindow,
  Map as GoogleMap,
  Marker,
} from "@vis.gl/react-google-maps";
import { Box, CircularProgress, Typography } from "@mui/material";
import { collection, getDocs } from "firebase/firestore";
import { useEffect, useMemo, useState } from "react";
import { db } from "@/firebase";
import { useUserDives } from "@/features/dives/hooks/useUserDives";
import type { LocationData, LocationWithId } from "@/features/locations/types";

interface DiveMarker {
  id: string;
  position: { lat: number; lng: number };
  diveNumber?: number | null;
  location: string;
  startTime?: unknown;
  duration?: number | null;
  maxDepth?: number | null;
  gasUsed?: number | null;
  temperature?: number | null;
  visibility?: number | null;
  buddy?: string | null;
  comments?: string | null;
}

const MAP_CONTAINER_STYLE = {
  width: "100%",
  height: { xs: 320, sm: 420, md: 480 },
};

export default function DivesMap() {
  const { dives, loading: divesLoading, formatTimestamp } = useUserDives();
  const [locations, setLocations] = useState<LocationWithId[]>([]);
  const [locationsLoading, setLocationsLoading] = useState(true);
  const [hoveredDiveId, setHoveredDiveId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    getDocs(collection(db, "locations"))
      .then((snapshot) => {
        if (cancelled) return;
        setLocations(
          snapshot.docs.map((doc) => ({
            id: doc.id,
            ...(doc.data() as LocationData),
          })),
        );
      })
      .catch((err) => console.error("Failed to load locations", err))
      .finally(() => {
        if (!cancelled) setLocationsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Resolve each dive's location name to a geopoint from the locations
  // collection, so dives can be plotted on the map.
  const markers: DiveMarker[] = useMemo(() => {
    const byName = new Map<string, { lat: number; lng: number }>(
      locations.map((loc) => [
        loc.name,
        { lat: loc.geopoint.latitude, lng: loc.geopoint.longitude },
      ]),
    );
    return dives
      .filter((dive) => dive.location && byName.has(dive.location))
      .map((dive) => ({
        id: dive.id,
        position: byName.get(dive.location!)!,
        diveNumber: dive.diveNumber,
        location: dive.location!,
        startTime: dive.startTime,
        duration: dive.duration,
        maxDepth: dive.maxDepth,
        gasUsed: dive.gasUsed,
        temperature: dive.temperature,
        visibility: dive.visibility,
        buddy: dive.buddy,
        comments: dive.comments,
      }));
  }, [dives, locations]);

  const hoveredDive = markers.find((m) => m.id === hoveredDiveId) ?? null;
  const loading = divesLoading || locationsLoading;

  return (
    <Box sx={MAP_CONTAINER_STYLE}>
      {loading ? (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            gap: 1,
          }}
        >
          <CircularProgress />
          <Typography variant="body2" color="text.secondary">
            Loading dives...
          </Typography>
        </Box>
      ) : (
        <GoogleMap
          style={{ width: "100%", height: "100%" }}
          colorScheme={ColorScheme.DARK}
          defaultCenter={{ lat: 54.5, lng: -3.0 }}
          defaultZoom={5}
          gestureHandling="greedy"
        >
          {markers.map((dive) => (
            <Marker
              key={dive.id}
              position={dive.position}
              onMouseOver={() => setHoveredDiveId(dive.id)}
              onMouseOut={() =>
                setHoveredDiveId((prev) => (prev === dive.id ? null : prev))
              }
              title={`Dive #${dive.diveNumber ?? "—"} at ${dive.location}`}
            />
          ))}
          {hoveredDive && (
            <InfoWindow
              position={hoveredDive.position}
              onCloseClick={() => setHoveredDiveId(null)}
              headerContent={
                <Typography variant="subtitle2">
                  Dive #{hoveredDive.diveNumber ?? "—"} — {hoveredDive.location}
                </Typography>
              }
            >
              <Box
                component="ul"
                sx={{ m: 0, pl: 2, py: 0.5, fontSize: "0.75rem" }}
              >
                <li>Date: {formatTimestamp(hoveredDive.startTime)}</li>
                <li>Max depth: {hoveredDive.maxDepth ?? "—"} m</li>
                <li>Duration: {hoveredDive.duration ?? "—"} min</li>
                <li>Gas used: {hoveredDive.gasUsed ?? "—"} bar</li>
                <li>Temp: {hoveredDive.temperature ?? "—"} °C</li>
                <li>Visibility: {hoveredDive.visibility ?? "—"} m</li>
                <li>Buddy: {hoveredDive.buddy ?? "—"}</li>
                {hoveredDive.comments && <li>“{hoveredDive.comments}”</li>}
              </Box>
            </InfoWindow>
          )}
        </GoogleMap>
      )}
    </Box>
  );
}
