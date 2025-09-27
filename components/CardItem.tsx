import React, { useMemo } from "react";
import { StyleSheet, View, Text, ImageSourcePropType } from "react-native";
import Ellipse2 from "../assets/Ellipse-2.svg";
import {
  Height,
  Width,
  Padding,
  Gap,
  FontFamily,
  FontSize,
  Color,
} from "../GlobalStyles";

export type CardItemType = {
  logosvisa?: React.ReactNode;

  /** Style props */
  logosvisaIconTop?: number | string;
  logosvisaIconLeft?: number | string;
  logosvisaIconWidth?: number | string;
  logosvisaIconHeight?: number | string;
};

const getStyleValue = (key: string, value: string | number | undefined) => {
  if (value === undefined) return;
  return { [key]: value === "unset" ? undefined : value };
};
const CardItem = ({
  logosvisa,
  logosvisaIconTop,
  logosvisaIconLeft,
  logosvisaIconWidth,
  logosvisaIconHeight,
}: CardItemType) => {
  const logosvisaIconStyle = useMemo(() => {
    return {
      ...getStyleValue("top", logosvisaIconTop),
      ...getStyleValue("left", logosvisaIconLeft),
      ...getStyleValue("width", logosvisaIconWidth),
      ...getStyleValue("height", logosvisaIconHeight),
    };
  }, [
    logosvisaIconTop,
    logosvisaIconLeft,
    logosvisaIconWidth,
    logosvisaIconHeight,
  ]);

  return (
    <View style={styles.cardItem}>
      <View style={[styles.cardContainer, styles.cardFlexBox]}>
        <View style={[styles.visaCardArea, styles.cardFlexBox]}>
          <View style={[styles.vectorParent, styles.frameChildLayout]}>
            <Ellipse2
              style={[styles.frameChild, styles.frameChildLayout]}
              width={NaN}
              height={NaN}
            />
            {logosvisa}
          </View>
          <View style={[styles.visaAreaWrapper, styles.areaSpaceBlock]}>
            <View style={[styles.visaArea, styles.visaAreaLayout]}>
              <Text style={[styles.visaCard, styles.visaCardTypo]}>
                Visa Card
              </Text>
              <Text style={[styles.separatorSpace, styles.visaCardTypo]}>
                **** 3252
              </Text>
            </View>
          </View>
        </View>
        <View style={[styles.amountArea, styles.areaSpaceBlock]}>
          <View style={[styles.amountContainer, styles.visaAreaLayout]}>
            <Text style={[styles.text, styles.textTypo]}>₼ 1800.00</Text>
            <View style={styles.spaceSeparator}>
              <Text style={[styles.separatorSpace, styles.visaCardTypo]}>
                **** 3252
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardFlexBox: {
    zIndex: null,
    flexDirection: "row",
    height: Height.height_52,
  },
  frameChildLayout: {
    width: Width.width_52,
    height: Height.height_52,
  },
  areaSpaceBlock: {
    paddingTop: Padding.padding_4_5,
    height: Height.height_39_5,
    zIndex: null,
  },
  visaAreaLayout: {
    gap: Gap.gap_7,
    height: Height.height_35,
    zIndex: 1,
  },
  visaCardTypo: {
    textAlign: "left",
    fontFamily: FontFamily.interMedium,
    fontWeight: "500",
    zIndex: 1,
  },
  textTypo: {
    fontSize: FontSize.fs_14,
    height: Height.height_17,
  },
  cardItem: {
    width: Width.width_292_5,
    justifyContent: "flex-end",
    paddingRight: Padding.padding_14,
    flexDirection: "row",
    height: Height.height_52,
  },
  cardContainer: {
    width: 279,
    gap: 79,
  },
  visaCardArea: {
    width: 129,
    gap: Gap.gap_11_5,
  },
  vectorParent: {
    zIndex: 1,
    width: Width.width_52,
  },
  frameChild: {
    top: 0,
    left: 0,
    zIndex: 1,
    position: "absolute",
  },
  visaAreaWrapper: {
    width: Width.width_65,
  },
  visaArea: {
    width: Width.width_65,
  },
  visaCard: {
    width: Width.width_68,
    color: Color.colorWhitesmoke200,
    fontSize: FontSize.fs_14,
    height: Height.height_17,
  },
  separatorSpace: {
    width: Width.width_47,
    fontSize: FontSize.fs_9,
    color: Color.colorWhitesmoke300,
    height: Height.height_11,
  },
  amountArea: {
    width: Width.width_71,
  },
  amountContainer: {
    width: Width.width_71,
  },
  text: {
    width: 74,
    fontWeight: "600",
    fontFamily: FontFamily.interSemiBold,
    color: Color.colorWhite,
    textAlign: "right",
    zIndex: 1,
  },
  spaceSeparator: {
    paddingLeft: 27,
    width: Width.width_71,
    height: Height.height_11,
    flexDirection: "row",
  },
});

export default CardItem;
