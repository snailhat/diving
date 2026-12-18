import { FirebaseUIProvider } from "@firebase-oss/ui-react";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { APIProvider } from "@vis.gl/react-google-maps";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import SignIn from "./features/auth/pages/SignIn";
import Dives from "./features/dives/pages/Dives";
import NewDive from "./features/dives/pages/NewDive";
import Home from "./features/home/pages/Home";
import Locations from "./features/locations/pages/Locations";
import { ui } from "./firebase";
import "./index.css";
import BottomNav from "./shared/components/BottomNav";
import TopNav from "./shared/components/TopNav";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#14b8a6",
      contrastText: "#052e2b",
    },
    secondary: {
      main: "#fbbf24",
      contrastText: "#3b2f05",
    },
    background: {
      default: "#020617",
      paper: "#0f172a",
    },
    divider: "rgba(148, 163, 184, 0.15)",
    text: {
      primary: "#f1f5f9",
      secondary: "#94a3b8",
    },
  },
  shape: {
    borderRadius: 16,
  },
  typography: {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  components: {
    MuiAppBar: {
      defaultProps: {
        color: "transparent",
        elevation: 0,
      },
    },
    MuiCard: {
      defaultProps: {
        variant: "outlined",
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
    },
  },
});

export function App() {
  return (
    <FirebaseUIProvider ui={ui}>
      <APIProvider apiKey="">
        <ThemeProvider theme={darkTheme}>
          <BrowserRouter>
            <TopNav />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/locations" element={<Locations />} />
              <Route path="/dives" element={<Dives />} />
              <Route path="/new-dive" element={<NewDive />} />
              <Route path="/login" element={<SignIn />} />
            </Routes>
            <CssBaseline />

            <BottomNav />
          </BrowserRouter>
        </ThemeProvider>
      </APIProvider>
    </FirebaseUIProvider>
  );
}

export default App;
