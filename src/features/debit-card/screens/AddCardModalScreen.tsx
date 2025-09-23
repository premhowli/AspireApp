import { AspireLogo } from "@/assets/icons";
import { colors, radii, spacing } from "@/src/core/theme/tokens";
import { useCards } from "@/src/hooks/useCards";
import { AppButton } from "@/src/shared/components/app-button";
import { ModalSheet } from "@/src/shared/components/modal-sheet";
import { useToast } from "@/src/shared/contexts/toast-context";
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from "expo-router";
import { memo, useState } from "react";
import {
  Dimensions,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const AddCardModalScreenImpl = () => {
  const [name, setName] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const { add } = useCards();
  const { showToast } = useToast();
  const { top, bottom } = useSafeAreaInsets();
  const { width, height } = Dimensions.get('window');
  const isValidName = (() => {
    const trimmed = name.trim();
    if (trimmed.length < 2) return false;
    // Allow letters and single spaces between words
    return /^[A-Za-z]+(?:\s+[A-Za-z]+)*$/.test(trimmed);
  })();
  const canAdd = isValidName && !isAdding;

  const handleAddCard = async (close: () => void) => {
    if (!canAdd) return;
    
    setIsAdding(true);
    try {
      await add(name.trim());
      showToast('Card added successfully!', 'success');
      setName("");
      close(); // Only close on success
    } catch {
      showToast('Failed to add card. Please try again.', 'error');
      // Don't close modal on error
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <ModalSheet onDismiss={() => router.back()}>
      {(close) => (
        <View style={[styles.container, { width, height }]}>
          {/* Navy Header */}
          <View style={[styles.header, { paddingTop: top }]}>
            <View style={{paddingHorizontal: spacing.xl}}>
              <View style={styles.navBar}>
                <Pressable 
                  onPress={() => { 
                    setName(""); 
                    setIsAdding(false);
                    close(); 
                  }} 
                  style={styles.backButton}
                  disabled={isAdding}
                >
                  <Ionicons name="chevron-back" size={24} color={colors.white} />
                  {/* <Text style={styles.backIcon}>‹</Text> */}
                </Pressable>
                <AspireLogo color={colors.green} width={25} height={25} />
              </View>
              
              <Text style={styles.title}>Add new card</Text>
            </View>
          </View>

          {/* Spacer for rounded corners */}
          <View style={styles.cornerSpacer} />

          {/* White Content Sheet */}
          <View style={[styles.sheet, { paddingBottom: bottom + spacing.lg }]}>
            <View style={styles.content}>
              <View style={styles.instructionRow}>
                <View style={styles.instructionIcon}>
                  <Text style={styles.instructionIconText}>💳</Text>
                </View>
                <Text style={styles.instructionText}>
                  Enter cardholder name
                </Text>
              </View>

              <View style={styles.inputSection}>
                <TextInput
                  testID="addcard-input"
                  placeholder="Enter full name"
                  value={name}
                  onChangeText={setName}
                  style={[styles.input, isAdding && styles.inputDisabled]}
                  placeholderTextColor={colors.gray400}
                  autoFocus
                  returnKeyType="done"
                  onSubmitEditing={() => handleAddCard(close)}
                  editable={!isAdding}
                />
              </View>
            </View>

            {/* Bottom Green Button */}
            <View style={styles.footer}>
              <AppButton
                testID="addcard-button"
                label="Add Card"
                loading={isAdding}
                loadingText="Adding Card..."
                onPress={() => handleAddCard(close)}
                disabled={!canAdd}
                style={styles.addButton}
              />
            </View>
          </View>
        </View>
      )}
    </ModalSheet>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'visible',
    //backgroundColor: colors.white,
  },
  header: {
    backgroundColor: colors.navy,
    zIndex: 10,
  },
  cornerSpacer: {
    height: radii.xl, 
    backgroundColor: colors.navy,
  },
  navBar: {
    height: 56,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  backIcon: {
    fontSize: 24,
    color: colors.white,
    fontWeight: "700",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.white,
    marginBottom: spacing.xxxl,
  },
  sheet: {
    flexGrow: 1,
    backgroundColor: colors.white,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    marginTop: -radii.xl, // Overlap the spacer to create the effect
    zIndex: 2,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
  },
  instructionRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.xl,
  },
  instructionIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.gray100,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
  },
  instructionIconText: {
    fontSize: 14,
  },
  instructionText: {
    flex: 1,
    fontSize: 16,
    color: colors.textPrimary,
    lineHeight: 22,
    fontWeight: "500",
  },
  inputSection: {
    marginBottom: spacing.xl,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: 12,
    paddingHorizontal: spacing.lg,
    height: 56,
    fontSize: 16,
    backgroundColor: colors.white,
    fontWeight: "500",
  },
  inputDisabled: {
    backgroundColor: colors.gray100,
    opacity: 0.6,
  },
  footer: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
    paddingTop: spacing.lg,
  },
  addButton: {
    width: "100%",
    height: 56,
    borderRadius: 28,
  },
});

export default memo(AddCardModalScreenImpl);
