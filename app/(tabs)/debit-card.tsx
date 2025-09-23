import { AspireLogo, FreezeCardLogo, TopUpLogo } from "@/assets/icons";
import { APP_CONSTANTS } from "@/src/core/constants";
import { colors, radii, spacing, typography } from "@/src/core/theme/tokens";
import { CardCarousel } from "@/src/features/debit-card";
import { useCards } from "@/src/hooks/useCards";
import { AppButton } from "@/src/shared/components/app-button";
import { OptionRow } from '@/src/shared/components/option-row';
import { useToast } from "@/src/shared/contexts/toast-context";
import { useFocusEffect } from '@react-navigation/native';
import { router } from "expo-router";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const FreezeSwitch = memo(({ value, onChange, disabled }: { value: boolean; onChange: () => void; disabled: boolean }) => {
  return (
    <Switch
      value={value}
      onValueChange={onChange}
      disabled={disabled}
      thumbColor={colors.white}
      trackColor={{ false: colors.gray200, true: colors.green }}
      testID="freeze-switch"
    />
  );
});
FreezeSwitch.displayName = 'FreezeSwitch';

const sleep = (ms: number) => new Promise(res => setTimeout(res, ms));

const DebitCardScreenImpl = () => {
  const { 
    cards, 
    toggle, 
    isToggling,
    error, 
    activeCardId, 
    activeCard,
    setActiveCard,
    isNumberHidden,
    toggleNumberVisibility,
    lastSync,
    sync,
  } = useCards();
  const { showToast } = useToast();

  const { top } = useSafeAreaInsets();

  const lastSyncRef = useRef<string | null>(lastSync);
  useEffect(() => { lastSyncRef.current = lastSync; }, [lastSync]);

  const onFocusSync = useCallback(() => {
    const last = lastSyncRef.current ? new Date(lastSyncRef.current).getTime() : 0;
    if (Date.now() - last > APP_CONSTANTS.STALE_REFRESH_MS) {
      sync();
    }
  }, [sync]);

  useFocusEffect(onFocusSync);

  const handleAddCard = useCallback(() => {
    router.push('/add-card-modal');
  }, []);

  const handleTopUp = useCallback(() => {
    showToast('Coming Soon! Stay Tuned', 'info', 2000);
  }, [showToast]);

  const isFrozenFromStore = activeCard?.isFrozen ?? false;


  const [pendingFrozen, setPendingFrozen] = useState<boolean | null>(null);
  const [localPending, setLocalPending] = useState(false);

  const displayFrozen = pendingFrozen ?? isFrozenFromStore;

  const subtitle = useMemo(() => (displayFrozen ? "Your debit card is currently frozen" : "Your debit card is currently active"), [displayFrozen]);
  const title = useMemo(() => (!displayFrozen ? "Freeze card" : "Unfreeze card"), [displayFrozen]);

  const onToggleActive = useCallback(async () => {
    const id = activeCardId ?? cards[0]?.id;
    if (!id || isToggling || localPending) return;
    const start = Date.now();
    const target = !isFrozenFromStore;
    setPendingFrozen(target);
    setLocalPending(true);
    try {
      await toggle(id);
      const elapsed = Date.now() - start;
      if (elapsed < 180) await sleep(180 - elapsed); // minimum dwell to avoid flicker
      setPendingFrozen(null); // store value takes over
    } catch {
      const elapsed = Date.now() - start;
      if (elapsed < 180) await sleep(180 - elapsed);
      setPendingFrozen(null); // revert to store value (unchanged on failure)
      showToast('Failed to toggle card freeze', 'error');
    } finally {
      setLocalPending(false);
    }
  }, [activeCardId, cards, isToggling, isFrozenFromStore, toggle, showToast, localPending]);

  useEffect(() => {
    if (error) showToast(error, 'error');
  }, [error, showToast]);

  const freezeRight = useMemo(() => (
    <FreezeSwitch value={displayFrozen} disabled={isToggling || localPending} onChange={onToggleActive} />
  ), [displayFrozen, isToggling, localPending, onToggleActive]);

  return (
    <View style={styles.screen} testID="debit-screen">
      <View style={[styles.header, { paddingTop: top }]}>
        <View style={styles.logoContainer}>
          <Text style={styles.headerTitle}>Debit Card</Text>
          <View style={styles.headerRight}>
            <AspireLogo color={colors.green} width={25} height={25} />
          </View>
        </View>
        <Text style={styles.balanceLabel}>Available balance</Text>
        <View style={styles.balanceRow}>
          <View style={styles.currencyPill}>
            <Text style={styles.currencyText}>S$</Text>
          </View>
          <Text style={styles.balanceValue}>3,000</Text>
        </View>
      </View>

      <View style={styles.cardContainer}>
        <CardCarousel 
          data={cards} 
          onActiveChange={setActiveCard}
          isNumberHidden={isNumberHidden}
          onToggleNumberVisibility={toggleNumberVisibility}
          activeCardId={activeCardId || undefined}
        />
      </View>

      <View style={styles.content}>
        <View style={styles.section}>
          <OptionRow
            title="Top-up account"
            subtitle="Deposit money to your account to use with card"
            left={<TopUpLogo width={32} height={32} />}
            pressable
            onPress={handleTopUp}
            testID="row-topup"
          />
          
          <OptionRow
            title={title}
            subtitle={subtitle}
            left={<FreezeCardLogo width={32} height={32} />}
            right={freezeRight}
            testID="row-freeze"
          />
          
        </View>

        <View style={[styles.section, { paddingBottom: spacing.xl }]}>
          <AppButton label="Add new card" onPress={handleAddCard} testID="btn-add-new-card" />
        </View>
      </View>
    </View>
  );
};

export default memo(DebitCardScreenImpl);

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.navy },
  header: {
    paddingTop: spacing.xxl,
    paddingHorizontal: spacing.xl,
  },
  headerTitle: {
    color: colors.white,
    ...typography.title,
    alignSelf: 'flex-end'
  },
  logoContainer: {
    flexDirection: "row",
    height: 56,
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.xl,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  syncIndicator: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: radii.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  syncText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '500',
  },
  cardContainer: {
    marginBottom: -180,
    zIndex: 10,
  },
  content: {
    flex: 1,
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 148,
    zIndex: 1,
  },
  section: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
  },
  balanceLabel: {
    color: colors.white,
  },
  balanceRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: spacing.sm,
  },
  currencyPill: {
    backgroundColor: colors.green,
    borderRadius: 8,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    marginRight: spacing.sm,
  },
  currencyText: { color: colors.white, fontWeight: "700" },
  balanceValue: { color: colors.white, fontSize: 28, fontWeight: "800" },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: radii.pill,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
