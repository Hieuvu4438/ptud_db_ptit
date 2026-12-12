import type { TopicId } from '../types/quiz';

interface TheoryDiagramProps {
  topicId: TopicId;
}

/**
 * Custom theme-aware SVG architecture & concept visualizations for all 12 PTIT MAD topics.
 * All colors bind to semantic CSS custom properties so diagrams stay WCAG-compliant in both light and dark modes.
 */
export function TheoryDiagram({ topicId }: TheoryDiagramProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] p-3 sm:p-4">
      {renderDiagram(topicId)}
    </div>
  );
}

function DefsArrows() {
  return (
    <defs>
      <marker id="arr-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
      </marker>
      <marker id="arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
      </marker>
      <marker id="arr-info" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--info)" />
      </marker>
      <marker id="arr-success" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--success)" />
      </marker>
      <marker id="arr-warning" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warning)" />
      </marker>
    </defs>
  );
}

function renderDiagram(topicId: TopicId) {
  switch (topicId) {
    case 'MAD-MVP':
      return (
        <svg viewBox="0 0 760 225" className="mx-auto h-auto w-full min-w-[540px]" role="img" aria-label="Sơ đồ quy trình khám phá vấn đề đến MVP và MoSCoW">
          <DefsArrows />
          {/* Step 1 */}
          <rect x="14" y="24" width="152" height="84" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
          <text x="90" y="50" textAnchor="middle" fill="var(--danger)" fontSize="11" fontWeight="700">1. PROBLEM</text>
          <text x="90" y="70" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="600">Pain Point &amp; User</text>
          <text x="90" y="90" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">User Interview thực tế</text>
          <line x1="166" y1="66" x2="202" y2="66" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#arr-muted)" />

          {/* Step 2 */}
          <rect x="206" y="24" width="152" height="84" rx="10" fill="var(--warning-soft)" stroke="var(--warning-border)" strokeWidth="1.5" />
          <text x="282" y="50" textAnchor="middle" fill="var(--warning)" fontSize="11" fontWeight="700">2. PROTOTYPE</text>
          <text x="282" y="70" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="600">Wireframe / Figma</text>
          <text x="282" y="90" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">Kiểm chứng UX sớm</text>
          <line x1="358" y1="66" x2="394" y2="66" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#arr-muted)" />

          {/* Step 3 */}
          <rect x="398" y="24" width="156" height="84" rx="10" fill="var(--info-soft)" stroke="var(--info-border)" strokeWidth="1.5" />
          <text x="476" y="50" textAnchor="middle" fill="var(--info)" fontSize="11" fontWeight="700">3. SCOPE &amp; BACKLOG</text>
          <text x="476" y="70" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="600">User Story + MoSCoW</text>
          <text x="476" y="90" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">Lọc Must-have / RICE</text>
          <line x1="554" y1="66" x2="590" y2="66" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#arr-accent)" />

          {/* Step 4 */}
          <rect x="594" y="24" width="152" height="84" rx="10" fill="var(--success-soft)" stroke="var(--success-border)" strokeWidth="1.5" />
          <text x="670" y="50" textAnchor="middle" fill="var(--success)" fontSize="11" fontWeight="700">4. MVP CHẠY THẬT</text>
          <text x="670" y="70" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="600">Minimum + Viable</text>
          <text x="670" y="90" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">Validated Learning</text>

          {/* Build - Measure - Learn feedback loop */}
          <path d="M 670 108 L 670 164 Q 670 180 654 180 L 106 180 Q 90 180 90 164 L 90 112" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="5 4" markerEnd="url(#arr-accent)" />
          <rect x="242" y="160" width="276" height="36" rx="18" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.2" />
          <text x="380" y="182" textAnchor="middle" fill="var(--accent)" fontSize="11.5" fontWeight="700">
            Vòng lặp Lean: Build → Measure → Learn
          </text>
          <text x="380" y="213" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">
            User Story: As a [Who] · I want [What] · so that [Why / Value] — Tiêu chí INVEST
          </text>
        </svg>
      );

    case 'MAD-ARCH':
      return (
        <svg viewBox="0 0 760 245" className="mx-auto h-auto w-full min-w-[540px]" role="img" aria-label="Kiến trúc phân tầng Android MVVM, UDF và Repository">
          <DefsArrows />
          {/* UI Layer */}
          <rect x="24" y="26" width="220" height="150" rx="12" fill="var(--info-soft)" stroke="var(--info-border)" strokeWidth="1.5" />
          <text x="134" y="48" textAnchor="middle" fill="var(--info)" fontSize="11.5" fontWeight="700">UI LAYER (Presentation)</text>
          <rect x="42" y="62" width="184" height="44" rx="8" fill="var(--bg-surface)" stroke="var(--border-default)" />
          <text x="134" y="81" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="600">UI Elements</text>
          <text x="134" y="97" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Compose / Activity / SwiftUI</text>
          <rect x="42" y="118" width="184" height="44" rx="8" fill="var(--bg-surface)" stroke="var(--border-default)" />
          <text x="134" y="137" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="600">ViewModel (State Holder)</text>
          <text x="134" y="153" textAnchor="middle" fill="var(--text-muted)" fontSize="10">StateFlow&lt;UiState&gt; (Read-only)</text>

          {/* Domain Layer */}
          <rect x="296" y="46" width="168" height="110" rx="12" fill="var(--warning-soft)" stroke="var(--warning-border)" strokeWidth="1.5" strokeDasharray="5 3" />
          <text x="380" y="68" textAnchor="middle" fill="var(--warning)" fontSize="11" fontWeight="700">DOMAIN LAYER</text>
          <text x="380" y="83" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">(Tùy chọn · Thuần Kotlin)</text>
          <rect x="314" y="96" width="132" height="44" rx="8" fill="var(--bg-surface)" stroke="var(--border-default)" />
          <text x="380" y="115" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="600">UseCases</text>
          <text x="380" y="131" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Domain Models</text>

          {/* Data Layer */}
          <rect x="516" y="26" width="220" height="150" rx="12" fill="var(--success-soft)" stroke="var(--success-border)" strokeWidth="1.5" />
          <text x="626" y="48" textAnchor="middle" fill="var(--success)" fontSize="11.5" fontWeight="700">DATA LAYER (SSOT)</text>
          <rect x="534" y="62" width="184" height="44" rx="8" fill="var(--bg-surface)" stroke="var(--border-default)" />
          <text x="626" y="81" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="600">Repository</text>
          <text x="626" y="97" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Điều phối Cache + Mapper DTO</text>
          <rect x="534" y="118" width="88" height="44" rx="8" fill="var(--bg-surface)" stroke="var(--border-default)" />
          <text x="578" y="137" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontWeight="600">Remote API</text>
          <text x="578" y="152" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Retrofit</text>
          <rect x="630" y="118" width="88" height="44" rx="8" fill="var(--bg-surface)" stroke="var(--border-default)" />
          <text x="674" y="137" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontWeight="600">Local DB</text>
          <text x="674" y="152" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Room/Store</text>

          {/* Arrows: Events UP/Right, State DOWN/Left */}
          <line x1="244" y1="86" x2="292" y2="86" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arr-accent)" />
          <line x1="464" y1="86" x2="512" y2="86" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arr-accent)" />
          <line x1="516" y1="126" x2="468" y2="126" stroke="var(--success)" strokeWidth="1.8" markerEnd="url(#arr-success)" />
          <line x1="296" y1="126" x2="248" y2="126" stroke="var(--success)" strokeWidth="1.8" markerEnd="url(#arr-success)" />

          {/* Legend */}
          <rect x="70" y="194" width="620" height="36" rx="8" fill="var(--bg-subtle)" stroke="var(--border-default)" />
          <text x="380" y="216" textAnchor="middle" fill="var(--text-secondary)" fontSize="11" fontWeight="600">
            UDF: Events (lệnh gọi) → đi từ UI sang Data  |  State / Flow (bất biến) ← chảy ngược từ Data về UI
          </text>
        </svg>
      );

    case 'MAD-TEAM':
      return (
        <svg viewBox="0 0 760 225" className="mx-auto h-auto w-full min-w-[540px]" role="img" aria-label="Sơ đồ Git Branching và CI/CD Fail-Fast Pipeline">
          <DefsArrows />
          {/* Main branch */}
          <text x="24" y="52" fill="var(--text-primary)" fontSize="11.5" fontWeight="700" fontFamily="monospace">main</text>
          <line x1="78" y1="48" x2="718" y2="48" stroke="var(--info)" strokeWidth="3" />
          <circle cx="110" cy="48" r="7" fill="var(--info)" />
          <circle cx="200" cy="48" r="7" fill="var(--info)" />
          <circle cx="560" cy="48" r="8" fill="var(--success)" stroke="var(--bg-surface)" strokeWidth="2" />
          <text x="560" y="32" textAnchor="middle" fill="var(--success)" fontSize="10" fontWeight="700">Merge PR</text>
          <circle cx="670" cy="48" r="7" fill="var(--accent)" />
          <text x="670" y="32" textAnchor="middle" fill="var(--accent)" fontSize="10" fontWeight="700">CD Release</text>

          {/* Feature branch */}
          <text x="16" y="106" fill="var(--warning)" fontSize="11" fontWeight="700" fontFamily="monospace">feat/*</text>
          <path d="M 200 48 Q 225 48 240 102 L 480 102 Q 520 102 552 54" fill="none" stroke="var(--warning)" strokeWidth="2.5" />
          <circle cx="285" cy="102" r="6" fill="var(--warning)" />
          <text x="285" y="122" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Atomic Commit 1</text>
          <circle cx="385" cy="102" r="6" fill="var(--warning)" />
          <text x="385" y="122" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Atomic Commit 2</text>
          <circle cx="475" cy="102" r="6" fill="var(--warning)" />
          <text x="475" y="122" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Open PR + Review</text>

          {/* Fail-Fast CI Pipeline bar */}
          <text x="24" y="158" fill="var(--text-muted)" fontSize="10.5" fontWeight="700">CI FAIL-FAST PIPELINE (chạy tự động khi mở/cập nhật PR):</text>
          {[
            { x: 24, label: '1. Lint / Static', sub: '~15s', fill: 'var(--bg-surface)', stroke: 'var(--border-strong)' },
            { x: 174, label: '2. Unit Tests', sub: '~1 phút', fill: 'var(--info-soft)', stroke: 'var(--info-border)' },
            { x: 324, label: '3. Build APK/AAB', sub: '~3 phút', fill: 'var(--warning-soft)', stroke: 'var(--warning-border)' },
            { x: 474, label: '4. UI / E2E Test', sub: '~8 phút', fill: 'var(--accent-soft)', stroke: 'var(--accent-border)' },
            { x: 624, label: '5. Approve & Merge', sub: 'Protected main', fill: 'var(--success-soft)', stroke: 'var(--success-border)' },
          ].map((stage, i) => (
            <g key={stage.label}>
              <rect x={stage.x} y="168" width="124" height="44" rx="8" fill={stage.fill} stroke={stage.stroke} strokeWidth="1.2" />
              <text x={stage.x + 62} y="187" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontWeight="700">{stage.label}</text>
              <text x={stage.x + 62} y="203" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">{stage.sub}</text>
              {i < 4 && (
                <line x1={stage.x + 124} y1="190" x2={stage.x + 146} y2="190" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arr-muted)" />
              )}
            </g>
          ))}
        </svg>
      );

    case 'MAD-UXUI':
      return (
        <svg viewBox="0 0 760 225" className="mx-auto h-auto w-full min-w-[540px]" role="img" aria-label="Material 3 Window Size Classes và 4 trạng thái UI">
          <DefsArrows />
          <text x="190" y="22" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700">Material 3 Adaptive Window Size Classes</text>
          {/* Compact */}
          <rect x="20" y="34" width="84" height="132" rx="10" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="62" y="54" textAnchor="middle" fill="var(--accent)" fontSize="10.5" fontWeight="700">Compact</text>
          <text x="62" y="68" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">&lt; 600dp</text>
          <rect x="30" y="78" width="64" height="58" rx="4" fill="var(--bg-subtle)" />
          <rect x="26" y="144" width="72" height="16" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
          <text x="62" y="155" textAnchor="middle" fill="var(--accent)" fontSize="8.5" fontWeight="600">Bottom Bar</text>

          {/* Medium */}
          <rect x="118" y="34" width="114" height="132" rx="10" fill="var(--bg-surface)" stroke="var(--info)" strokeWidth="1.5" />
          <text x="175" y="54" textAnchor="middle" fill="var(--info)" fontSize="10.5" fontWeight="700">Medium</text>
          <text x="175" y="68" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">600 – 839dp</text>
          <rect x="126" y="78" width="22" height="80" rx="4" fill="var(--info-soft)" stroke="var(--info-border)" />
          <rect x="154" y="78" width="70" height="80" rx="4" fill="var(--bg-subtle)" />
          <text x="189" y="120" textAnchor="middle" fill="var(--text-secondary)" fontSize="9">Nav Rail</text>

          {/* Expanded */}
          <rect x="246" y="34" width="142" height="132" rx="10" fill="var(--bg-surface)" stroke="var(--success)" strokeWidth="1.5" />
          <text x="317" y="54" textAnchor="middle" fill="var(--success)" fontSize="10.5" fontWeight="700">Expanded</text>
          <text x="317" y="68" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">&gt;= 840dp</text>
          <rect x="254" y="78" width="28" height="80" rx="4" fill="var(--success-soft)" stroke="var(--success-border)" />
          <rect x="288" y="78" width="42" height="80" rx="4" fill="var(--bg-subtle)" />
          <rect x="336" y="78" width="44" height="80" rx="4" fill="var(--bg-subtle)" />
          <text x="334" y="120" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.5">List · Detail</text>

          {/* Right side: 4 UI States */}
          <line x1="408" y1="20" x2="408" y2="205" stroke="var(--border-default)" strokeDasharray="4 4" />
          <text x="582" y="22" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700">4 Trạng thái UI (sealed interface)</text>
          <rect x="428" y="38" width="144" height="58" rx="8" fill="var(--info-soft)" stroke="var(--info-border)" />
          <text x="500" y="61" textAnchor="middle" fill="var(--info)" fontSize="11" fontWeight="700">Loading State</text>
          <text x="500" y="80" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5">Skeleton / Shimmer</text>

          <rect x="590" y="38" width="144" height="58" rx="8" fill="var(--success-soft)" stroke="var(--success-border)" />
          <text x="662" y="61" textAnchor="middle" fill="var(--success)" fontSize="11" fontWeight="700">Content (Success)</text>
          <text x="662" y="80" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5">Dữ liệu + Pull Refresh</text>

          <rect x="428" y="110" width="144" height="58" rx="8" fill="var(--warning-soft)" stroke="var(--warning-border)" />
          <text x="500" y="133" textAnchor="middle" fill="var(--warning)" fontSize="11" fontWeight="700">Empty State</text>
          <text x="500" y="152" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5">Hướng dẫn + CTA tạo mới</text>

          <rect x="590" y="110" width="144" height="58" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
          <text x="662" y="133" textAnchor="middle" fill="var(--danger)" fontSize="11" fontWeight="700">Error State</text>
          <text x="662" y="152" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5">Thông báo rõ + Thử lại</text>

          {/* Bottom accessibility bar */}
          <rect x="20" y="182" width="714" height="32" rx="8" fill="var(--bg-subtle)" stroke="var(--border-default)" />
          <text x="377" y="202" textAnchor="middle" fill="var(--text-secondary)" fontSize="10.5" fontWeight="600">
            Accessibility: Touch Target &gt;= 48×48dp · Tương phản &gt;= 4.5:1 · Font dùng sp · Không chỉ báo lỗi bằng màu đỏ
          </text>
        </svg>
      );

    case 'MAD-FLOW':
      return (
        <svg viewBox="0 0 760 230" className="mx-auto h-auto w-full min-w-[540px]" role="img" aria-label="Vòng đời Activity và phạm vi sống của ViewModel so với SavedStateHandle">
          <DefsArrows />
          {/* Lifecycle row */}
          {[
            { x: 14, label: 'onCreate', fill: 'var(--bg-surface)', stroke: 'var(--border-strong)' },
            { x: 136, label: 'onStart', fill: 'var(--info-soft)', stroke: 'var(--info-border)' },
            { x: 258, label: 'onResume', fill: 'var(--success-soft)', stroke: 'var(--success-border)' },
            { x: 380, label: 'onPause', fill: 'var(--warning-soft)', stroke: 'var(--warning-border)' },
            { x: 502, label: 'onStop', fill: 'var(--warning-soft)', stroke: 'var(--warning-border)' },
            { x: 624, label: 'onDestroy', fill: 'var(--danger-soft)', stroke: 'var(--danger-border)' },
          ].map((cb, i) => (
            <g key={cb.label}>
              <rect x={cb.x} y="24" width="102" height="38" rx="8" fill={cb.fill} stroke={cb.stroke} strokeWidth="1.4" />
              <text x={cb.x + 51} y="47" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="700" fontFamily="monospace">{cb.label}</text>
              {i < 5 && (
                <line x1={cb.x + 102} y1="43" x2={cb.x + 120} y2="43" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#arr-muted)" />
              )}
            </g>
          ))}
          <text x="309" y="16" textAnchor="middle" fill="var(--success)" fontSize="10" fontWeight="700">FOREGROUND (Tương tác)</text>
          <text x="553" y="16" textAnchor="middle" fill="var(--warning)" fontSize="10" fontWeight="700">BACKGROUND</text>

          {/* Survival scope bars */}
          <rect x="14" y="88" width="352" height="52" rx="10" fill="var(--info-soft)" stroke="var(--info-border)" strokeWidth="1.4" />
          <text x="190" y="109" textAnchor="middle" fill="var(--info)" fontSize="11.5" fontWeight="700">Configuration Change (Xoay màn hình / Dark Mode)</text>
          <text x="190" y="128" textAnchor="middle" fill="var(--text-secondary)" fontSize="10.5">Activity tạo lại · ViewModel SỐNG SÓT · onCleared() chưa gọi</text>

          <rect x="386" y="88" width="360" height="52" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
          <text x="566" y="109" textAnchor="middle" fill="var(--danger)" fontSize="11.5" fontWeight="700">System Process Death (OS thu hồi RAM ở nền)</text>
          <text x="566" y="128" textAnchor="middle" fill="var(--text-secondary)" fontSize="10.5">ViewModel BỊ XÓA · Cần SavedStateHandle / rememberSaveable</text>

          {/* Back Stack & Deep Link */}
          <rect x="14" y="158" width="732" height="56" rx="10" fill="var(--bg-subtle)" stroke="var(--border-default)" />
          <text x="380" y="180" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700">
            Navigation Back Stack (LIFO): Home → List → Detail   |   Verified App Links (HTTPS + assetlinks.json)
          </text>
          <text x="380" y="200" textAnchor="middle" fill="var(--text-secondary)" fontSize="10.5">
            Dùng popUpTo(inclusive=true) sau đăng nhập · launchSingleTop=true cho Bottom Nav · Không giữ Activity Context trong ViewModel
          </text>
        </svg>
      );

    case 'MAD-API':
      return (
        <svg viewBox="0 0 760 225" className="mx-auto h-auto w-full min-w-[540px]" role="img" aria-label="Luồng giao tiếp REST API, Serialization, Status Code và Retry">
          <DefsArrows />
          <rect x="18" y="34" width="150" height="78" rx="10" fill="var(--info-soft)" stroke="var(--info-border)" strokeWidth="1.5" />
          <text x="93" y="57" textAnchor="middle" fill="var(--info)" fontSize="11" fontWeight="700">MOBILE CLIENT</text>
          <text x="93" y="75" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontWeight="600">Domain ↔ DTO</text>
          <text x="93" y="94" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Timeout + If-None-Match</text>

          <line x1="168" y1="60" x2="296" y2="60" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arr-accent)" />
          <text x="232" y="52" textAnchor="middle" fill="var(--accent)" fontSize="10" fontWeight="700">HTTPS Request (JSON)</text>
          <line x1="296" y1="88" x2="172" y2="88" stroke="var(--success)" strokeWidth="1.8" markerEnd="url(#arr-success)" />
          <text x="234" y="105" textAnchor="middle" fill="var(--success)" fontSize="10" fontWeight="700">Status Code + Body / 304</text>

          <rect x="300" y="34" width="144" height="78" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="372" y="57" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="700">REST API SERVER</text>
          <text x="372" y="76" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">Stateless Endpoints</text>
          <text x="372" y="94" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">ETag · Idempotency-Key</text>

          <line x1="444" y1="73" x2="484" y2="73" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#arr-muted)" />

          {/* Status decision box */}
          <rect x="488" y="18" width="254" height="114" rx="10" fill="var(--bg-surface)" stroke="var(--border-default)" strokeWidth="1.5" />
          <text x="615" y="38" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="700">PHÂN LOẠI PHẢN HỒI &amp; RETRY</text>
          <text x="502" y="58" fill="var(--success)" fontSize="10.5" fontWeight="600">• 2xx / 304: Thành công / Dùng Cache</text>
          <text x="502" y="78" fill="var(--danger)" fontSize="10.5" fontWeight="600">• 4xx (400/403/404): Không Retry</text>
          <text x="502" y="98" fill="var(--warning)" fontSize="10.5" fontWeight="600">• 401: Refresh Token · 429: Retry-After</text>
          <text x="502" y="118" fill="var(--info)" fontSize="10.5" fontWeight="600">• 503/IOException: Backoff + Jitter</text>

          {/* Bottom rule */}
          <rect x="18" y="150" width="724" height="58" rx="10" fill="var(--warning-soft)" stroke="var(--warning-border)" />
          <text x="380" y="172" textAnchor="middle" fill="var(--warning)" fontSize="11" fontWeight="700">
            QUY TẮC IDEMPOTENCY: GET · PUT · DELETE an toàn để Retry  |  POST (Thanh toán) KHÔNG tự Retry nếu thiếu Idempotency-Key
          </text>
          <text x="380" y="194" textAnchor="middle" fill="var(--text-secondary)" fontSize="10.5">
            Exponential Backoff (1s → 2s → 4s) + Random Jitter chống hiệu ứng bão đồng loạt (Thundering Herd)
          </text>
        </svg>
      );

    case 'MAD-DATA':
      return (
        <svg viewBox="0 0 760 230" className="mx-auto h-auto w-full min-w-[540px]" role="img" aria-label="Kiến trúc lưu trữ cục bộ và Offline-First SSOT">
          <DefsArrows />
          {/* Top: Offline-First SSOT */}
          <rect x="20" y="22" width="150" height="66" rx="10" fill="var(--info-soft)" stroke="var(--info-border)" strokeWidth="1.5" />
          <text x="95" y="47" textAnchor="middle" fill="var(--info)" fontSize="11" fontWeight="700">UI / ViewModel</text>
          <text x="95" y="67" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">Observe Flow&lt;List&gt;</text>

          <line x1="242" y1="55" x2="174" y2="55" stroke="var(--success)" strokeWidth="2" markerEnd="url(#arr-success)" />
          <text x="208" y="45" textAnchor="middle" fill="var(--success)" fontSize="9.5" fontWeight="700">Flow</text>

          <rect x="246" y="16" width="240" height="78" rx="10" fill="var(--success-soft)" stroke="var(--success-border)" strokeWidth="1.8" />
          <text x="366" y="40" textAnchor="middle" fill="var(--success)" fontSize="11.5" fontWeight="700">ROOM / SQLITE (SSOT)</text>
          <text x="366" y="59" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">@Entity · @Dao · @Database</text>
          <text x="366" y="78" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">filesDir (Bền vững) · Migration an toàn</text>

          <line x1="566" y1="45" x2="490" y2="45" stroke="var(--info)" strokeWidth="1.8" markerEnd="url(#arr-info)" />
          <text x="528" y="37" textAnchor="middle" fill="var(--info)" fontSize="9.5" fontWeight="600">Fetch/Cache</text>
          <line x1="486" y1="68" x2="562" y2="68" stroke="var(--warning)" strokeWidth="1.8" markerEnd="url(#arr-warning)" />
          <text x="524" y="84" textAnchor="middle" fill="var(--warning)" fontSize="9.5" fontWeight="600">Sync Queue</text>

          <rect x="568" y="22" width="172" height="66" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="654" y="47" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="700">Remote Server</text>
          <text x="654" y="67" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">WorkManager + ETag/TTL</text>

          {/* Bottom decision cards */}
          <rect x="20" y="118" width="228" height="92" rx="10" fill="var(--bg-surface)" stroke="var(--border-default)" />
          <text x="134" y="140" textAnchor="middle" fill="var(--accent)" fontSize="11" fontWeight="700">Key-Value nhỏ gọn</text>
          <text x="134" y="160" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">Jetpack DataStore</text>
          <text x="134" y="179" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Dark Mode, ngôn ngữ, cờ</text>
          <text x="134" y="195" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Async 100% (thay SharedPrefs)</text>

          <rect x="266" y="118" width="228" height="92" rx="10" fill="var(--bg-surface)" stroke="var(--border-default)" />
          <text x="380" y="140" textAnchor="middle" fill="var(--info)" fontSize="11" fontWeight="700">Dữ liệu tĩnh (Static Data)</text>
          <text x="380" y="160" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">assets/ · createFromAsset()</text>
          <text x="380" y="179" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Tỉnh/thành, mã vùng, bộ đề</text>
          <text x="380" y="195" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Sẵn có ngay khi mở app</text>

          <rect x="512" y="118" width="228" height="92" rx="10" fill="var(--bg-surface)" stroke="var(--border-default)" />
          <text x="626" y="140" textAnchor="middle" fill="var(--warning)" fontSize="11" fontWeight="700">Chiến lược Caching</text>
          <text x="626" y="160" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontWeight="600">SWR · Network-First · TTL</text>
          <text x="626" y="179" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Memory (RAM) + Disk (cacheDir)</text>
          <text x="626" y="195" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Manual Invalidate khi Logout</text>
        </svg>
      );

    case 'MAD-ASYNC':
      return (
        <svg viewBox="0 0 760 225" className="mx-auto h-auto w-full min-w-[540px]" role="img" aria-label="Main Thread 16.6ms vs Worker Threads và WorkManager">
          <DefsArrows />
          {/* Main Thread Lane */}
          <rect x="18" y="20" width="724" height="58" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
          <text x="34" y="43" fill="var(--danger)" fontSize="11.5" fontWeight="700">MAIN THREAD (UI Thread)</text>
          <text x="34" y="63" fill="var(--text-secondary)" fontSize="10.5">
            Ngân sách 16.6ms / khung hình (60fps) · Chặn &gt;= 5 giây → ANR · Chỉ Main Thread được cập nhật UI
          </text>
          <rect x="556" y="30" width="172" height="38" rx="7" fill="var(--bg-surface)" stroke="var(--danger-border)" />
          <text x="642" y="47" textAnchor="middle" fill="var(--danger)" fontSize="10" fontWeight="700">Dispatchers.Main</text>
          <text x="642" y="61" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Cấm Thread.sleep / runBlocking</text>

          {/* Arrows down to worker pools */}
          <line x1="160" y1="78" x2="160" y2="110" stroke="var(--info)" strokeWidth="1.8" markerEnd="url(#arr-info)" />
          <line x1="380" y1="78" x2="380" y2="110" stroke="var(--warning)" strokeWidth="1.8" markerEnd="url(#arr-warning)" />
          <line x1="600" y1="78" x2="600" y2="110" stroke="var(--success)" strokeWidth="1.8" markerEnd="url(#arr-success)" />

          {/* Worker 1: IO */}
          <rect x="18" y="114" width="232" height="94" rx="10" fill="var(--info-soft)" stroke="var(--info-border)" strokeWidth="1.5" />
          <text x="134" y="137" textAnchor="middle" fill="var(--info)" fontSize="11.5" fontWeight="700">Dispatchers.IO</text>
          <text x="134" y="157" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontWeight="600">Tác vụ chờ I/O (Non-blocking)</text>
          <text x="134" y="176" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5">Retrofit API · Room DB · File</text>
          <text x="134" y="194" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">viewModelScope + Cancellation</text>

          {/* Worker 2: Default */}
          <rect x="264" y="114" width="232" height="94" rx="10" fill="var(--warning-soft)" stroke="var(--warning-border)" strokeWidth="1.5" />
          <text x="380" y="137" textAnchor="middle" fill="var(--warning)" fontSize="11.5" fontWeight="700">Dispatchers.Default</text>
          <text x="380" y="157" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontWeight="600">Tính toán thuần CPU nặng</text>
          <text x="380" y="176" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5">Sort lớn · Parse JSON · Xử lý ảnh</text>
          <text x="380" y="194" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Nhớ kiểm tra ensureActive()</text>

          {/* Worker 3: WorkManager */}
          <rect x="510" y="114" width="232" height="94" rx="10" fill="var(--success-soft)" stroke="var(--success-border)" strokeWidth="1.5" />
          <text x="626" y="137" textAnchor="middle" fill="var(--success)" fontSize="11.5" fontWeight="700">WorkManager (Scheduler)</text>
          <text x="626" y="157" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontWeight="600">Tác vụ nền bền vững (Persistent)</text>
          <text x="626" y="176" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5">Sống qua App Kill &amp; Reboot</text>
          <text x="626" y="194" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Periodic &gt;= 15 phút · Tôn trọng Doze</text>
        </svg>
      );

    case 'MAD-DEVICE':
      return (
        <svg viewBox="0 0 760 225" className="mx-auto h-auto w-full min-w-[540px]" role="img" aria-label="Quy trình xin Runtime Permission và tối ưu Pin phần cứng">
          <DefsArrows />
          <rect x="14" y="24" width="142" height="72" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="85" y="48" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="700">1. User bấm tính năng</text>
          <text x="85" y="67" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Just-in-Time</text>
          <text x="85" y="82" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">checkSelfPermission()</text>
          <line x1="156" y1="60" x2="188" y2="60" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#arr-muted)" />

          <rect x="192" y="24" width="166" height="72" rx="10" fill="var(--info-soft)" stroke="var(--info-border)" strokeWidth="1.4" />
          <text x="275" y="48" textAnchor="middle" fill="var(--info)" fontSize="11" fontWeight="700">2. Giải thích Rationale?</text>
          <text x="275" y="67" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5">Nếu từng từ chối 1 lần:</text>
          <text x="275" y="82" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5">Nêu lợi ích trước khi xin</text>
          <line x1="358" y1="60" x2="390" y2="60" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#arr-muted)" />

          <rect x="394" y="24" width="146" height="72" rx="10" fill="var(--warning-soft)" stroke="var(--warning-border)" strokeWidth="1.4" />
          <text x="467" y="48" textAnchor="middle" fill="var(--warning)" fontSize="11" fontWeight="700">3. System Dialog</text>
          <text x="467" y="67" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5">Allow / Only this time</text>
          <text x="467" y="82" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5">hoặc Deny (2x = Khóa)</text>

          <line x1="540" y1="44" x2="578" y2="44" stroke="var(--success)" strokeWidth="1.6" markerEnd="url(#arr-success)" />
          <line x1="540" y1="76" x2="578" y2="76" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#arr-accent)" />

          <rect x="582" y="16" width="162" height="40" rx="8" fill="var(--success-soft)" stroke="var(--success-border)" />
          <text x="663" y="40" textAnchor="middle" fill="var(--success)" fontSize="10.5" fontWeight="700">Granted → Chạy phần cứng</text>

          <rect x="582" y="64" width="162" height="42" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
          <text x="663" y="82" textAnchor="middle" fill="var(--danger)" fontSize="10" fontWeight="700">Denied → Hạ cấp mềm</text>
          <text x="663" y="97" textAnchor="middle" fill="var(--text-muted)" fontSize="9">Gợi ý mở App Settings</text>

          {/* Hardware & Battery Strip */}
          <rect x="14" y="128" width="232" height="78" rx="10" fill="var(--bg-surface)" stroke="var(--border-default)" />
          <text x="130" y="150" textAnchor="middle" fill="var(--accent)" fontSize="11" fontWeight="700">Camera (CameraX)</text>
          <text x="130" y="169" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5">Preview · Capture · ImageAnalysis</text>
          <text x="130" y="187" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">bindToLifecycle() tự giải phóng</text>

          <rect x="264" y="128" width="232" height="78" rx="10" fill="var(--bg-surface)" stroke="var(--border-default)" />
          <text x="380" y="150" textAnchor="middle" fill="var(--info)" fontSize="11" fontWeight="700">Location &amp; GPS</text>
          <text x="380" y="169" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5">Fused Location + Geofencing API</text>
          <text x="380" y="187" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Android 12+: xin FINE kèm COARSE</text>

          <rect x="514" y="128" width="230" height="78" rx="10" fill="var(--bg-surface)" stroke="var(--border-default)" />
          <text x="629" y="150" textAnchor="middle" fill="var(--success)" fontSize="11" fontWeight="700">Sensors &amp; Battery</text>
          <text x="629" y="169" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5">Accel (m/s²) · Gyro (rad/s) · Fusion</text>
          <text x="629" y="187" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">unregisterListener trong onPause()</text>
        </svg>
      );

    case 'MAD-SEC':
      return (
        <svg viewBox="0 0 760 225" className="mx-auto h-auto w-full min-w-[540px]" role="img" aria-label="4 lớp phòng thủ bảo mật ứng dụng di động theo OWASP MASVS">
          {[
            {
              x: 16,
              title: '1. DATA IN TRANSIT',
              sub: 'MASVS-NETWORK',
              fill: 'var(--info-soft)',
              stroke: 'var(--info-border)',
              color: 'var(--info)',
              lines: ['• Bắt buộc HTTPS/TLS 1.3', '• cleartextPermitted=false', '• Cert Pinning + Backup Pin', '• Token ở Header Bearer'],
            },
            {
              x: 202,
              title: '2. AUTH & SESSION',
              sub: 'MASVS-AUTH',
              fill: 'var(--accent-soft)',
              stroke: 'var(--accent-border)',
              color: 'var(--accent)',
              lines: ['• AuthN (401) vs AuthZ (403)', '• OAuth 2.0 + PKCE', '• Refresh Token Rotation', '• Check sở hữu ở Server'],
            },
            {
              x: 388,
              title: '3. DATA AT REST',
              sub: 'MASVS-STORAGE/CRYPTO',
              fill: 'var(--success-soft)',
              stroke: 'var(--success-border)',
              color: 'var(--success)',
              lines: ['• Keystore (TEE/StrongBox)', '• iOS Keychain (Enclave)', '• AES-256-GCM + Non-export', '• Cấm plaintext & Secret Key'],
            },
            {
              x: 574,
              title: '4. CODE & PRIVACY',
              sub: 'RESILIENCE / PRIVACY',
              fill: 'var(--warning-soft)',
              stroke: 'var(--warning-border)',
              color: 'var(--warning)',
              lines: ['• R8 Obfuscation (làm chậm)', '• Biometric + CryptoObject', '• FLAG_SECURE chặn chụp', '• Không log PII / Token'],
            },
          ].map((col) => (
            <g key={col.title}>
              <rect x={col.x} y="18" width="170" height="156" rx="10" fill={col.fill} stroke={col.stroke} strokeWidth="1.5" />
              <text x={col.x + 85} y="40" textAnchor="middle" fill={col.color} fontSize="10.5" fontWeight="700">{col.title}</text>
              <text x={col.x + 85} y="55" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="monospace">{col.sub}</text>
              <line x1={col.x + 14} y1="65" x2={col.x + 156} y2="65" stroke={col.stroke} />
              {col.lines.map((line, idx) => (
                <text key={line} x={col.x + 12} y={88 + idx * 21} fill="var(--text-primary)" fontSize="10">{line}</text>
              ))}
            </g>
          ))}
          <rect x="16" y="186" width="728" height="28" rx="7" fill="var(--bg-subtle)" stroke="var(--border-default)" />
          <text x="380" y="204" textAnchor="middle" fill="var(--text-secondary)" fontSize="10.5" fontWeight="700">
            Nguyên tắc vàng: "Never trust the client &amp; Never hardcode secrets in APK/IPA" — Đặt API Secret ở Backend Proxy
          </text>
        </svg>
      );

    case 'MAD-TEST':
      return (
        <svg viewBox="0 0 760 225" className="mx-auto h-auto w-full min-w-[540px]" role="img" aria-label="Kim tự tháp kiểm thử di động 70-20-10 và Test Doubles">
          {/* Pyramid left */}
          <polygon points="210,20 278,80 142,80" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.6" />
          <text x="210" y="65" textAnchor="middle" fill="var(--danger)" fontSize="10.5" fontWeight="700">10% UI / E2E</text>

          <polygon points="140,84 280,84 334,142 86,142" fill="var(--warning-soft)" stroke="var(--warning-border)" strokeWidth="1.6" />
          <text x="210" y="112" textAnchor="middle" fill="var(--warning)" fontSize="11" fontWeight="700">20% Integration &amp; Repository</text>
          <text x="210" y="130" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5">In-Memory Room · MockWebServer</text>

          <polygon points="84,146 336,146 392,208 28,208" fill="var(--success-soft)" stroke="var(--success-border)" strokeWidth="1.6" />
          <text x="210" y="175" textAnchor="middle" fill="var(--success)" fontSize="12" fontWeight="700">70% Local Unit Tests (src/test · JVM)</text>
          <text x="210" y="195" textAnchor="middle" fill="var(--text-secondary)" fontSize="10">Siêu nhanh (ms) · ViewModel · UseCase · Logic · AAA</text>

          {/* Right side summary boxes */}
          <rect x="424" y="22" width="320" height="56" rx="10" fill="var(--bg-surface)" stroke="var(--border-default)" />
          <text x="440" y="44" fill="var(--info)" fontSize="11" fontWeight="700">Fake vs Mock (Test Doubles)</text>
          <text x="440" y="63" fill="var(--text-secondary)" fontSize="10">Fake = triển khai rút gọn (ưu tiên) · Mock = verify lời gọi</text>

          <rect x="424" y="90" width="320" height="56" rx="10" fill="var(--bg-surface)" stroke="var(--border-default)" />
          <text x="440" y="112" fill="var(--warning)" fontSize="11" fontWeight="700">Chống Flaky Test trên CI</text>
          <text x="440" y="131" fill="var(--text-secondary)" fontSize="10">Cấm Thread.sleep · Dùng IdlingResource / waitUntil / runTest</text>

          <rect x="424" y="158" width="320" height="50" rx="10" fill="var(--bg-surface)" stroke="var(--border-default)" />
          <text x="440" y="178" fill="var(--accent)" fontSize="11" fontWeight="700">Emulator + Real Devices</text>
          <text x="440" y="196" fill="var(--text-secondary)" fontSize="10">CI chạy Emulator tự động + kiểm tra OEM/Pin trên máy thật</text>
        </svg>
      );

    case 'MAD-RELEASE':
      return (
        <svg viewBox="0 0 760 225" className="mx-auto h-auto w-full min-w-[540px]" role="img" aria-label="Quy trình Build Release, Ký số, Staged Rollout và Crashlytics">
          <DefsArrows />
          {[
            { x: 14, step: '1. RELEASE BUILD', main: 'R8 + Shrink', sub: 'Sinh mapping.txt', fill: 'var(--info-soft)', stroke: 'var(--info-border)', c: 'var(--info)' },
            { x: 164, step: '2. ĐÓNG GÓI', main: 'AAB / IPA', sub: 'versionCode++', fill: 'var(--bg-surface)', stroke: 'var(--border-strong)', c: 'var(--text-primary)' },
            { x: 314, step: '3. APP SIGNING', main: 'Upload Key', sub: 'Play App Signing', fill: 'var(--warning-soft)', stroke: 'var(--warning-border)', c: 'var(--warning)' },
            { x: 464, step: '4. ROLLOUT', main: '5% → 20% → 100%', sub: 'Internal → Prod', fill: 'var(--success-soft)', stroke: 'var(--success-border)', c: 'var(--success)' },
            { x: 614, step: '5. MONITOR', main: 'Crashlytics', sub: 'Android Vitals', fill: 'var(--accent-soft)', stroke: 'var(--accent-border)', c: 'var(--accent)' },
          ].map((b, i) => (
            <g key={b.step}>
              <rect x={b.x} y="24" width="132" height="84" rx="10" fill={b.fill} stroke={b.stroke} strokeWidth="1.5" />
              <text x={b.x + 66} y="46" textAnchor="middle" fill={b.c} fontSize="10" fontWeight="700">{b.step}</text>
              <text x={b.x + 66} y="68" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="700">{b.main}</text>
              <text x={b.x + 66} y="88" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5">{b.sub}</text>
              {i < 4 && (
                <line x1={b.x + 132} y1="66" x2={b.x + 150} y2="66" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#arr-muted)" />
              )}
            </g>
          ))}

          {/* Mapping file bypass arrow from step 1 to step 5 */}
          <path d="M 80 108 L 80 144 L 680 144 L 680 112" fill="none" stroke="var(--info)" strokeWidth="1.5" strokeDasharray="5 3" markerEnd="url(#arr-info)" />
          <rect x="242" y="131" width="276" height="24" rx="12" fill="var(--info-soft)" stroke="var(--info-border)" />
          <text x="380" y="147" textAnchor="middle" fill="var(--info)" fontSize="10" fontWeight="700">
            Upload mapping.txt / dSYM → Giải mã Stack Trace
          </text>

          {/* Hotfix alert strip */}
          <rect x="14" y="172" width="732" height="40" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
          <text x="380" y="196" textAnchor="middle" fill="var(--danger)" fontSize="10.5" fontWeight="700">
            Sự cố Production: Halt Rollout ngay · Tách nhánh hotfix/* từ tag Production · Tăng PATCH &amp; versionCode (không ép downgrade)
          </text>
        </svg>
      );
  }
}
