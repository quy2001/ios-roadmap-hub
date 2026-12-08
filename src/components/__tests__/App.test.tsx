import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { App } from '../../App';

describe('iOS Roadmap Hub App', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders the 12-phase roadmap overview and allows searching by Flutter keyword', () => {
    render(<App />);

    const main = screen.getByRole('main');
    expect(within(main).getByText('Học lập trình iOS chuẩn thực chiến')).toBeInTheDocument();
    expect(within(main).getByText('Nền tảng Swift & iOS')).toBeInTheDocument();
    expect(within(main).getByText('ASO & Cập nhật liên tục (WWDC)')).toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText(/Tìm bài học, API Swift/i);
    fireEvent.change(searchInput, { target: { value: 'Isolate' } });

    expect(
      within(main).getByText(/Swift Concurrency: async\/await/i)
    ).toBeInTheDocument();
    expect(
      within(main).queryByText('Thiết kế giao diện chuẩn iOS — Apple HIG')
    ).not.toBeInTheDocument();
  });

  it('filters topics by track and opens topic detail with Bug-Hunt, Quiz, and Flutter Bridge toggle', () => {
    render(<App />);
    const main = screen.getByRole('main');

    // Filter by SwiftUI track
    const swiftuiFilter = screen.getByRole('button', { name: 'SwiftUI' });
    fireEvent.click(swiftuiFilter);
    expect(
      within(main).getByText('SwiftUI 1: Cấu trúc App, Thành phần UI & Hệ thống Layout')
    ).toBeInTheDocument();
    expect(
      within(main).getByText('SwiftUI 2: Quản lý State, Data Flow & Vòng đời View')
    ).toBeInTheDocument();
    expect(
      within(main).queryByText('UIKit Cơ bản, Auto Layout & Vòng đời ViewController')
    ).not.toBeInTheDocument();

    // Open ARC Memory Management via sidebar
    const arcSidebarBtn = screen.getByRole('button', {
      name: /Quản lý bộ nhớ với ARC/i,
    });
    fireEvent.click(arcSidebarBtn);

    expect(
      screen.getByRole('heading', { name: /Quản lý bộ nhớ với ARC/i })
    ).toBeInTheDocument();
    expect(screen.getByText('Bài giảng tường thuật từng bước')).toBeInTheDocument();
    expect(screen.getByText(/Cầu nối tư duy: Flutter \/ Dart → iOS \/ Swift/i)).toBeInTheDocument();

    // Toggle Flutter Bridge off and back on
    const flutterBridgeBtn = screen.getByRole('button', { name: /Cầu nối Flutter/i });
    fireEvent.click(flutterBridgeBtn);
    expect(screen.queryByText(/Cầu nối tư duy: Flutter \/ Dart → iOS \/ Swift/i)).not.toBeInTheDocument();
    fireEvent.click(flutterBridgeBtn);
    expect(screen.getByText(/Cầu nối tư duy: Flutter \/ Dart → iOS \/ Swift/i)).toBeInTheDocument();

    // Solve Bug-Hunt
    const correctOption = screen.getByRole('button', {
      name: /Thêm từ khóa weak trước var delegate/i,
    });
    fireEvent.click(correctOption);
    expect(screen.getByText('Chính xác!')).toBeInTheDocument();
    expect(screen.getByText('Đã giải đúng')).toBeInTheDocument();

    // Answer Quiz questions and submit
    fireEvent.click(
      screen.getByRole('button', {
        name: /Vì weak chỉ áp dụng được cho Reference Type/i,
      })
    );
    fireEvent.click(
      screen.getByRole('button', {
        name: /weak là Optional và tự động chuyển thành nil/i,
      })
    );
    fireEvent.click(screen.getByRole('button', { name: /Kiểm tra đáp án/i }));
    expect(screen.getByText('Kết quả: 2/2 câu đúng')).toBeInTheDocument();

    // Mark completed and verify persistence in localStorage
    const completedBtn = screen.getByRole('button', { name: 'Đã nắm' });
    fireEvent.click(completedBtn);

    const savedRaw = window.localStorage.getItem('ios_roadmap_hub_progress_v1');
    expect(savedRaw).toBeTruthy();
    const saved = JSON.parse(savedRaw!);
    expect(saved.statuses['memory-management-arc']).toBe('completed');
    expect(saved.solvedBugHunts['memory-management-arc']).toBe(true);
    expect(saved.quizScores['memory-management-arc']).toEqual({ score: 2, total: 2 });
  });

  it('opens the Capstone Projects modal', () => {
    render(<App />);
    const capstonesBtn = screen.getByRole('button', { name: '3 Dự án thực hành' });
    fireEvent.click(capstonesBtn);

    expect(
      screen.getByRole('dialog', { name: 'Dự án thực hành tổng hợp' })
    ).toBeInTheDocument();
    expect(screen.getByText(/Smart Expense Tracker/i)).toBeInTheDocument();
    expect(screen.getByText(/DevPulse — GitHub & Tech News Reader/i)).toBeInTheDocument();
  });
});
