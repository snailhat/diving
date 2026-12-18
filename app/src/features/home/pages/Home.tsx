import ContentBox from "@/shared/components/ContentBox";
import { Box, Button, Card, Stack, Typography } from "@mui/material";
import ScubaDivingIcon from "@mui/icons-material/ScubaDiving";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import WavesIcon from "@mui/icons-material/Waves";
import { useNavigate } from "react-router-dom";

const features = [
  {
    icon: ScubaDivingIcon,
    title: "Log Your Dives",
    description:
      "Record depth, duration, gas, temperature, visibility, buddy, and comments for every dive.",
  },
  {
    icon: LocationOnIcon,
    title: "Explore Locations",
    description:
      "Browse dive sites worldwide and see community-contributed conditions and stats.",
  },
  {
    icon: TrendingUpIcon,
    title: "Track Stats",
    description:
      "View totals, max depth, duration, gas usage, and personal dive milestones.",
  },
  {
    icon: WavesIcon,
    title: "Forecast Conditions",
    description:
      "Historical data powers condition forecasts so you know when to dive.",
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <ContentBox>
      <Stack spacing={4} sx={{ pt: 4, pb: 2 }}>
        <Card
          sx={{
            background: (theme) =>
              `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${theme.palette.primary.main}1a 100%)`,
            borderColor: "primary.main",
            p: { xs: 3, sm: 5 },
            textAlign: "center",
          }}
        >
          <Stack spacing={2}>
            <ScubaDivingIcon
              sx={{ fontSize: 64, color: "primary.main", mx: "auto" }}
            />
            <Typography variant="h3" component="h1" gutterBottom>
              Welcome to Diving App
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ maxWidth: 620, mx: "auto" }}
            >
              Log your dives, explore dive sites around the world, track your
              stats, and forecast conditions from community dive data.
            </Typography>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{ mt: 1, justifyContent: "center" }}
            >
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate("/new-dive")}
                sx={{ minWidth: { sm: 180 }, textTransform: "none" }}
              >
                Log a Dive
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => navigate("/locations")}
                sx={{ minWidth: { sm: 180 }, textTransform: "none" }}
              >
                Explore Locations
              </Button>
            </Stack>
          </Stack>
        </Card>

        <Box>
          <Typography variant="h5" component="h2" gutterBottom>
            What you can do
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(4, 1fr)",
              },
              gap: 2,
            }}
          >
            {features.map((feature) => (
              <Card
                key={feature.title}
                sx={{ p: 2.5, textAlign: "center", height: "100%" }}
              >
                <feature.icon
                  sx={{ fontSize: 40, color: "primary.main", mb: 1.5 }}
                />
                <Typography variant="h6" component="h3" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </Card>
            ))}
          </Box>
        </Box>
      </Stack>
    </ContentBox>
  );
}
