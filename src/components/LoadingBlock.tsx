import { Box, Typography, useTheme } from "@mui/material";
import LoadingSpinnerIcon from "../assets/spinner-svgrepo-com.svg";
import LoadingSpinnerIconLight from "../assets/spinner-light-svgrepo-com.svg";
import ImageBox from "./ImageBox";
import { useTranslation } from "react-i18next";
import { useEllipsis } from "../hooks/useEllipsis";

export default function LoadingBlock({
  i18nKey,
  height = "auto",
}: {
  i18nKey: string;
  height?: number | string;
}) {
  const { t } = useTranslation();
  const ellipsis = useEllipsis();
  const theme = useTheme();

  return (
    <Box
      sx={{
        height,
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: "0.3rem",
      }}
    >
      <ImageBox
        src={
          theme.palette.mode === "light"
            ? LoadingSpinnerIcon
            : LoadingSpinnerIconLight
        }
        alt=""
        sx={{
          "@keyframes spin": {
            "0%": {
              rotate: "0deg",
            },

            "100%": {
              rotate: "360deg",
            },
          },
          height: "2rem",
          animation: "spin 3s linear infinite",
        }}
      />
      <Typography
        component="h3"
        sx={{
          color: (theme) =>
            theme.palette.mode === "light"
              ? theme.palette.text.primary
              : theme.palette.text.secondary,
        }}
      >
        {i18nKey.length > 0 ? t(`loading.${i18nKey}`) : t("loading.default")}
        {ellipsis}
      </Typography>
    </Box>
  );
}
