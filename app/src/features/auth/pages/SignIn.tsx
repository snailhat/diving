import {
  Divider,
  FacebookSignInButton,
  GoogleSignInButton,
  OAuthScreen,
  SignInAuthForm,
} from "@firebase-oss/ui-react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ContentBox from "@/shared/components/ContentBox";
import Typography from "@mui/material/Typography";
import { useAuthState } from "@/features/auth/useAuthState";

export default function SignIn() {
  const navigate = useNavigate();
  const { user, isLoading } = useAuthState();
  const handleSignIn = () => navigate("/");

  // Already signed in — no need to show the sign-in form again
  useEffect(() => {
    if (!isLoading && user) {
      navigate("/", { replace: true });
    }
  }, [isLoading, user, navigate]);

  return (
    <ContentBox>
      <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
        <Card sx={{ maxWidth: 420, width: "100%", p: 3 }}>
          <Box sx={{ textAlign: "center" }}>
            <Typography variant="h5" component="h1" gutterBottom>
              Welcome back
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Sign in to your Diving App account to log dives and explore
              locations
            </Typography>
          </Box>
          <SignInAuthForm onSignIn={handleSignIn} />
          <Box sx={{ my: 3 }}>
            <Divider />
          </Box>
          <GoogleSignInButton onSignIn={handleSignIn} />
          <FacebookSignInButton onSignIn={handleSignIn} />
        </Card>
      </Box>
    </ContentBox>
  );
}
