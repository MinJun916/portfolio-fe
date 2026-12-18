export const WORK_DIAGRAMS = {
  platform: '전체 서비스',
  deployment: '인프라와 배포',
  'qr-scanner': '입장 처리',
  'ticket-refund': '결제와 발급',
  'ai-curation': 'AI 수집과 검수',
  'infra-optimization': '배포 개선',
  'mobile-integration': '모바일 통신',
} as const;

export type WorkDiagramId = keyof typeof WORK_DIAGRAMS;

export function isWorkDiagramId(value: unknown): value is WorkDiagramId {
  return typeof value === 'string' && Object.hasOwn(WORK_DIAGRAMS, value);
}

// 쿠키를 공유하지 않는 별도 사이트와 공개 검토를 마친 파일만 함께 등록한다.
const reviewedOrigin: string = '';
export const DIAGRAM_ORIGIN =
  reviewedOrigin.startsWith('https://') &&
  URL.canParse(reviewedOrigin) &&
  new URL(reviewedOrigin).origin === reviewedOrigin
    ? reviewedOrigin
    : '';
const publishedDiagrams: readonly WorkDiagramId[] = [];

export function getDiagramUrl(id: unknown) {
  if (!DIAGRAM_ORIGIN || !isWorkDiagramId(id) || !publishedDiagrams.includes(id)) return;
  if (typeof window !== 'undefined' && window.location.origin === DIAGRAM_ORIGIN) return;
  return `${DIAGRAM_ORIGIN}/beatbuddy/${id}.html`;
}
