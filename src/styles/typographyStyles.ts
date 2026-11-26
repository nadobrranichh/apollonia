import { alpha, type Theme } from "@mui/material/styles";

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
  color: (theme: Theme) =>
    theme.palette.mode === "light" ? "secondary.dark" : "secondary.light",
  fontWeight: "bold",
  fontSize: "1.7rem",
  lineHeight: 1,
};

export const priceCommentStyles = {
  ...secondaryFont,
  fontWeight: "bold",
  lineHeight: 1,
  fontSize: { xs: "0.9rem", sm: "1rem" },
  textAlign: "center",
  width: "100%",
  color: (theme: Theme) =>
    theme.palette.mode === "light" ? "secondary.dark" : "secondary.light",
  bgcolor: (theme: Theme) => alpha(theme.palette.secondary.main, 0.2),
  borderRadius: "0.6rem",
  py: "0.5rem",
  mt: "0.3rem",
};

export const descriptionStyles = {
  fontSize: "1rem",
  fontStyle: "italic",
};
