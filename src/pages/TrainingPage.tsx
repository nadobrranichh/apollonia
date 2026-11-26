import { Typography } from "@mui/material";
import { SectionBox } from "../components/SectionBox";
import { useResponsiveHeadingVariant } from "../hooks/useResponsiveHeadingVariant";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { configureConversionRate, fetchProducts } from "../http/http";
import { MotionBox } from "../motion/components";
import { fade } from "../motion/variants";
import ShopItem from "../components/shop/ShopItem";
import LoadingBlock from "../components/LoadingBlock";
import ErrorBlock from "../components/ErrorBlock";
import { Outlet, useMatch } from "react-router-dom";

export default function TrainingPage() {
  const { t } = useTranslation();
  const headingVariant = useResponsiveHeadingVariant();

  const {
    data: products,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryFn: fetchProducts,
    queryKey: ["products"],
  });

  const { data: conversionRate } = useQuery({
    queryFn: configureConversionRate,
    queryKey: ["conversionRate"],
    staleTime: Infinity,
    gcTime: Infinity,
  });

  const isItemOpen = useMatch("/training/item/:id");

  return isItemOpen ? (
    <Outlet />
  ) : (
    <SectionBox component="main">
      <Typography variant={headingVariant}>{t("training.title")}</Typography>
      {products && conversionRate && (
        <MotionBox
          variants={fade({ withStagger: true })}
          initial="hidden"
          whileInView="visible"
          sx={{
            justifySelf: "center",
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(3,1fr)",
            },
            gap: { xs: "2rem", md: "3rem" },
          }}
        >
          {products
            .filter((p) => p.title.includes("Training"))
            .map((item) => (
              <ShopItem
                key={item.id}
                item={item}
                conversionRate={conversionRate}
              />
            ))}
        </MotionBox>
      )}
      {isLoading && <LoadingBlock i18nKey="products" height="50vh" light />}
      {isError && <ErrorBlock message={error.message} height="50vh" light />}
    </SectionBox>
  );
}
