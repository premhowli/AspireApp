import {
  AspireBrandLogo,
  HideCardLogo,
  ShowCardLogo,
  VisaLogo,
} from "@/assets/icons";
import { STRINGS, UI_CONSTANTS } from "@/src/core/constants";
import { colors, shadows, spacing, typography } from "@/src/core/theme/tokens";
import { Card } from "@/src/services/api/cards";
import { CardNumberDisplay } from "@/src/shared/components/card-number-display";
import { CardSurface } from "@/src/shared/components/card-surface";
import { formatCvvDisplay } from "@/src/shared/utils";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Dimensions, FlatList, ListRenderItem, Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  data: Card[];
  onActiveChange?: (id: string) => void;
  isNumberHidden?: boolean;
  onToggleNumberVisibility?: () => void;
  activeCardId?: string | null;
};

const CardCarouselImpl = ({ 
  data, 
  onActiveChange, 
  isNumberHidden: propIsNumberHidden = false, 
  onToggleNumberVisibility,
  activeCardId,
}: Props) => {
  const { width } = Dimensions.get("window");
  const itemWidth = Math.round(width - UI_CONSTANTS.CARD_WIDTH_MARGIN * 2);
  const separatorWidth = spacing.xl + 1;
  const snapInterval = itemWidth + separatorWidth;
  const [isNumberHidden, setIsNumberHidden] = useState(propIsNumberHidden);
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<FlatList<Card>>(null);
  const keyExtractor = useCallback((item: Card) => item.id, []);

  const renderCardNumber = useCallback(
    (number: string) => (
      <CardNumberDisplay number={number} isHidden={isNumberHidden} />
    ),
    [isNumberHidden]
  );

  const handleToggleNumberVisibility = useCallback(() => {
    const newValue = !isNumberHidden;
    setIsNumberHidden(newValue);
    onToggleNumberVisibility?.();
  }, [isNumberHidden, onToggleNumberVisibility]);

  const renderHideButton = useMemo(() => (
    <Pressable
      style={styles.hideButton}
      onPress={handleToggleNumberVisibility}
    >
      {isNumberHidden ? (
        <ShowCardLogo color={colors.green} width={UI_CONSTANTS.ICON_SIZE_SMALL} height={UI_CONSTANTS.ICON_SIZE_SMALL} />
      ) : (
        <HideCardLogo color={colors.green} width={UI_CONSTANTS.ICON_SIZE_SMALL} height={UI_CONSTANTS.ICON_SIZE_SMALL} />
      )}
      <Text style={styles.hideText}>
        {isNumberHidden ? STRINGS.SHOW_CARD_NUMBER : STRINGS.HIDE_CARD_NUMBER}
      </Text>
    </Pressable>
  ), [isNumberHidden, handleToggleNumberVisibility]);

  const renderItem: ListRenderItem<Card> = useCallback(
    ({ item }) => {
      return (
        <View style={[styles.itemContainer, { width: itemWidth }] }>
          <View style={styles.cardWrapper}>
            {renderHideButton}
            <CardSurface isFrozen={item.isFrozen}>
              <View style={styles.cardHeader}>
                <View style={styles.aspireLogo}>
                  <AspireBrandLogo
                    color={colors.white}
                    width={74}
                    height={21}
                  />
                </View>
              </View>
              <Text style={styles.holder}>{item.holderName}</Text>
              {renderCardNumber(item.number)}
              <View style={styles.metaRow}>
                <Text style={styles.metaText}>{STRINGS.THRU_LABEL} {item.expiry}</Text>
                <View style={styles.metaTextCvvWrapper}>
                  <Text style={styles.metaText}>{STRINGS.CVV_LABEL}</Text>
                  <Text style={[styles.metaTextCvv, !isNumberHidden &&{fontSize: 13, lineHeight: 24}] }>
                    {formatCvvDisplay(item.cvv, !isNumberHidden)}
                  </Text>
                </View>
              </View>
              <View style={styles.visaLogo}>
                <VisaLogo color={colors.white} width={59} height={20} />
              </View>
            </CardSurface>
          </View>
        </View>
      );
    },
    [itemWidth, renderHideButton, renderCardNumber, isNumberHidden]
  );

  const contentContainer = useMemo(
    () => ({
      paddingHorizontal: UI_CONSTANTS.CARD_WIDTH_MARGIN,
      paddingTop: spacing.xxl,
      paddingBottom: spacing.lg,
    }),
    []
  );

  const handleViewable = useCallback(({ viewableItems }: any) => {
    const first = viewableItems[0]?.item as Card | undefined;
    if (!first) return;
    const idx = data.findIndex(c => c.id === first.id);
    if (idx >= 0) setActiveIndex(idx);
    onActiveChange?.(first.id);
  }, [data, onActiveChange]);

  // Scroll to the active card id when it changes (e.g., after sync removes previous active)
  useEffect(() => {
    if (!activeCardId) return;
    const newIndex = data.findIndex(c => c.id === activeCardId);
    if (newIndex >= 0 && newIndex !== activeIndex) {
      listRef.current?.scrollToIndex({ index: newIndex, animated: false });
      setActiveIndex(newIndex);
    }
  }, [activeCardId, data, activeIndex]);

  const getItemLayout = useCallback((_: any, index: number) => ({
    length: snapInterval,
    offset: snapInterval * index,
    index,
  }), [snapInterval]);

  return (
    <View>
      <FlatList
        ref={listRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        data={data}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        contentContainerStyle={contentContainer}
        ItemSeparatorComponent={() => <View style={{ width: separatorWidth }} />}
        snapToAlignment="start"
        snapToInterval={snapInterval}
        decelerationRate="fast"
        onViewableItemsChanged={handleViewable}
        viewabilityConfig={{ itemVisiblePercentThreshold: 70 }}
        getItemLayout={getItemLayout}
        extraData={activeCardId}
      />

      <View style={styles.dots}>
        {data.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              i === activeIndex ? styles.dotActive : styles.dotInactive,
            ]}
          />
        ))}
      </View>
    </View>
  );
};

export const CardCarousel = memo(CardCarouselImpl);

const styles = StyleSheet.create({
  itemContainer: {},
  cardWrapper: {
    position: "relative",
  },
  hideButton: {
    position: "absolute",
    top: -32,
    right: 0,
    height: 44,
    width: 151,
    backgroundColor: colors.white,
    borderRadius: 8,
    borderBottomRightRadius: 0,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    flexDirection: "row",
    justifyContent: "center",
    zIndex: 0,
    ...shadows.hideButton,
  },
  hideIcon: {
    fontSize: 16,
    marginRight: spacing.xs,
  },
  hideText: {
    color: colors.green,
    ...typography.hideButton,
    marginLeft: 6,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "flex-start",
  },
  holder: {
    color: colors.white,
    ...typography.cardHolder,
    textAlign: "justify",
    marginVertical: spacing.xl,
  },
  aspireLogo: {
    flexDirection: "row",
    alignItems: "center",
  },
  metaRow: {
    flexDirection: "row",
    gap: spacing.xxl,
    marginTop: 12,
  },
  metaText: {
    color: colors.white,
    ...typography.cardMeta,
    lineHeight: 24,
  },
  metaTextCvvWrapper: {
    flexDirection: "row",
  },
  metaTextCvv: {
    color: colors.white,
    ...typography.cardCvv,
    lineHeight: 30,
  },
  visaLogo: {
    position: "absolute",
    bottom: spacing.xl,
    right: spacing.xl,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    paddingBottom: spacing.xl,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  dotInactive: {
    backgroundColor: '#DADFE3',
    opacity: 0.6,
  },
  dotActive: {
    backgroundColor: colors.green,
  },
});
