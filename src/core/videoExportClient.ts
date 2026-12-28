export type VideoOutputFormat = 'mp4' | 'webm';

export interface Mp4ConversionResult {
  blob: Blob;
  mimeType: string;
  extension: VideoOutputFormat;
  converted: boolean;
}

export function resolveVideoFileExtension(mimeType?: string): VideoOutputFormat {
  const lower = String(mimeType || '').toLowerCase();
  if (lower.includes('mp4')) return 'mp4';
  return 'webm';
}

export function replaceVideoExtension(filename: string, ext: VideoOutputFormat): string {
  const cleaned = String(filename || 'video').trim() || 'video';
  return cleaned.replace(/\.(webm|mp4|mkv|mov)$/i, '') + `.${ext}`;
}

async function uploadMixedAudioForMux(audioBlob: Blob): Promise<string> {
  const audioBuf = await audioBlob.arrayBuffer();
  const resp = await fetch('/api/video/upload-audio', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/octet-stream',
      'X-Audio-Mime': audioBlob.type || 'audio/wav',
    },
    body: audioBuf,
  });
  const data = (await resp.json().catch(() => ({}))) as { audioId?: string; error?: string };
  if (!resp.ok || !data?.audioId) {
    throw new Error(data?.error || `Audio upload failed (HTTP ${resp.status})`);
  }
  return data.audioId;
}

/**
 * Converts a recorded video Blob (WebM) into a universally playable H.264 + AAC MP4
 * using the server's FFmpeg endpoint. When audioBlob is provided, muxes that exact
 * mixed voiceover + music track into the MP4 (even if browser AudioContext was suspended).
 */
export async function convertVideoBlobToMp4(
  blob: Blob,
  options?: { isRtl?: boolean; onStatus?: (msg: string) => void; audioBlob?: Blob | null }
): Promise<Mp4ConversionResult> {
  const hasExternalAudio = Boolean(options?.audioBlob && options.audioBlob.size > 44);
  if ((blob.type || '').toLowerCase().includes('mp4') && !hasExternalAudio) {
    return {
      blob,
      mimeType: 'video/mp4',
      extension: 'mp4',
      converted: false,
    };
  }

  if (!blob || blob.size === 0) {
    throw new Error(
      options?.isRtl
        ? 'الفيديو المسجّل فارغ — أعد تشغيل الإنتاج مرة أخرى.'
        : 'Recorded video is empty. Please render the video again.'
    );
  }

  let audioId = '';
  if (hasExternalAudio && options?.audioBlob) {
    options?.onStatus?.(
      options.isRtl
        ? 'جارٍ دمج مسار الصوت والموسيقى في الفيديو…'
        : 'Uploading mixed voiceover & soundtrack for muxing…'
    );
    audioId = await uploadMixedAudioForMux(options.audioBlob);
  }

  options?.onStatus?.(
    options.isRtl
      ? 'جارٍ تحويل الفيديو إلى صيغة MP4 (H.264 · AAC)…'
      : 'Converting video to universal MP4 (H.264 · AAC)…'
  );

  const payload = await blob.arrayBuffer();
  const headers: Record<string, string> = {
    'Content-Type': 'application/octet-stream',
    'X-Video-Mime': blob.type || 'video/webm',
  };
  if (audioId) headers['X-Audio-Id'] = audioId;

  const resp = await fetch('/api/video/convert-mp4', {
    method: 'POST',
    headers,
    body: payload,
  });

  if (!resp.ok) {
    let errMsg = `MP4 conversion failed (HTTP ${resp.status})`;
    try {
      const data = (await resp.json()) as { error?: string };
      if (data?.error) errMsg = data.error;
    } catch {
      // ignore non-json error body
    }
    throw new Error(errMsg);
  }

  const mp4Blob = await resp.blob();
  if (mp4Blob.size === 0) {
    throw new Error('Server returned an empty MP4 file.');
  }

  return {
    blob: mp4Blob,
    mimeType: 'video/mp4',
    extension: 'mp4',
    converted: true,
  };
}
