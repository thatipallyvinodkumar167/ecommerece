import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      50: "#e6ece8",
      100: "#ccdad1",
      200: "#99b4a4",
      300: "#668f76",
      400: "#336949",
      main: "#00441B", // primary-500
      600: "#003d18",
      700: "#003616",
      800: "#003013",
      900: "#002910",
      950: "#00220e",
    },
    secondary: {
      main: "#D4AF37", // using gold-like color for accents
    },
    warning: {
      main: "#D4AF37",
    },
    background: {
      default: "#ffffff",
      paper: "#ffffff",
    },
    text: {
      primary: "#002910",
      secondary: "#336949",
    },
  },
  typography: {
    fontFamily: "'Roboto', sans-serif",
  },
});

export default theme;
