import { Box, Typography, Button, useMediaQuery } from "@mui/material";
import type { StandardServiceItem } from "../../types/listsTypes";
import { useTranslation } from "react-i18next";
import ImageBox from "../ImageBox";
import {
  descriptionStyles,
  servicePriceStyles,
  priceCommentStyles,
} from "../../styles/typographyStyles";
import { MotionCard } from "../../motion/components";
import { fade } from "../../motion/variants";
import { subtleHoverScale } from "../../motion/value-presets";

export default function Service({ item }: { item: StandardServiceItem }) {
  const { t, i18n } = useTranslation();
  const { i18nKey, price, image, imageStyles } = item;
  const priceCommentExists = i18n.exists(`${i18nKey}.priceComment`);

  const isMobile = useMediaQuery("(max-width: 600px)");
  const message = `Hello! I'd like to book an appointment for ${t(`${i18nKey}.title`)}`;
  return (
    <MotionCard
      variants={fade({ yStart: 20 })}
      whileHover={subtleHoverScale}
      initial="hidden"
      whileInView="visible"
      sx={{ maxWidth: "30rem", position: "relative", overflow: "visible" }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "0.5rem",
          flexWrap: priceCommentExists ? "wrap" : "nowrap",
        }}
      >
        <Typography sx={{ fontWeight: "bold" }}>
          {t(`${i18nKey}.title`)}
        </Typography>
        {!priceCommentExists ? (
          <Typography sx={servicePriceStyles}>${price}</Typography>
        ) : (
          !isMobile && <Typography sx={servicePriceStyles}>${price}</Typography>
        )}

        {image && <ImageBox src={image} sx={imageStyles} />}
        {priceCommentExists && !isMobile && (
          <Typography sx={priceCommentStyles}>
            {t(`${i18nKey}.priceComment`)}
          </Typography>
        )}
      </Box>
      {priceCommentExists && isMobile && (
        <Box sx={{ my: "0.5rem" }}>
          <Typography sx={servicePriceStyles}>${price}</Typography>
          <Typography sx={priceCommentStyles}>
            {t(`${i18nKey}.priceComment`)}
          </Typography>
        </Box>
      )}
      <Typography
        variant="body2"
        sx={{ ...descriptionStyles, marginBottom: "0.5rem" }}
      >
        {t(`${i18nKey}.description`)}
      </Typography>
      <Button
        variant="contained"
        sx={{ width: "100%" }}
        href={
          isMobile
            ? `sms:+16475141552?body=${encodeURIComponent(message)}`
            : "https://www.instagram.com/apollonia_whitening"
        }
      >
        {t("services.bookService")}
      </Button>
    </MotionCard>
  );
}
