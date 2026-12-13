import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { QUESTION_MAP } from '../data/questions';
import { createQuizSession } from '../lib/quizEngine';
import { createEmptyStore, STORAGE_KEY } from '../lib/storage';

async function launchFirstTopicQuizNow(user: ReturnType<typeof userEvent.setup>) {
  const practiceButtons = screen.getAllByRole('button', { name: /Luyện ngay/i });
  await user.click(practiceButtons[0]);
  const prepDialog = screen.getByRole('dialog');
  await user.click(within(prepDialog).getByRole('button', { name: /Bắt đầu làm bài ngay/i }));
}

describe('PTIT MAD Prep — Full User Flows, Theory Study, Hints & Keyboard Ergonomics', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.scrollTo = vi.fn();
  });

  it('renders dashboard with 12 MAD topics, supports hint (H), and launches practice via pure keyboard workflow', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Ôn thi Phát triển Ứng dụng Di động'
    );
    expect(screen.getByText('MAD-MVP')).toBeInTheDocument();
    expect(screen.getByText('MAD-RELEASE')).toBeInTheDocument();

    await launchFirstTopicQuizNow(user);

    // Inside QuizView: Câu 1/50
    expect(screen.getByText(/Câu 1/i)).toBeInTheDocument();

    // Press 'h' to reveal Socratic hint before answering
    fireEvent.keyDown(window, { key: 'h' });
    expect(screen.getByText(/Gợi ý định hướng tư duy/i)).toBeInTheDocument();

    // Select option 1 using keyboard key '1'
    fireEvent.keyDown(window, { key: '1' });
    const radios = screen.getAllByRole('radio');
    expect(radios[0]).toHaveAttribute('aria-checked', 'true');

    // Press Enter to check answer -> Explanation + Theory + Exam Tip appear!
    fireEvent.keyDown(window, { key: 'Enter' });
    expect(screen.getByText(/Lý thuyết cốt lõi cần nắm/i)).toBeInTheDocument();
    expect(screen.getByText(/Mẹo phòng thi & Bẫy thường gặp/i)).toBeInTheDocument();

    // Press 'f' to flag and 's' to bookmark
    fireEvent.keyDown(window, { key: 'f' });
    fireEvent.keyDown(window, { key: 's' });
    expect(screen.getByRole('button', { name: /Đã lưu/i })).toHaveAttribute('aria-pressed', 'true');

    // Press Enter again to advance to question 2
    fireEvent.keyDown(window, { key: 'Enter' });
    expect(screen.getByText(/Câu 2/i)).toBeInTheDocument();

    // Press ArrowLeft to go back to question 1
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(screen.getByText(/Câu 1/i)).toBeInTheDocument();
  });

  it('offers Pre-Quiz Theory Review choice before starting a topic quiz and persists studied status', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Click Luyện ngay on topic 1 -> TopicPrepModal appears
    const practiceButtons = screen.getAllByRole('button', { name: /Luyện ngay/i });
    await user.click(practiceButtons[0]);

    const prepDialog = screen.getByRole('dialog');
    expect(within(prepDialog).getByText(/xem nhanh một lượt lý thuyết/i)).toBeInTheDocument();

    // Choose "Ôn lý thuyết trước"
    await user.click(within(prepDialog).getByRole('button', { name: /Ôn lý thuyết trước/i }));

    // Guided Theory Study view opens with diagram, official references, and Start Quiz CTA
    expect(await screen.findByText(/Ôn nhanh lý thuyết trước khi làm bài/i)).toBeInTheDocument();
    expect(screen.getByText(/Sơ đồ Trực quan:/i)).toBeInTheDocument();
    expect(screen.getByText(/Nguồn tài liệu chính thống tham khảo/i)).toBeInTheDocument();

    // Click "Bắt đầu làm bài" from the guided theory banner -> marks topic studied and opens QuizView
    const startBtns = screen.getAllByRole('button', { name: /Bắt đầu làm bài/i });
    await user.click(startBtns[0]);
    expect(screen.getByText(/Câu 1/i)).toBeInTheDocument();

    // Return to Dashboard -> "Đã ôn LT" badge appears on MAD-MVP
    await user.click(screen.getByRole('button', { name: /Lưu & Thoát/i }));
    expect(screen.getByText('Đã ôn LT')).toBeInTheDocument();
  });

  it('persists checkpoint across page reload (unmount + remount)', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);

    await launchFirstTopicQuizNow(user);

    fireEvent.keyDown(window, { key: '2' });
    fireEvent.keyDown(window, { key: 'Enter' });
    fireEvent.keyDown(window, { key: 'Enter' }); // now on Q2

    await user.click(screen.getByRole('button', { name: /Lưu & Thoát/i }));
    expect(screen.getByText(/Checkpoint đã lưu/i)).toBeInTheDocument();
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeTruthy();

    // Simulate full browser reload
    unmount();
    render(<App />);

    expect(screen.getByText(/Checkpoint đã lưu/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Tiếp tục làm bài/i }));
    expect(screen.getByText(/Câu 2/i)).toBeInTheDocument();
  });

  it('lets a learner toggle multiple options, check them and review the answer', async () => {
    const user = userEvent.setup();
    const question = QUESTION_MAP['MAD-PHOTO-5264'];
    const activeSession = createQuizSession({
      mode: 'practice',
      title: 'Luyện chọn nhiều đáp án',
      subtitle: 'PTIT',
      questions: [question],
      shuffleQuestions: false,
      shuffleOptions: false,
    });

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...createEmptyStore(), activeSession }));
    render(<App />);
    await user.click(screen.getByRole('button', { name: /Tiếp tục làm bài/i }));
    expect(screen.getByText('Chọn nhiều đáp án')).toBeInTheDocument();
    expect(screen.getByText('Chọn tất cả phương án đúng')).toBeInTheDocument();
    // Hint works seamlessly on multiple-answer questions too
    fireEvent.keyDown(window, { key: 'h' });
    expect(screen.getByText(question.hint)).toBeInTheDocument();
    const options = screen.getAllByRole('checkbox');
    const [first, second] = question.correctIndices!;
    await user.click(options[first]);
    await user.click(options[second]);
    expect(options[first]).toHaveAttribute('aria-checked', 'true');
    expect(options[second]).toHaveAttribute('aria-checked', 'true');
    await user.click(options[first]);
    expect(options[first]).toHaveAttribute('aria-checked', 'false');
    await user.click(options[first]);
    await user.click(screen.getByRole('button', { name: /Kiểm tra đáp án/i }));
    expect(options[first]).toBeDisabled();
    expect(options[second]).toBeDisabled();
    expect(screen.getAllByText('Đáp án đúng')).toHaveLength(2);
    expect(screen.getByText(question.explanation)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Xem bảng tổng kết/i }));
    expect(await screen.findByText('Độ chính xác')).toBeInTheDocument();
    expect(screen.getByText('100%')).toBeInTheDocument();
    expect(screen.getAllByLabelText('Đáp án đúng')).toHaveLength(2);
  });

  it('runs a Mock Exam session (without hints) and transitions to Summary with topic breakdown', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Thi thử Tổng hợp/i }));
    const startExamBtn = await screen.findByRole('button', { name: /Bắt đầu làm bài thi/i });
    await user.click(startExamBtn);

    expect(screen.getByRole('timer')).toBeInTheDocument();
    // Hints are disabled in strict exam mode
    fireEvent.keyDown(window, { key: 'h' });
    expect(screen.queryByText(/Gợi ý định hướng tư duy/i)).not.toBeInTheDocument();

    // Answer question 1 and submit exam
    fireEvent.keyDown(window, { key: '1' });
    await user.click(screen.getByRole('button', { name: /Nộp bài thi/i }));

    const dialog = screen.getByRole('dialog');
    await user.click(within(dialog).getByRole('button', { name: /Nộp bài ngay/i }));

    expect(await screen.findByText(/Điểm hệ 10 PTIT/i)).toBeInTheDocument();
    expect(screen.getByText(/Phân tích kết quả theo chủ đề/i)).toBeInTheDocument();
  });

  it('searches with accent folding in Study Hub and avoids Enter hijacking on header buttons', async () => {
    const user = userEvent.setup();
    render(<App />);

    await launchFirstTopicQuizNow(user);
    fireEvent.keyDown(window, { key: '1' });

    const themeBtn = screen.getByRole('button', { name: /Chuyển sang giao diện/i });
    themeBtn.focus();
    fireEvent.keyDown(themeBtn, { key: 'Enter' });
    expect(screen.queryByText(/Lý thuyết cốt lõi cần nắm/i)).not.toBeInTheDocument();

    // Repeat Enter does not trigger check either
    fireEvent.keyDown(window, { key: 'Enter', repeat: true });
    expect(screen.queryByText(/Lý thuyết cốt lõi cần nắm/i)).not.toBeInTheDocument();

    // Navigate to Study Hub and test accent-insensitive search ("vong doi" matches "vòng đời")
    const nav = screen.getByRole('navigation', { name: 'Điều hướng chính' });
    await user.click(within(nav).getByRole('button', { name: /Từ khóa & Tra cứu/i }));

    const searchInput = await screen.findByRole('searchbox', {
      name: /Tìm kiếm câu hỏi và lý thuyết/i,
    });
    await user.type(searchInput, 'vong doi');

    expect(screen.getByText(/Tìm thấy/i)).toBeInTheDocument();
    const revealButtons = screen.getAllByRole('button', { name: /Xem đáp án & lý thuyết/i });
    expect(revealButtons.length).toBeGreaterThan(0);

    await user.click(revealButtons[0]);
    expect(screen.getByText(/Giải thích:/i)).toBeInTheDocument();
  });

  it('switches to the Official Sources bank (240 questions) and renders a source citation link', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Select Bộ 2 · Nguồn chính thống
    const bankBtn = screen.getByRole('button', { name: /Bộ 2 · Nguồn chính thống/i });
    await user.click(bankBtn);
    expect(bankBtn).toHaveAttribute('aria-pressed', 'true');

    // Topic cards should now show 20 câu for Bộ 2
    const practiceButtons = screen.getAllByRole('button', { name: /Luyện ngay \(20 câu\)/i });
    expect(practiceButtons).toHaveLength(12);

    await user.click(practiceButtons[0]);
    const prepDialog = screen.getByRole('dialog');
    await user.click(within(prepDialog).getByRole('button', { name: /Bắt đầu làm bài ngay/i }));
    expect(screen.getByText('Nguồn chính thống')).toBeInTheDocument();

    // Select option 1 & check -> SourceCitationBox with external link renders
    fireEvent.keyDown(window, { key: '1' });
    fireEvent.keyDown(window, { key: 'Enter' });

    expect(screen.getByText(/Nguồn kiểm chứng/i)).toBeInTheDocument();
    const link = screen.getByRole('link', { name: /Mở tài liệu gốc/i });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link.getAttribute('href')).toMatch(/^https:\/\//);
  });

  it('opens the Curated Exam Papers section, expands a blueprint, runs Exam 01, and tracks completion', async () => {
    const user = userEvent.setup();
    render(<App />);

    const nav = screen.getByRole('navigation', { name: 'Điều hướng chính' });
    await user.click(within(nav).getByRole('button', { name: /^Đề thi/i }));

    expect(
      await screen.findByRole('heading', { name: /Bộ Đề thi Trọng tâm MAD PTIT/i })
    ).toBeInTheDocument();

    // Expand blueprint matrix on first exam
    const matrixButtons = screen.getAllByRole('button', { name: /Xem ma trận đề/i });
    expect(matrixButtons).toHaveLength(8);
    await user.click(matrixButtons[0]);
    expect(screen.getByText(/Tiêu chí tuyển chọn đề/i)).toBeInTheDocument();

    // Start Exam 01 in timed exam mode
    const timedButtons = screen.getAllByRole('button', { name: /Thi bấm giờ/i });
    await user.click(timedButtons[0]);

    expect(screen.getByRole('timer')).toBeInTheDocument();
    expect(screen.getByText(/ĐỀ 01/i)).toBeInTheDocument();

    // Answer Q1 and submit
    fireEvent.keyDown(window, { key: '1' });
    await user.click(screen.getByRole('button', { name: /Nộp bài thi/i }));
    const dialog = screen.getByRole('dialog');
    await user.click(within(dialog).getByRole('button', { name: /Nộp bài ngay/i }));

    // Summary shows "Về Bộ đề thi" button -> clicking returns to Exam Papers with best score tracked
    const backToExamsBtn = await screen.findByRole('button', { name: /Về Bộ đề thi/i });
    await user.click(backToExamsBtn);

    expect(await screen.findByText(/Cao nhất \d+\.\d\/10 · 1 lần/i)).toBeInTheDocument();
    expect(screen.getByText(/Kết quả làm Bộ đề tuyển chọn gần đây/i)).toBeInTheDocument();
  });

  it('switches to the per-topic High-Yield filter (30 questions per topic) and launches focused practice', async () => {
    const user = userEvent.setup();
    render(<App />);

    const highYieldBtn = screen.getByRole('button', { name: /Chọn lọc ra thi/i });
    await user.click(highYieldBtn);
    expect(highYieldBtn).toHaveAttribute('aria-pressed', 'true');

    // Every single one of the 12 topics should show exactly 30 questions!
    const practiceButtons = screen.getAllByRole('button', { name: /Luyện ngay \(30 câu\)/i });
    expect(practiceButtons).toHaveLength(12);

    await user.click(practiceButtons[0]);
    const prepDialog = screen.getByRole('dialog');
    expect(within(prepDialog).getByText(/Chọn lọc ra thi/i)).toBeInTheDocument();
    await user.click(within(prepDialog).getByRole('button', { name: /Bắt đầu làm bài ngay/i }));

    expect(screen.getByText('1/30')).toBeInTheDocument();
    expect(screen.getByText('Trọng tâm thi')).toBeInTheDocument();
  });
});
