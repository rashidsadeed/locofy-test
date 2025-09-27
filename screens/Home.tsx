import * as React from "react";
import { ScrollView, StyleSheet, View, Text } from "react-native";
import { Image } from "expo-image";
import Rectangle1 from "../assets/Rectangle-1.svg";
import Footer from "../assets/Footer.svg";
import Ellipse5 from "../assets/Ellipse-5.svg";
import Vector from "../assets/Vector.svg";
import Vector2 from "../assets/Vector2.svg";
import Mingcutetransfer3line from "../assets/mingcute-transfer-3-line.svg";
import Lafileinvoice from "../assets/la-file-invoice.svg";
import CardItem from "../components/CardItem";
import Logosvisa from "../assets/logos-visa.svg";
import Line2 from "../assets/Line-2.svg";
import Masterlogo from "../assets/Master-logo.svg";
import Ellipse2 from "../assets/Ellipse-2.svg";
import {
  Width,
  Height,
  FontFamily,
  Gap,
  Padding,
  Color,
  FontSize,
  Border,
} from "../GlobalStyles";

const Home = () => {
  return (
    <ScrollView
      style={styles.home}
      contentContainerStyle={styles.homeScrollViewContent}
    >
      <View style={styles.vectorParent}>
        <Rectangle1
          style={[styles.frameChild, styles.frameChildPosition]}
          width={390}
          height={648}
        />
        <Footer style={styles.footerIcon} width={271} height={NaN} />
        <View style={[styles.ellipseParent, styles.ellipseLayout]}>
          <Ellipse5
            style={[styles.frameItem, styles.ellipseLayout]}
            width={NaN}
            height={NaN}
          />
          <Vector style={styles.vectorIcon} width={21} height={34} />
        </View>
        <View style={[styles.ellipseGroup, styles.ellipseLayout]}>
          <Ellipse5
            style={[styles.frameItem, styles.ellipseLayout]}
            width={NaN}
            height={NaN}
          />
          <Vector2 style={styles.homeVectorIcon} width={18} height={4} />
        </View>
      </View>
      <View style={styles.frameParent}>
        <View
          style={[styles.goodMorningParent, styles.goodMorningParentLayout]}
        >
          <Text style={[styles.goodMorning, styles.goodMorningTypo]}>
            Good Morning!
          </Text>
          <View
            style={[
              styles.ahmadRashidSadeedWrapper,
              styles.goodMorningParentLayout,
            ]}
          >
            <Text style={[styles.ahmadRashidSadeed, styles.goodMorningTypo]}>
              Ahmad Rashid Sadeed
            </Text>
          </View>
        </View>
        <Image
          style={styles.ellipseIcon}
          contentFit="cover"
          source={require("../assets/Ellipse-1.png")}
        />
      </View>
      <View style={[styles.walletAreaWrapper, styles.walletLayout]}>
        <View style={[styles.walletArea, styles.walletLayout]}>
          <View style={styles.fundsContainerWrapper}>
            <View style={styles.fundsContainer}>
              <Text style={styles.text}>{`₼ 1800.00
`}</Text>
              <View style={styles.availableFundsWrapper}>
                <Text
                  style={[styles.availableFunds, styles.goodMorningTypo]}
                >{`Available funds
`}</Text>
              </View>
            </View>
          </View>
          <View style={[styles.actionGridParent, styles.actionCommon]}>
            <View style={[styles.actionGrid, styles.actionGridLayout]}>
              <View style={styles.frameGroup}>
                <View style={styles.frameContainer}>
                  <View
                    style={[
                      styles.transactionOptionsWrapper,
                      styles.wrapperSpaceBlock,
                    ]}
                  >
                    <View style={styles.transactionOptions}>
                      <View
                        style={[styles.ellipseContainer, styles.ellipseLayout]}
                      >
                        <Ellipse5
                          style={[styles.frameItem, styles.ellipseLayout]}
                          width={NaN}
                          height={NaN}
                        />
                        <Mingcutetransfer3line
                          style={styles.mingcutetransfer3LineIcon}
                          width={24}
                          height={NaN}
                        />
                      </View>
                      <View
                        style={[styles.ellipseContainer, styles.ellipseLayout]}
                      >
                        <Ellipse5
                          style={[styles.frameItem, styles.ellipseLayout]}
                          width={NaN}
                          height={NaN}
                        />
                        <Lafileinvoice
                          style={[styles.lafileInvoiceIcon, styles.iconLayout]}
                          width={NaN}
                          height={NaN}
                        />
                      </View>
                    </View>
                  </View>
                  <View
                    style={[styles.transferParent, styles.moreWrapperLayout]}
                  >
                    <Text style={[styles.transfer, styles.moreTypo]}>
                      Transfer
                    </Text>
                    <Text style={[styles.bills, styles.moreTypo]}>Bills</Text>
                  </View>
                </View>
                <Text style={[styles.myCards, styles.myCardsTypo]}>
                  My Cards
                </Text>
              </View>
              <View style={styles.rechargeWrapper}>
                <Text style={[styles.recharge, styles.moreTypo]}>Recharge</Text>
              </View>
              <View style={styles.utilityContainerWrapper}>
                <View style={styles.utilityContainer}>
                  <View style={[styles.moreWrapper, styles.moreWrapperLayout]}>
                    <Text style={[styles.more, styles.moreTypo]}>More</Text>
                  </View>
                  <Text style={[styles.viewAll, styles.viewAllTypo]}>
                    View All
                  </Text>
                </View>
              </View>
            </View>
            <View style={[styles.cardsWrapper, styles.wrapperSpaceBlock]}>
              <View style={[styles.cards, styles.cardsLayout]}>
                <View style={[styles.cardsChild, styles.cardsLayout]} />
                <CardItem logosvisa={<Logosvisa width={37} height={NaN} />} />
                <Line2
                  style={[styles.cardsItem, styles.lineIconLayout]}
                  width={307}
                  height={6}
                />
                <CardItem
                  logosvisa={<Masterlogo width={NaN} height={25} />}
                  logosvisaIconTop={15}
                  logosvisaIconLeft={11}
                  logosvisaIconWidth={32}
                  logosvisaIconHeight={25}
                />
              </View>
            </View>
            <View
              style={[styles.recentTransactionsParent, styles.actionGridLayout]}
            >
              <Text style={[styles.recentTransactions, styles.myCardsTypo]}>
                Recent Transactions
              </Text>
              <View style={styles.viewAllWrapper}>
                <Text style={[styles.viewAll, styles.viewAllTypo]}>
                  View All
                </Text>
              </View>
            </View>
            <View style={styles.frameWrapper}>
              <View style={[styles.cards, styles.cardsLayout]}>
                <View style={[styles.cardsChild, styles.cardsLayout]} />
                <View style={[styles.groceryItem, styles.groceryItemLayout]}>
                  <View style={styles.itemContainer}>
                    <View
                      style={[styles.innerElements, styles.frameParent2FlexBox]}
                    >
                      <View
                        style={[styles.vectorGroup, styles.vectorGroupLayout]}
                      >
                        <Ellipse2
                          style={[styles.frameChild3, styles.vectorGroupLayout]}
                          width={NaN}
                          height={NaN}
                        />
                        <Logosvisa
                          style={[styles.logosvisaIcon, styles.iconPosition]}
                          width={37}
                          height={NaN}
                        />
                      </View>
                      <View
                        style={[styles.groceryInfo, styles.grocerySpaceBlock]}
                      >
                        <Text style={[styles.grocery, styles.viewAllTypo]}>
                          Grocery
                        </Text>
                      </View>
                    </View>
                    <View
                      style={[styles.groceryPrice, styles.groceryPriceLayout]}
                    >
                      <Text style={[styles.homeText, styles.textTypo]}>
                        - ₼ 30.00
                      </Text>
                    </View>
                  </View>
                </View>
                <Line2
                  style={[styles.lineIcon, styles.lineIconLayout]}
                  width={307}
                  height={6}
                />
                <View
                  style={[styles.homeFrameWrapper, styles.groceryItemLayout]}
                >
                  <View style={styles.homeFrameParent}>
                    <View
                      style={[styles.frameParent2, styles.frameParent2FlexBox]}
                    >
                      <View
                        style={[styles.vectorGroup, styles.vectorGroupLayout]}
                      >
                        <Ellipse2
                          style={[styles.frameChild3, styles.vectorGroupLayout]}
                          width={NaN}
                          height={NaN}
                        />
                        <Masterlogo
                          style={[styles.masterLogoIcon, styles.iconPosition]}
                          width={NaN}
                          height={25}
                        />
                      </View>
                      <View
                        style={[
                          styles.visaCardWrapper,
                          styles.groceryPriceLayout,
                        ]}
                      >
                        <Text style={[styles.visaCard, styles.viewAllTypo]}>
                          Visa Card
                        </Text>
                      </View>
                    </View>
                    <View style={styles.wrapper}>
                      <Text style={[styles.text2, styles.textTypo]}>
                        - ₼ 140.00
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  homeScrollViewContent: {
    flexDirection: "column",
    paddingLeft: 22,
    paddingTop: 29,
    paddingRight: 21,
    paddingBottom: 81,
    alignItems: "flex-start",
    justifyContent: "flex-start",
    gap: 30,
    height: 844,
  },
  frameChildPosition: {
    top: 0,
    left: 0,
    position: "absolute",
  },
  ellipseLayout: {
    width: Width.width_63,
    height: Height.height_63,
  },
  goodMorningParentLayout: {
    width: 253,
    zIndex: null,
  },
  goodMorningTypo: {
    textAlign: "left",
    fontFamily: FontFamily.interRegular,
  },
  walletLayout: {
    height: 643,
    zIndex: null,
  },
  actionCommon: {
    gap: Gap.gap_12,
    zIndex: null,
  },
  actionGridLayout: {
    width: 307,
    flexDirection: "row",
  },
  wrapperSpaceBlock: {
    paddingLeft: Padding.padding_2,
    flexDirection: "row",
  },
  iconLayout: {
    width: Width.width_32,
    top: 15,
  },
  moreWrapperLayout: {
    height: Height.height_21,
    flexDirection: "row",
  },
  moreTypo: {
    color: Color.colorWhitesmoke200,
    fontSize: 17,
    height: Height.height_21,
    textAlign: "left",
    fontFamily: FontFamily.interRegular,
    zIndex: 1,
  },
  myCardsTypo: {
    fontFamily: FontFamily.interMedium,
    fontWeight: "500",
    fontSize: FontSize.fs_20,
    color: Color.colorWhitesmoke200,
    height: Height.height_24,
    textAlign: "left",
    zIndex: 1,
  },
  viewAllTypo: {
    fontSize: FontSize.fs_14,
    height: Height.height_17,
    fontFamily: FontFamily.interMedium,
    fontWeight: "500",
    color: Color.colorWhitesmoke200,
    textAlign: "left",
  },
  cardsLayout: {
    backgroundColor: Color.colorGray,
    borderRadius: Border.br_20,
    width: 308,
    height: Height.height_165,
  },
  lineIconLayout: {
    height: 6,
    width: 307,
  },
  groceryItemLayout: {
    width: Width.width_292_5,
    justifyContent: "flex-end",
    flexDirection: "row",
    height: Height.height_52,
  },
  frameParent2FlexBox: {
    gap: Gap.gap_11_5,
    flexDirection: "row",
    zIndex: null,
    height: Height.height_52,
  },
  vectorGroupLayout: {
    width: Width.width_52,
    height: Height.height_52,
  },
  iconPosition: {
    zIndex: 3,
    position: "absolute",
  },
  grocerySpaceBlock: {
    paddingTop: 19,
    height: 37,
  },
  groceryPriceLayout: {
    width: Width.width_65,
    zIndex: 2,
  },
  textTypo: {
    textAlign: "right",
    fontSize: FontSize.fs_14,
    height: Height.height_17,
    color: Color.colorWhite,
    fontFamily: FontFamily.interSemiBold,
    fontWeight: "600",
    zIndex: 2,
  },
  home: {
    width: "100%",
    backgroundColor: Color.colorDarkslategray,
    flex: 1,
    maxWidth: "100%",
  },
  vectorParent: {
    right: 0,
    bottom: 0,
    height: 648,
    zIndex: 1,
    left: 0,
    position: "absolute",
  },
  frameChild: {
    borderRadius: 50,
    width: 390,
    height: 648,
  },
  footerIcon: {
    top: 588,
    left: 55,
    width: 271,
    zIndex: 1,
    height: Height.height_52,
    position: "absolute",
  },
  ellipseParent: {
    left: 205,
    height: Height.height_63,
    top: 33,
    width: Width.width_63,
    position: "absolute",
  },
  frameItem: {
    height: Height.height_63,
    zIndex: 1,
    top: 0,
    left: 0,
    position: "absolute",
  },
  vectorIcon: {
    left: 21,
    width: 21,
    height: 34,
    zIndex: 2,
    top: 15,
    position: "absolute",
  },
  ellipseGroup: {
    left: 287,
    height: Height.height_63,
    top: 33,
    width: Width.width_63,
    position: "absolute",
  },
  homeVectorIcon: {
    top: 29,
    left: 23,
    width: 18,
    height: 4,
    zIndex: 2,
    position: "absolute",
  },
  frameParent: {
    width: 347,
    gap: 33,
    flexDirection: "row",
    zIndex: null,
    height: 61,
  },
  goodMorningParent: {
    height: 57,
    gap: Gap.gap_7,
  },
  goodMorning: {
    width: 160,
    height: 22,
    fontSize: 18,
    color: Color.colorLightgray200,
  },
  ahmadRashidSadeedWrapper: {
    paddingLeft: Padding.padding_1,
    height: Height.height_28,
    flexDirection: "row",
  },
  ahmadRashidSadeed: {
    width: 255,
    fontSize: 22,
    color: Color.colorWhitesmoke100,
    height: Height.height_28,
  },
  ellipseIcon: {
    width: 61,
    height: 61,
  },
  walletAreaWrapper: {
    width: 327,
    paddingLeft: 17,
    flexDirection: "row",
  },
  walletArea: {
    gap: 54,
    alignItems: "flex-end",
    width: 310,
  },
  fundsContainerWrapper: {
    width: 219,
    paddingRight: 88,
    justifyContent: "flex-end",
    height: 55,
    flexDirection: "row",
    zIndex: null,
  },
  fundsContainer: {
    width: 131,
    gap: 4,
    height: 55,
    zIndex: null,
  },
  text: {
    width: 134,
    fontSize: 26,
    textAlign: "center",
    color: Color.colorWhite,
    fontFamily: FontFamily.interSemiBold,
    fontWeight: "600",
    height: Height.height_32,
  },
  availableFundsWrapper: {
    width: 124,
    paddingLeft: 7,
    height: Height.height_19,
    flexDirection: "row",
    zIndex: null,
  },
  availableFunds: {
    width: 120,
    fontSize: 16,
    color: Color.colorLightgray100,
    height: Height.height_19,
  },
  actionGridParent: {
    height: 534,
    width: 310,
  },
  actionGrid: {
    height: 140,
    gap: Gap.gap_12,
    zIndex: null,
  },
  frameGroup: {
    gap: 27,
    width: 147,
    height: 140,
    zIndex: 1,
  },
  frameContainer: {
    gap: 5,
    height: 89,
    width: 147,
  },
  transactionOptionsWrapper: {
    width: 147,
    zIndex: null,
    height: Height.height_63,
  },
  transactionOptions: {
    width: 145,
    gap: 19,
    flexDirection: "row",
    zIndex: null,
    height: Height.height_63,
  },
  ellipseContainer: {
    height: Height.height_63,
    zIndex: 1,
  },
  mingcutetransfer3LineIcon: {
    top: 19,
    left: 19,
    width: 24,
    height: Height.height_24,
    zIndex: 2,
    position: "absolute",
  },
  lafileInvoiceIcon: {
    left: 15,
    height: Height.height_32,
    width: Width.width_32,
    zIndex: 2,
    position: "absolute",
  },
  transferParent: {
    width: 132,
    gap: 28,
    zIndex: 1,
  },
  transfer: {
    width: Width.width_71,
  },
  bills: {
    width: 36,
  },
  myCards: {
    width: 95,
  },
  rechargeWrapper: {
    width: 82,
    paddingRight: 5,
    paddingTop: 68,
    height: 89,
    zIndex: 1,
  },
  recharge: {
    width: 80,
  },
  utilityContainerWrapper: {
    height: 135,
    width: 54,
    paddingTop: 68,
    zIndex: null,
  },
  utilityContainer: {
    height: 67,
    gap: 29,
    width: 54,
    zIndex: 1,
  },
  moreWrapper: {
    width: 48,
    paddingLeft: 6,
  },
  more: {
    width: 45,
  },
  viewAll: {
    width: 57,
    textDecorationLine: "underline",
    zIndex: 1,
  },
  cardsWrapper: {
    height: 169,
    paddingBottom: 4,
    width: 310,
    zIndex: 1,
  },
  cards: {
    paddingTop: 17,
    paddingRight: Padding.padding_1,
    paddingBottom: 16,
    gap: 10,
    alignItems: "flex-end",
    zIndex: 1,
  },
  cardsChild: {
    display: "none",
  },
  cardsItem: {
    zIndex: 1,
  },
  recentTransactionsParent: {
    height: Height.height_24,
    gap: 54,
    zIndex: 1,
  },
  recentTransactions: {
    width: 199,
  },
  viewAllWrapper: {
    paddingTop: Padding.padding_2,
    width: 54,
    height: Height.height_19,
  },
  frameWrapper: {
    height: Height.height_165,
    paddingLeft: Padding.padding_2,
    width: 310,
    flexDirection: "row",
    zIndex: 1,
  },
  groceryItem: {
    paddingRight: Padding.padding_14,
  },
  itemContainer: {
    width: 279,
    gap: 95,
    flexDirection: "row",
    zIndex: null,
    height: Height.height_52,
  },
  innerElements: {
    width: 119,
  },
  vectorGroup: {
    zIndex: 2,
  },
  frameChild3: {
    zIndex: 2,
    top: 0,
    left: 0,
    position: "absolute",
  },
  logosvisaIcon: {
    top: 22,
    left: 8,
    width: 37,
    height: Height.height_11,
  },
  groceryInfo: {
    width: 55,
    zIndex: 2,
  },
  grocery: {
    width: 58,
    zIndex: 2,
  },
  groceryPrice: {
    paddingTop: 19,
    height: 37,
  },
  homeText: {
    width: Width.width_68,
  },
  lineIcon: {
    zIndex: 2,
  },
  homeFrameWrapper: {
    paddingRight: 10,
  },
  homeFrameParent: {
    width: 283,
    gap: 79,
    flexDirection: "row",
    zIndex: null,
    height: Height.height_52,
  },
  frameParent2: {
    width: 129,
  },
  masterLogoIcon: {
    left: 11,
    height: 25,
    width: Width.width_32,
    top: 15,
  },
  visaCardWrapper: {
    height: 36,
    paddingTop: 18,
  },
  visaCard: {
    width: Width.width_68,
    zIndex: 2,
  },
  wrapper: {
    width: 75,
    height: 33,
    paddingTop: 15,
    zIndex: 2,
  },
  text2: {
    width: 78,
  },
});

export default Home;
