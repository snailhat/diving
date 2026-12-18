import {
  Divider,
  FacebookSignInButton,
  GoogleSignInButton,
  OAuthScreen,
  SignInAuthForm,
} from "@firebase-oss/ui-react";
import Box from "@mui/material/Box";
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
      <Box sx={{ py: 4, textAlign: "center" }}>
        <Typography variant="h5" component="h1" gutterBottom align="center">
          Welcome back
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Sign in to your Diving App account to log dives and explore locations
        </Typography>
        <SignInAuthForm onSignIn={handleSignIn} />
        <Box sx={{ my: 3 }}>
          <Divider />
        </Box>
        <GoogleSignInButton onSignIn={handleSignIn} />
        <FacebookSignInButton onSignIn={handleSignIn} />
      </Box>
    </ContentBox>
  );
}
