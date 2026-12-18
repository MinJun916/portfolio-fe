'use client';

import { Download, Expand, Network, X, ZoomIn, ZoomOut } from 'lucide-react';
import Image from 'next/image';
import { useId, useLayoutEffect, useRef, useState } from 'react';

import { getProjectImageSrc } from '@/components/projects/projectUrls';
import { getDiagramUrl } from '@/constants/work-diagrams';

import type { WorkContent } from '@/types/admin';

type Section = WorkContent['architecture'][number];
type Viewer = { kind: 'image' | 'diagram'; trigger: HTMLButtonElement };

const action =
  'work-link flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-3 text-sm font-medium text-stone-800 hover:bg-stone-100';

export default function Figure({ section }: { section: Section }) {
  const image = getProjectImageSrc(section.imageSrc);
  const diagram = getDiagramUrl(section.diagramId);
  const alt = section.alt || section.title;
  const id = useId();
  const [viewer, setViewer] = useState<Viewer>();
  const [visible, setVisible] = useState(false);
  const [brokenImage, setBrokenImage] = useState<string>();
  const preview = image !== brokenImage ? image : undefined;

  useLayoutEffect(() => {
    if (!viewer) return;
    function restore(event: PopStateEvent) {
      setVisible(event.state?.workFigure === id);
    }
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, [id, viewer]);

  if (!image && !diagram) return null;

  function open(trigger: HTMLButtonElement, kind: Viewer['kind']) {
    // 주소와 목차 위치를 유지하고, 뒤로 가기로는 열린 뷰어만 닫는다.
    window.history.pushState({ workFigure: id }, '', window.location.href);
    setViewer({ kind, trigger });
    setVisible(true);
  }

  return (
    <figure className="flex min-w-0 flex-col gap-3">
      {image &&
        (brokenImage === image ? (
          <p role="status" className="text-sm text-stone-600">
            이미지를 불러오지 못했습니다. {alt}
          </p>
        ) : (
          <button
            type="button"
            className="work-link flex w-full cursor-zoom-in flex-col items-end gap-2 rounded-xl"
            aria-label={`${alt} 이미지 확대`}
            aria-haspopup="dialog"
            onClick={(event) => open(event.currentTarget, 'image')}
          >
            <Image
              unoptimized
              src={image}
              alt={alt}
              width={1200}
              height={675}
              className="h-auto w-full rounded-xl border border-stone-200"
              onError={() => setBrokenImage(image)}
            />
            <span className="no-print flex items-center gap-1.5 text-sm font-medium text-stone-600">
              <Expand aria-hidden size={16} /> 이미지 확대
            </span>
          </button>
        ))}
      {diagram && (
        <button
          type="button"
          aria-haspopup="dialog"
          className={action + ' no-print sm:self-start'}
          onClick={(event) => open(event.currentTarget, 'diagram')}
        >
          <Network aria-hidden size={18} /> 인터랙티브 구조도 열기
        </button>
      )}
      {visible && viewer && (viewer.kind === 'diagram' ? diagram : preview) && (
        <FigureViewer
          trigger={viewer.trigger}
          title={section.title}
          alt={alt}
          image={preview}
          diagram={viewer.kind === 'diagram' ? diagram : undefined}
        />
      )}
    </figure>
  );
}

function FigureViewer({
  trigger,
  title,
  alt,
  image,
  diagram,
}: {
  trigger: HTMLButtonElement;
  title: string;
  alt: string;
  image?: string;
  diagram?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [zoom, setZoom] = useState(false);
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');
  const closing = useRef(false);

  function close() {
    if (closing.current) return;
    closing.current = true;
    window.history.back();
  }

  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => {
      element.close();
      // 프레임을 제거하면서 브라우저가 본문으로 옮긴 포커스를 복구한다.
      requestAnimationFrame(() => {
        if (!element.isConnected) trigger.focus({ preventScroll: true });
      });
    };
  }, [trigger]);

  useLayoutEffect(() => {
    if (!diagram) return;
    // 404도 iframe의 load를 발생시켜, 현재 프레임이 렌더링 완료를 알릴 때만 표시한다.
    const timer = window.setTimeout(() => setStatus('failed'), 8000);
    function receive(event: MessageEvent) {
      if (event.origin !== 'null' || event.source !== frame.current?.contentWindow) return;
      if (event.data === 'diagram:ready') {
        window.clearTimeout(timer);
        setStatus('ready');
      }
      if (event.data === 'diagram:close') close();
    }
    window.addEventListener('message', receive);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('message', receive);
    };
  }, [diagram]);

  const showImage = !diagram || status === 'failed';
  return (
    <dialog
      ref={dialog}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      className="work-viewer no-print fixed inset-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-stone-100 text-stone-900 open:flex open:flex-col"
    >
      <div className="flex flex-wrap items-center gap-2 border-b border-stone-200 bg-white p-3 sm:px-6">
        <h3 className="min-w-0 flex-1 truncate font-semibold">{title}</h3>
        {showImage && image && (
          <button type="button" className={action} onClick={() => setZoom(!zoom)}>
            {zoom ? <ZoomOut aria-hidden size={18} /> : <ZoomIn aria-hidden size={18} />}
            {zoom ? '맞춤' : '확대'}
          </button>
        )}
        {image?.startsWith('/') && image.toLowerCase().endsWith('.png') && (
          <a className={action} href={image} download aria-label="PNG 다운로드">
            <Download aria-hidden size={18} />
            <span className="hidden sm:flex">PNG 다운로드</span>
          </a>
        )}
        <button type="button" className={action} onClick={close} aria-label="닫기">
          <X aria-hidden size={18} />
          <span className="hidden sm:flex">닫기</span>
        </button>
      </div>
      {status === 'failed' && (
        <p role="alert" className="bg-white p-4 text-center text-sm">
          구조도를 불러오지 못했습니다. 잠시 후 다시 열어 주세요.
        </p>
      )}
      {showImage ? (
        image && (
          <div
            className="flex min-h-0 flex-1 overflow-auto overscroll-contain"
            tabIndex={0}
            role="region"
            aria-label="확대 이미지"
          >
            <Image
              unoptimized
              src={image}
              alt={alt}
              width={1200}
              height={675}
              loading="eager"
              className={
                zoom
                  ? 'h-auto w-[150%] max-w-none min-w-[100rem] shrink-0 self-start'
                  : 'h-full w-full object-contain'
              }
            />
          </div>
        )
      ) : (
        <div className="relative flex flex-1 items-center justify-center">
          {status === 'loading' && <p role="status">구조도를 불러오는 중입니다.</p>}
          <iframe
            ref={frame}
            title={title}
            src={diagram}
            sandbox="allow-scripts"
            referrerPolicy="no-referrer"
            className="absolute inset-0 size-full aria-hidden:invisible"
            aria-hidden={status !== 'ready'}
          />
        </div>
      )}
    </dialog>
  );
}
