import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { QUESTION_MAP } from '../data/questions';
import { createQuizSession } from '../lib/quizEngine';
import { createEmptyStore, STORAGE_KEY } from '../lib/storage';

describe('PTIT MAD Prep — Full User Flows & Keyboard Ergonomics', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.scrollTo = vi.fn();
  });

  it('renders dashboard with 12 MAD topics and launches practice via pure keyboard workflow', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Ôn thi Phát triển Ứng dụng Di động'
    );
    expect(screen.getByText('MAD-MVP')).toBeInTheDocument();
    expect(screen.getByText('MAD-RELEASE')).toBeInTheDocument();

    // Launch first topic practice
    const practiceButtons = screen.getAllByRole('button', { name: /Luyện ngay/i });
    await user.click(practiceButtons[0]);

    // Inside QuizView: Câu 1/30
    expect(screen.getByText(/Câu 1/i)).toBeInTheDocument();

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

  it('persists checkpoint across page reload (unmount + remount)', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);

    const practiceButtons = screen.getAllByRole('button', { name: /Luyện ngay/i });
    await user.click(practiceButtons[0]);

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
    expect(screen.getByText('Chọn tất cả phương án đúng')).toBeInTheDocument();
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

  it('runs a Mock Exam session and transitions to Summary with topic breakdown', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Thi thử Tổng hợp/i }));
    const startExamBtn = await screen.findByRole('button', { name: /Bắt đầu làm bài thi/i });
    await user.click(startExamBtn);

    expect(screen.getByRole('timer')).toBeInTheDocument();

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

    // Enter quiz, select option 1, focus Theme button in header, press Enter -> should NOT check answer
    const practiceButtons = screen.getAllByRole('button', { name: /Luyện ngay/i });
    await user.click(practiceButtons[0]);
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
    expect(screen.getByText('Nguồn chính thống')).toBeInTheDocument();

    // Select option 1 & check -> SourceCitationBox with external link renders
    fireEvent.keyDown(window, { key: '1' });
    fireEvent.keyDown(window, { key: 'Enter' });

    expect(screen.getByText(/Nguồn kiểm chứng/i)).toBeInTheDocument();
    const link = screen.getByRole('link', { name: /Mở tài liệu gốc/i });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link.getAttribute('href')).toMatch(/^https:\/\//);
  });
});
