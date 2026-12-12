import type { QuestionBankId, QuestionBankInfo } from '../types/quiz';

export const QUESTION_BANKS: readonly QuestionBankInfo[] = [
  {
    id: 'ptit-curated',
    shortLabel: 'Bộ 1 · Biên soạn PTIT',
    title: 'Bộ Biên soạn Chuẩn đề cương PTIT',
    description:
      '360 câu hỏi biên soạn bám sát 12 chủ đề và 100% từ khóa đề cương môn Phát triển Ứng dụng Di động, giàu tình huống thực chiến Kotlin/Android/iOS và bẫy phòng thi.',
    attribution: 'Biên soạn & rà soát chuyên sâu theo đề cương MAD PTIT',
  },
  {
    id: 'official-sources',
    shortLabel: 'Bộ 2 · Nguồn chính thống',
    title: 'Bộ Tham chiếu Nguồn Chính thống & Đề mẫu Quốc tế',
    description:
      '240 câu hỏi tuyển chọn, Việt hóa và đính kèm đường dẫn kiểm chứng trực tiếp từ Google Android Developers Quizzes (CC BY 4.0), freeCodeCamp Developer Quiz (BSD-3-Clause), OWASP MASVS, MDN Web Docs, Scrum Guide & Firebase/Google Play Docs.',
    attribution:
      'Nguồn mở chính thống: Google Android Developers (CC BY 4.0), freeCodeCamp Developer Quiz Site (BSD-3-Clause), OWASP MASVS, MDN Web Docs, Scrum Guide & Firebase Docs',
  },
] as const;

export const QUESTION_BANK_MAP: Record<QuestionBankId, QuestionBankInfo> = QUESTION_BANKS.reduce(
  (acc, bank) => {
    acc[bank.id] = bank;
    return acc;
  },
  {} as Record<QuestionBankId, QuestionBankInfo>
);
