import { FC, useCallback, useEffect, useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ClinicalNoteType } from "@/data";
import { fetchNoteTypes } from "@/repository/patientRepository";
import { usePatient } from "@/state/PatientProvider";
import ActionButton from "@/components/ActionButton";
import ScreenState from "@/components/ScreenState";
import { RootStackParamList } from "@/navigation/types";
import { createNoteId } from "@/utils/id";
import { formatDate } from "@/utils/date";
import { colors, fontSize, radius, spacing } from "@/theme/tokens";
import { MAX_CONTENT_WIDTH } from "@/theme/responsive";
import { ADD_NOTE_SCREEN } from "@/constants/constants";

type Props = NativeStackScreenProps<RootStackParamList, "AddClinicalNote">;

// Form for recording a new note. Saves through shared state, so the list updates without a refetch.
const AddClinicalNoteScreen: FC<Props> = ({ navigation, route }) => {
  const { patientId } = route.params;
  const { addNote } = usePatient();
  const insets = useSafeAreaInsets();

  const [noteTypes, setNoteTypes] = useState<ClinicalNoteType[]>([]);
  const [typeId, setTypeId] = useState("");
  const [date, setDate] = useState<Date | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [noteText, setNoteText] = useState("");
  // Created once. `new Date()` inline would be a new value on every render, and
  // the Android picker reopens itself whenever its value changes.
  const [today] = useState(() => new Date());

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  // Kept apart: a failed load replaces the form and offers a retry, while a
  // failed save does leave what the user typed on screen.
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  /** Loads the selectable note types from the client. */
  const loadTypes = useCallback(async () => {
    setLoading(true);
    setLoadError(null);

    try {
      const types = await fetchNoteTypes();
      setNoteTypes(types);
      setTypeId(types[0]?.id ?? "");
    } catch (e) {
      setLoadError(e instanceof Error ? e.message : ADD_NOTE_SCREEN.loadError);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTypes();
  }, [loadTypes]);

  // These two must keep the same identity between renders: the Android picker
  // lists them as effect dependencies and reopens the dialog when they change.
  const handleDateChange = useCallback((_event: unknown, selected: Date) => {
    if (Platform.OS !== "ios") setPickerOpen(false);
    setDate(selected);
  }, []);

  const closePicker = useCallback(() => setPickerOpen(false), []);

  const canSubmit =
    !saving && typeId !== "" && date !== null && noteText.trim() !== "";

  /** Validates, saves, and returns to the list. */
  const submit = async () => {
    const type = noteTypes.find((t) => t.id === typeId);
    if (!type || !date) return;

    setSaving(true);
    setSaveError(null);

    try {
      await addNote({
        id: createNoteId(),
        date: formatDate(date),
        type,
        noteText: noteText.trim(),
      });
      navigation.goBack();
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : ADD_NOTE_SCREEN.saveError);
      setSaving(false);
    }
  };

  return (
    <ScreenState loading={loading} error={loadError} onRetry={loadTypes}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + spacing.lg, paddingBottom: insets.bottom + spacing.xl },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title} accessibilityRole="header">
          {ADD_NOTE_SCREEN.title}
        </Text>

        <Text style={styles.label}>{ADD_NOTE_SCREEN.patientId}</Text>
        <View style={styles.field}>
          <Text style={styles.readOnly}>{patientId}</Text>
        </View>

        <Text style={styles.label}>
          {ADD_NOTE_SCREEN.noteType}
        </Text>
        <View style={styles.field}>
          <Picker
            selectedValue={typeId}
            onValueChange={setTypeId}
            accessibilityLabel={ADD_NOTE_SCREEN.noteType}
          >
            {noteTypes.map((type) => (
              <Picker.Item key={type.id} label={type.name} value={type.id} />
            ))}
          </Picker>
        </View>

        <Text style={styles.label}>{ADD_NOTE_SCREEN.date}</Text>
        <Pressable
          style={styles.field}
          onPress={() => setPickerOpen(true)}
          accessibilityRole="button"
          accessibilityLabel={
            date ? `${ADD_NOTE_SCREEN.date} ${formatDate(date)}` : ADD_NOTE_SCREEN.datePlaceholder
          }
          accessibilityHint={ADD_NOTE_SCREEN.dateHint}
        >
          <Text style={[styles.input, !date && styles.placeholder]}>
            {date ? formatDate(date) : ADD_NOTE_SCREEN.datePlaceholder}
          </Text>
        </Pressable>

        {pickerOpen && (
          <DateTimePicker
            value={date ?? today}
            mode="date"
            // Android opens a dialog and closes itself; iOS renders inline.
            display={Platform.OS === "ios" ? "spinner" : "default"}
            maximumDate={today}
            onValueChange={handleDateChange}
            onDismiss={closePicker}
          />
        )}

        {pickerOpen && Platform.OS === "ios" && (
          <ActionButton title={ADD_NOTE_SCREEN.doneDate} onPress={closePicker} />
        )}

        <Text style={styles.label}>{ADD_NOTE_SCREEN.noteText}</Text>
        <TextInput
          style={[styles.field, styles.input, styles.multiline]}
          value={noteText}
          onChangeText={setNoteText}
          placeholder={ADD_NOTE_SCREEN.noteTextPlaceholder}
          placeholderTextColor={colors.textMuted}
          accessibilityLabel={ADD_NOTE_SCREEN.noteText}
          multiline
          textAlignVertical="top"
        />

        {saveError ? (
          <Text
            style={styles.error}
            accessibilityRole="alert"
            accessibilityLiveRegion="polite"
          >
            {saveError}
          </Text>
        ) : null}

        <ActionButton
          title={ADD_NOTE_SCREEN.submit}
          onPress={submit}
          disabled={!canSubmit}
        />
        <ActionButton
          title={ADD_NOTE_SCREEN.cancel}
          onPress={() => navigation.goBack()}
          disabled={saving}
        />
      </ScrollView>
    </ScreenState>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.lg,
    // Keeps lines readable on tablets and in landscape.
    width: "100%",
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: "center",
  },
  title: {
    fontSize: fontSize.heading,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: fontSize.sm,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: spacing.xs,
  },
  field: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    marginBottom: spacing.lg,
    overflow: "hidden",
  },
  readOnly: {
    fontSize: fontSize.md,
    color: colors.text,
    padding: spacing.md,
  },
  input: {
    fontSize: fontSize.md,
    color: colors.text,
    padding: spacing.md,
  },
  multiline: {
    // Roughly four lines, so it shrinks with the text on a small screen.
    minHeight: fontSize.md * 6,
  },
  placeholder: {
    color: colors.textMuted,
  },
  error: {
    color: colors.danger,
    marginBottom: spacing.sm,
    textAlign: "center",
  },
});

export default AddClinicalNoteScreen;
