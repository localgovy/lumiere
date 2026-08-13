import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Pressable,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useAIAssistant } from '../context/AIAssistantContext';
import { QUIZ_QUESTIONS, scoreDishes, type QuizAnswers } from '../data/aiQuiz';
import { getRecommendationBlurb } from '../lib/groq';
import AIPickCard from './AIPickCard';
import DishDetailModal from './DishDetailModal';
import theme from '../theme';
import type { Dish } from '../data/menu';

type Step = 'quiz' | 'loading' | 'results';
const TOTAL = QUIZ_QUESTIONS.length;

export default function AIAssistantSheet() {
  const { visible, close } = useAIAssistant();
  const [quizStep, setQuizStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({});
  const [uiStep, setUiStep] = useState<Step>('quiz');
  const [candidates, setCandidates] = useState<Dish[]>([]);
  const [blurb, setBlurb] = useState<string | null>(null);
  const [detail, setDetail] = useState<Dish | null>(null);

  const currentQ = QUIZ_QUESTIONS[quizStep];

  function reset() {
    setQuizStep(0);
    setAnswers({});
    setUiStep('quiz');
    setCandidates([]);
    setBlurb(null);
    setDetail(null);
  }

  function handleClose() {
    close();
    setTimeout(reset, 400);
  }

  async function handleOption(optionId: string) {
    const newAnswers = { ...answers, [currentQ.id]: optionId } as QuizAnswers;
    setAnswers(newAnswers);
    if (quizStep < TOTAL - 1) {
      setQuizStep(quizStep + 1);
      return;
    }
    setUiStep('loading');
    const scored = scoreDishes(newAnswers);
    setCandidates(scored);
    const text = await getRecommendationBlurb(newAnswers, scored);
    setBlurb(
      text ??
        'A few dishes from the menu that match what you described. Add what you’d like.',
    );
    setUiStep('results');
  }

  return (
    <>
      <Modal visible={visible} transparent animationType="fade" onRequestClose={handleClose}>
        <Pressable style={styles.backdrop} onPress={handleClose}>
          <Pressable style={styles.sheet} onPress={() => {}}>
            <View style={styles.header}>
              <View>
                <Text style={styles.folio}>Menu help</Text>
                <Text style={styles.headerTitle}>
                  {uiStep === 'results' ? 'Suggested for you' : 'How do you like to dine?'}
                </Text>
              </View>
              <TouchableOpacity onPress={handleClose} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <Text style={styles.close}>Close</Text>
              </TouchableOpacity>
            </View>

            {uiStep === 'quiz' && (
              <View style={styles.body}>
                <Text style={styles.progress}>
                  {String(quizStep + 1).padStart(2, '0')}  /  {String(TOTAL).padStart(2, '0')}
                </Text>
                <Text style={styles.q}>{currentQ.question}</Text>
                {currentQ.subtext ? <Text style={styles.sub}>{currentQ.subtext}</Text> : null}
                <View style={styles.options}>
                  {currentQ.options.map((opt, i) => (
                    <TouchableOpacity
                      key={opt.id}
                      style={styles.option}
                      onPress={() => handleOption(opt.id)}
                      activeOpacity={0.85}
                    >
                      <Text style={styles.optNum}>{String(i + 1).padStart(2, '0')}</Text>
                      <Text style={styles.optionLabel}>{opt.label}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {uiStep === 'loading' && (
              <View style={styles.loading}>
                <ActivityIndicator color={theme.colors.primary} />
                <Text style={styles.sub}>Finding dishes for you…</Text>
              </View>
            )}

            {uiStep === 'results' && (
              <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
                {blurb ? <Text style={styles.blurb}>{blurb}</Text> : null}
                {candidates.map((d) => (
                  <AIPickCard key={d.id} dish={d} onPress={() => setDetail(d)} />
                ))}
                {candidates.length === 0 && (
                  <Text style={styles.sub}>No matching dishes — browse the full menu.</Text>
                )}
                <TouchableOpacity style={styles.reset} onPress={reset}>
                  <Text style={styles.resetText}>Start over</Text>
                </TouchableOpacity>
              </ScrollView>
            )}
          </Pressable>
        </Pressable>
      </Modal>
      <DishDetailModal dish={detail} visible={!!detail} onClose={() => setDetail(null)} />
    </>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: theme.colors.overlay,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: theme.colors.background,
    maxHeight: '88%',
    minHeight: '58%',
    paddingBottom: 28,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 28,
    paddingVertical: 18,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.deepCharcoal,
  },
  folio: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 13,
    color: theme.colors.primary,
    marginBottom: 4,
  },
  headerTitle: {
    fontFamily: theme.fonts.serif,
    fontSize: 24,
    color: theme.colors.deepCharcoal,
  },
  close: {
    fontFamily: theme.fonts.medium,
    fontSize: 13,
    color: theme.colors.deepCharcoal,
    marginTop: 4,
  },
  body: { padding: 28 },
  progress: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 13,
    color: theme.colors.primary,
    marginBottom: 10,
  },
  q: {
    fontFamily: theme.fonts.serif,
    fontSize: 26,
    lineHeight: 32,
    color: theme.colors.deepCharcoal,
  },
  sub: {
    fontFamily: theme.fonts.body,
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginTop: 8,
  },
  options: { marginTop: 20, gap: 8 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 16,
    paddingHorizontal: 14,
    minHeight: 56,
    borderWidth: 1,
    borderColor: 'rgba(18,18,18,0.16)',
    backgroundColor: theme.colors.surface,
  },
  optNum: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 13,
    color: theme.colors.primary,
    width: 28,
  },
  optionLabel: {
    flex: 1,
    fontFamily: theme.fonts.serif,
    fontSize: 17,
    color: theme.colors.deepCharcoal,
  },
  loading: { padding: 48, alignItems: 'center', gap: 16 },
  blurb: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 16,
    lineHeight: 24,
    color: theme.colors.textSecondary,
    marginBottom: 20,
  },
  reset: { alignSelf: 'flex-start', marginTop: 16, marginBottom: 24 },
  resetText: { fontFamily: theme.fonts.medium, fontSize: 13, color: theme.colors.deepCharcoal },
});
