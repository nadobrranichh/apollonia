import { type Theme } from "@mui/material/styles";

export const secondaryFont = {
  fontFamily: "Montserrat, Arial",
};

export const pageTitleStyle = {
  fontWeight: 500,
  fontSize: "2.5rem",
  textTransform: "uppercase",
  marginBottom: "1.25rem",
  fontFamily: "Times New Roman",
};

export const captionStyles = {
  ...secondaryFont,
  fontStyle: "normal",
  fontSize: "0.7rem",
  color: (theme: Theme) =>
    theme.palette.grey[theme.palette.mode === "light" ? 600 : 300],
};

export const servicePriceStyles = {
  ...secondaryFont,
  textAlign: "end",
  color: (theme: Theme) =>
    theme.palette.mode === "light" ? "secondary.dark" : "secondary.light",
  fontWeight: "bold",
};

export const descriptionStyles = {
  fontSize: "1rem",
  fontStyle: "italic",
};
