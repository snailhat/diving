import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import LogoutIcon from "@mui/icons-material/Logout";
import ScubaDivingIcon from "@mui/icons-material/ScubaDiving";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { useLocation, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "@/firebase";
import { useAuthState } from "@/features/auth/useAuthState";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Dives", path: "/dives" },
  { label: "Locations", path: "/locations" },
];

export default function TopNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isLoading } = useAuthState();

  if (isLoading) return null;

  const handleLogout = () => {
    signOut(auth).then(() => navigate("/login"));
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        sx={{
          background: (theme) =>
            `linear-gradient(90deg, ${theme.palette.background.paper} 0%, ${theme.palette.primary.main}1a 100%)`,
          boxShadow: (theme) => theme.shadows[2],
          borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
        }}
      >
        <Toolbar>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <ScubaDivingIcon
              sx={{
                color: (theme) => theme.palette.primary.main,
                width: 28,
                height: 28,
              }}
            />
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Diving App
            </Typography>
          </Box>

          <Box
            sx={{
              display: { xs: "none", sm: "flex" },
              gap: 0.5,
              ml: 2,
            }}
          >
            {navItems.map((item) => (
              <Button
                key={item.path}
                color={location.pathname === item.path ? "primary" : "inherit"}
                variant={location.pathname === item.path ? "contained" : "text"}
                size="small"
                onClick={() => navigate(item.path)}
                sx={{
                  textTransform: "none",
                  fontWeight: 500,
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          {user ? (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Chip
                icon={<AccountCircleIcon fontSize="small" />}
                label={user.email ?? "Signed in"}
                size="small"
                variant="outlined"
                sx={{
                  fontWeight: 500,
                  borderColor: (theme) => theme.palette.divider,
                }}
              />
              <IconButton
                onClick={handleLogout}
                aria-label="Logout"
                size="small"
              >
                <LogoutIcon />
              </IconButton>
            </Box>
          ) : (
            <Button
              color="inherit"
              href="/login"
              sx={{ textTransform: "none" }}
            >
              Login
            </Button>
          )}
        </Toolbar>
      </AppBar>
    </Box>
  );
}
