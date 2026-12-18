import { useState } from "react";
import {
  ColorScheme,
  InfoWindow,
  Map,
  Marker,
} from "@vis.gl/react-google-maps";
import { Box, Typography } from "@mui/material";
import type { LocationsProps } from "../types";

const MAP_CONTAINER_STYLE = {
  width: "100%",
  height: { xs: 320, sm: 420, md: 480 },
};

export default function LocationsMap({ locations }: LocationsProps) {
  const [hoveredLocationId, setHoveredLocationId] = useState<string | null>(
    null,
  );
  const hoveredLocation =
    locations.find((loc) => loc.id === hoveredLocationId) ?? null;

  return (
    <Box sx={MAP_CONTAINER_STYLE}>
      <Map
        style={{ width: "100%", height: "100%" }}
        colorScheme={ColorScheme.DARK}
        defaultCenter={{ lat: 54.5, lng: -3.0 }}
        defaultZoom={5}
        gestureHandling="greedy"
      >
        {locations.map((location) => (
          <Marker
            key={location.id}
            position={{
              lat: location.geopoint.latitude,
              lng: location.geopoint.longitude,
            }}
            onMouseOver={() => setHoveredLocationId(location.id)}
            onMouseOut={() =>
              setHoveredLocationId((prev) =>
                prev === location.id ? null : prev,
              )
            }
            title={`${location.name} — ${location.stats?.total_dives ?? 0} dives`}
          />
        ))}
        {hoveredLocation && (
          <InfoWindow
            position={{
              lat: hoveredLocation.geopoint.latitude,
              lng: hoveredLocation.geopoint.longitude,
            }}
            onCloseClick={() => setHoveredLocationId(null)}
            headerContent={
              <Typography variant="subtitle2">
                {hoveredLocation.name}
              </Typography>
            }
          >
            <Box
              component="ul"
              sx={{ m: 0, pl: 2, py: 0.5, fontSize: "0.75rem" }}
            >
              <li>Address: {hoveredLocation.address ?? "—"}</li>
              <li>Total dives: {hoveredLocation.stats?.total_dives ?? 0}</li>
            </Box>
          </InfoWindow>
        )}
      </Map>
    </Box>
  );
}
